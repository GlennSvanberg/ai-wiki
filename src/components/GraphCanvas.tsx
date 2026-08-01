import { Link } from '@tanstack/react-router'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ComponentType, Ref } from 'react'
import type { ForceGraphMethods } from 'react-force-graph-2d'
import type { Doc } from '../../convex/_generated/dataModel'

type Entity = Doc<'entities'>
type Edge = Doc<'edges'>

type GraphNode = {
  id: string
  name: string
  type: string
  summary: string
  x?: number
  y?: number
  fx?: number | null
  fy?: number | null
}

type GraphLink = {
  source: string | GraphNode
  target: string | GraphNode
  relation: string
}

type ForceGraphComponent = ComponentType<{
  ref?: Ref<ForceGraphMethods<GraphNode, GraphLink>>
  width: number
  height: number
  graphData: { nodes: Array<GraphNode>; links: Array<GraphLink> }
  nodeId: string
  nodeLabel: (node: GraphNode) => string
  linkLabel: (link: GraphLink) => string
  nodeRelSize: number
  nodeVal: (node: GraphNode) => number
  nodeColor: (node: GraphNode) => string
  nodeCanvasObject: (
    node: GraphNode,
    ctx: CanvasRenderingContext2D,
    globalScale: number,
  ) => void
  nodeCanvasObjectMode: () => 'replace'
  linkColor: (link: GraphLink) => string
  linkDirectionalArrowLength: number
  linkDirectionalArrowRelPos: number
  linkWidth: (link: GraphLink) => number
  backgroundColor: string
  onNodeClick: (node: GraphNode, event: MouseEvent) => void
  onBackgroundClick?: () => void
  onNodeHover: (node: GraphNode | null) => void
  onEngineTick?: () => void
  onRenderFramePost: (
    ctx: CanvasRenderingContext2D,
    globalScale: number,
  ) => void
  cooldownTicks: number
  d3AlphaDecay: number
  d3VelocityDecay: number
}>

type LabelBox = {
  left: number
  right: number
  top: number
  bottom: number
}

function linkEndpointId(endpoint: string | GraphNode): string {
  return typeof endpoint === 'string' ? endpoint : endpoint.id
}

type GraphCanvasProps = {
  nodes: Array<Entity>
  edges: Array<Edge>
  totalNodeCount: number
  selectedSlug?: string
  onNodeSelect: (slug: string) => void
  onNodeOpenArticle?: (slug: string) => void
  onClearFocus?: () => void
  onSeedSampleData?: () => void
  isSeeding?: boolean
}

const TYPE_COLORS: Record<string, string> = {
  person: '#818cf8',
  company: '#38bdf8',
  product: '#34d399',
  event: '#fbbf24',
  place: '#f472b6',
  concept: '#a8a29e',
}

const GRAPH_BG = '#191919'
const GRAPH_LINK = '#4a4a4a'
const GRAPH_LINK_ACTIVE = '#6b6b6b'
const GRAPH_DEFAULT_NODE = '#78716c'
const LABEL_BG = 'rgba(25, 25, 25, 0.9)'
const LABEL_BORDER = 'rgba(55, 55, 55, 0.85)'
const NODE_REL_SIZE = 5
const LABEL_ZOOM_FULL = 1.15
const LABEL_ZOOM_FADE = 0.55
const MAX_LABEL_CHARS = 28

function getNodeColor(type: string): string {
  return TYPE_COLORS[type.toLowerCase()] ?? GRAPH_DEFAULT_NODE
}

function getNodeRadius(val: number, nodeRelSize = NODE_REL_SIZE): number {
  return Math.sqrt(Math.max(0, val || 1)) * nodeRelSize
}

function nodeValue(
  nodeId: string,
  selectedSlug: string | undefined,
  hoveredSlug: string | null,
): number {
  if (nodeId === selectedSlug) return 9
  if (nodeId === hoveredSlug) return 7
  return 5
}

function truncateLabel(name: string, maxChars = MAX_LABEL_CHARS): string {
  const trimmed = name.trim()
  if (trimmed.length <= maxChars) return trimmed

  const cut = trimmed.slice(0, maxChars - 1)
  const lastSpace = cut.lastIndexOf(' ')
  const base = lastSpace > maxChars * 0.45 ? cut.slice(0, lastSpace) : cut
  return `${base.trimEnd()}…`
}

function wrapLabel(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 2,
): Array<string> {
  const words = text.split(/\s+/).filter(Boolean)
  if (words.length === 0) return []

  const lines: Array<string> = []
  let current = words[0]

  for (let i = 1; i < words.length; i++) {
    const word = words[i]
    const candidate = `${current} ${word}`
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate
      continue
    }

    lines.push(current)
    current = word

    if (lines.length === maxLines - 1) {
      const rest = [word, ...words.slice(i + 1)].join(' ')
      lines.push(truncateToWidth(ctx, rest, maxWidth))
      return lines
    }
  }

  lines.push(current)
  return lines.slice(0, maxLines)
}

function truncateToWidth(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string {
  if (ctx.measureText(text).width <= maxWidth) return text

  let low = 0
  let high = text.length
  while (low < high) {
    const mid = Math.ceil((low + high) / 2)
    const candidate = `${text.slice(0, mid).trimEnd()}…`
    if (ctx.measureText(candidate).width <= maxWidth) low = mid
    else high = mid - 1
  }

  return `${text.slice(0, low).trimEnd()}…`
}

function boxesOverlap(a: LabelBox, b: LabelBox, pad = 2): boolean {
  return !(
    a.right + pad < b.left ||
    a.left - pad > b.right ||
    a.bottom + pad < b.top ||
    a.top - pad > b.bottom
  )
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  const r = Math.min(radius, width / 2, height / 2)
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + width, y, x + width, y + height, r)
  ctx.arcTo(x + width, y + height, x, y + height, r)
  ctx.arcTo(x, y + height, x, y, r)
  ctx.arcTo(x, y, x + width, y, r)
  ctx.closePath()
}

function labelOpacityForScale(globalScale: number, emphasized: boolean): number {
  if (emphasized) return 1
  if (globalScale >= LABEL_ZOOM_FULL) return 1
  if (globalScale <= LABEL_ZOOM_FADE) return 0
  return (globalScale - LABEL_ZOOM_FADE) / (LABEL_ZOOM_FULL - LABEL_ZOOM_FADE)
}

function paintNodeDisc(
  node: GraphNode,
  ctx: CanvasRenderingContext2D,
  globalScale: number,
  selectedSlug: string | undefined,
  hoveredSlug: string | null,
) {
  if (typeof node.x !== 'number' || typeof node.y !== 'number') return

  const isSelected = node.id === selectedSlug
  const isHovered = node.id === hoveredSlug
  const emphasized = isSelected || isHovered
  const radius = getNodeRadius(nodeValue(node.id, selectedSlug, hoveredSlug))
  const color = getNodeColor(node.type)

  if (emphasized) {
    ctx.beginPath()
    ctx.arc(node.x, node.y, radius + 4.5 / globalScale, 0, Math.PI * 2)
    ctx.fillStyle = isSelected
      ? 'rgba(235, 235, 235, 0.16)'
      : 'rgba(235, 235, 235, 0.08)'
    ctx.fill()
  }

  ctx.beginPath()
  ctx.arc(node.x, node.y, radius, 0, Math.PI * 2)
  ctx.fillStyle = color
  ctx.fill()

  // Soft specular highlight for depth
  ctx.beginPath()
  ctx.arc(
    node.x - radius * 0.22,
    node.y - radius * 0.22,
    radius * 0.52,
    0,
    Math.PI * 2,
  )
  ctx.fillStyle = 'rgba(255, 255, 255, 0.13)'
  ctx.fill()

  ctx.beginPath()
  ctx.arc(node.x, node.y, radius, 0, Math.PI * 2)
  ctx.strokeStyle = isSelected
    ? 'rgba(235, 235, 235, 0.95)'
    : 'rgba(0, 0, 0, 0.35)'
  ctx.lineWidth = (isSelected ? 2 : 1) / globalScale
  ctx.stroke()
}

function paintNodeLabel(
  node: GraphNode,
  ctx: CanvasRenderingContext2D,
  globalScale: number,
  selectedSlug: string | undefined,
  hoveredSlug: string | null,
  claimedLabels: Array<LabelBox>,
) {
  if (typeof node.x !== 'number' || typeof node.y !== 'number') return

  const isSelected = node.id === selectedSlug
  const isHovered = node.id === hoveredSlug
  const emphasized = isSelected || isHovered
  const opacity = labelOpacityForScale(globalScale, emphasized)
  if (opacity <= 0.02) return

  const radius = getNodeRadius(nodeValue(node.id, selectedSlug, hoveredSlug))
  const fontSize = Math.max(10, (isSelected ? 12 : 11) / globalScale)

  ctx.font = `${isSelected ? 600 : 500} ${fontSize}px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  const maxWidth = Math.max(72, 120 / globalScale)
  const lines = wrapLabel(ctx, truncateLabel(node.name), maxWidth, 2)
  if (lines.length === 0) return

  const lineHeight = fontSize * 1.25
  const padX = 6 / globalScale
  const padY = 3.5 / globalScale
  const textWidth = Math.max(...lines.map((line) => ctx.measureText(line).width))
  const boxWidth = textWidth + padX * 2
  const boxHeight = lines.length * lineHeight + padY * 2
  const gap = 6 / globalScale
  const boxX = node.x - boxWidth / 2
  const boxY = node.y + radius + gap

  const box: LabelBox = {
    left: boxX,
    right: boxX + boxWidth,
    top: boxY,
    bottom: boxY + boxHeight,
  }

  if (!emphasized) {
    for (const claimed of claimedLabels) {
      if (boxesOverlap(box, claimed, 3 / globalScale)) return
    }
  }

  claimedLabels.push(box)

  ctx.save()
  ctx.globalAlpha = opacity

  roundRect(ctx, boxX, boxY, boxWidth, boxHeight, 4 / globalScale)
  ctx.fillStyle = LABEL_BG
  ctx.fill()
  ctx.strokeStyle = isSelected ? 'rgba(235, 235, 235, 0.35)' : LABEL_BORDER
  ctx.lineWidth = 1 / globalScale
  ctx.stroke()

  ctx.fillStyle = isSelected ? '#ebebeb' : '#c4c4c4'
  for (let i = 0; i < lines.length; i++) {
    ctx.fillText(lines[i], node.x, boxY + padY + lineHeight * (i + 0.5))
  }

  ctx.restore()
}

function paintNodeLabels(
  nodes: Array<GraphNode>,
  selectedSlug: string | undefined,
  hoveredSlug: string | null,
  ctx: CanvasRenderingContext2D,
  globalScale: number,
) {
  const claimedLabels: Array<LabelBox> = []

  const ranked = [...nodes].sort((a, b) => {
    const rank = (node: GraphNode) => {
      if (node.id === selectedSlug) return 0
      if (node.id === hoveredSlug) return 1
      return 2
    }
    return rank(a) - rank(b)
  })

  for (const node of ranked) {
    paintNodeLabel(
      node,
      ctx,
      globalScale,
      selectedSlug,
      hoveredSlug,
      claimedLabels,
    )
  }
}

function centerCameraOn(
  graph: ForceGraphMethods<GraphNode, GraphLink>,
  x: number,
  y: number,
  durationMs = 500,
) {
  graph.centerAt(x, y, durationMs)
  graph.zoom(2.2, durationMs)
}

export function GraphCanvas({
  nodes,
  edges,
  totalNodeCount,
  selectedSlug,
  onNodeSelect,
  onNodeOpenArticle,
  onClearFocus,
  onSeedSampleData,
  isSeeding = false,
}: GraphCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const graphRef = useRef<ForceGraphMethods<GraphNode, GraphLink> | null>(null)
  const graphNodesRef = useRef<Array<GraphNode>>([])
  const selectedSlugRef = useRef(selectedSlug)
  const hoveredSlugRef = useRef<string | null>(null)
  const pendingCenterSlugRef = useRef<string | null>(null)
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 })
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null)
  const [ForceGraph2D, setForceGraph2D] = useState<ForceGraphComponent | null>(
    null,
  )

  selectedSlugRef.current = selectedSlug
  hoveredSlugRef.current = hoveredSlug

  const graphData = useMemo(() => {
    const prevById = new Map(
      graphNodesRef.current.map((node) => [node.id, node] as const),
    )

    return {
      nodes: nodes.map((node): GraphNode => {
        const prev = prevById.get(node.slug)
        const isFocused = node.slug === selectedSlug

        // Pin the focused node at the origin so the camera always has a stable center
        if (isFocused) {
          return {
            id: node.slug,
            name: node.name,
            type: node.type,
            summary: node.summary,
            x: 0,
            y: 0,
            fx: 0,
            fy: 0,
          }
        }

        return {
          id: node.slug,
          name: node.name,
          type: node.type,
          summary: node.summary,
          ...(typeof prev?.x === 'number' ? { x: prev.x } : {}),
          ...(typeof prev?.y === 'number' ? { y: prev.y } : {}),
          fx: null,
          fy: null,
        }
      }),
      links: edges.map(
        (edge): GraphLink => ({
          source: edge.sourceSlug,
          target: edge.targetSlug,
          relation: edge.relation,
        }),
      ),
    }
  }, [nodes, edges, selectedSlug])

  graphNodesRef.current = graphData.nodes

  useEffect(() => {
    void import('react-force-graph-2d').then((mod) => {
      setForceGraph2D(() => mod.default as ForceGraphComponent)
    })
  }, [])

  useEffect(() => {
    const element = containerRef.current
    if (!element) return

    const observer = new ResizeObserver((entries) => {
      const { contentRect } = entries[0]
      setDimensions({
        width: contentRect.width,
        height: contentRect.height,
      })
    })

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  // More spacing between nodes so labels have room to breathe
  useEffect(() => {
    const graph = graphRef.current
    if (!graph || !ForceGraph2D) return

    const charge = graph.d3Force('charge') as
      | { strength?: (value: number) => void }
      | undefined
    charge?.strength?.(-180)

    const link = graph.d3Force('link') as
      | { distance?: (value: number) => void }
      | undefined
    link?.distance?.(72)

    graph.d3ReheatSimulation()
  }, [ForceGraph2D, graphData.nodes.length, graphData.links.length])

  // Reset camera to the focused node (pinned at origin)
  useEffect(() => {
    if (!ForceGraph2D) return
    const graph = graphRef.current
    if (!graph) return

    if (!selectedSlug) {
      pendingCenterSlugRef.current = null
      const timeoutId = window.setTimeout(() => {
        graph.zoomToFit(500, 48)
      }, 120)
      return () => window.clearTimeout(timeoutId)
    }

    pendingCenterSlugRef.current = selectedSlug
    // Immediate snap so a side-click never leaves an empty viewport
    centerCameraOn(graph, 0, 0, 0)
    const settleId = window.setTimeout(() => {
      centerCameraOn(graph, 0, 0, 400)
    }, 40)
    const unlockId = window.setTimeout(() => {
      pendingCenterSlugRef.current = null
    }, 700)

    return () => {
      window.clearTimeout(settleId)
      window.clearTimeout(unlockId)
    }
  }, [ForceGraph2D, selectedSlug, graphData.nodes, dimensions.width, dimensions.height])

  const handleNodeClick = useCallback(
    (node: GraphNode, event: MouseEvent) => {
      onNodeSelect(node.id)
      // detail === 2 is the second click of a double-click
      if (event.detail >= 2) {
        onNodeOpenArticle?.(node.id)
      }
    },
    [onNodeSelect, onNodeOpenArticle],
  )

  const handleBackgroundClick = useCallback(() => {
    onClearFocus?.()
  }, [onClearFocus])

  const handleNodeHover = useCallback((node: GraphNode | null) => {
    setHoveredSlug(node?.id ?? null)
  }, [])

  const handleEngineTick = useCallback(() => {
    const slug = pendingCenterSlugRef.current
    if (!slug || !graphRef.current) return
    centerCameraOn(graphRef.current, 0, 0, 0)
  }, [])

  const handleNodeCanvasObject = useCallback(
    (node: GraphNode, ctx: CanvasRenderingContext2D, globalScale: number) => {
      paintNodeDisc(
        node,
        ctx,
        globalScale,
        selectedSlugRef.current,
        hoveredSlugRef.current,
      )
    },
    [],
  )

  const handleRenderFramePost = useCallback(
    (ctx: CanvasRenderingContext2D, globalScale: number) => {
      paintNodeLabels(
        graphNodesRef.current,
        selectedSlugRef.current,
        hoveredSlugRef.current,
        ctx,
        globalScale,
      )
    },
    [],
  )

  if (!ForceGraph2D) {
    return (
      <div
        ref={containerRef}
        className="flex h-full w-full items-center justify-center bg-bg-base text-sm text-text-muted"
      >
        Loading graph…
      </div>
    )
  }

  if (graphData.nodes.length === 0) {
    return (
      <div
        ref={containerRef}
        className="flex h-full w-full items-center justify-center bg-bg-base px-6"
      >
        {totalNodeCount === 0 ? (
          <div className="max-w-sm text-center">
            <p className="text-sm font-medium text-text-primary">No entities yet</p>
            <p className="mt-2 text-sm text-text-secondary">
              Load sample AI-field entities and connections, or add your own
              from Admin.
            </p>
            <div className="mt-4 flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:justify-center">
              {onSeedSampleData && (
                <button
                  type="button"
                  disabled={isSeeding}
                  onClick={onSeedSampleData}
                  className="btn-primary min-h-[44px]"
                >
                  {isSeeding ? 'Seeding…' : 'Seed sample data'}
                </button>
              )}
              <Link to="/admin" className="btn-secondary min-h-[44px] text-center">
                Admin
              </Link>
            </div>
          </div>
        ) : (
          <p className="text-sm text-text-secondary">
            No entities match the current filters.
          </p>
        )}
      </div>
    )
  }

  return (
    <div ref={containerRef} className="relative h-full w-full bg-bg-base">
      <ForceGraph2D
        ref={graphRef}
        width={dimensions.width}
        height={dimensions.height}
        graphData={graphData}
        nodeId="id"
        nodeLabel={(node) =>
          `${node.name}${node.summary ? `\n${node.summary}` : ''}`
        }
        linkLabel={(link) => link.relation}
        nodeRelSize={NODE_REL_SIZE}
        nodeVal={(node) => nodeValue(node.id, selectedSlug, hoveredSlug)}
        nodeColor={(node) => getNodeColor(node.type)}
        nodeCanvasObject={handleNodeCanvasObject}
        nodeCanvasObjectMode={() => 'replace'}
        linkColor={(link) =>
          linkEndpointId(link.source) === selectedSlug ||
          linkEndpointId(link.target) === selectedSlug
            ? GRAPH_LINK_ACTIVE
            : GRAPH_LINK
        }
        linkDirectionalArrowLength={3.5}
        linkDirectionalArrowRelPos={1}
        linkWidth={(link) =>
          linkEndpointId(link.source) === selectedSlug ||
          linkEndpointId(link.target) === selectedSlug
            ? 2
            : 1
        }
        backgroundColor={GRAPH_BG}
        onNodeClick={handleNodeClick}
        onBackgroundClick={handleBackgroundClick}
        onNodeHover={handleNodeHover}
        onEngineTick={handleEngineTick}
        onRenderFramePost={handleRenderFramePost}
        cooldownTicks={100}
        d3AlphaDecay={0.028}
        d3VelocityDecay={0.32}
      />
    </div>
  )
}
