import type { ProposedEntity } from "../lib/types";

export const COMPANIES: Array<ProposedEntity> = [
  {
    slug: "openai",
    name: "OpenAI",
    type: "company",
    summary:
      "San Francisco research lab that turned large language models into a mass cultural event via ChatGPT, then became the most closely watched company in AI.",
    tags: ["frontier-lab", "gpt", "chatgpt"],
    contentMarkdown: `In December 2015 a small group of researchers and entrepreneurs — including [[ilya-sutskever]], [[greg-brockman]], and [[sam-altman]] — announced a nonprofit lab in [[san-francisco]] with an almost absurd mission: build [[agi]] and ensure it benefits everyone. A decade later that lab had become the most famous company in artificial intelligence, the maker of [[chatgpt]], and the center of boardroom drama, regulatory hearings, and a multi-billion-dollar partnership with [[microsoft]].

The path was anything but straight. OpenAI began as an open-research nonprofit, reinvented itself as a capped-profit company, and shipped models that moved from research curiosities ([[gpt-3-release-2020]]) to household products ([[chatgpt-launch-2022]]). Along the way alumni spun out rivals like [[anthropic]] and [[safe-superintelligence]], while the [[openai-board-crisis-2023]] briefly made the company's governance a global news story.

## Flagship products

- **[[chatgpt]]** — the consumer interface that made LLMs mainstream
- **[[gpt-4]]**, **[[o1]]**, and **[[gpt-5]]** — successive frontier language models
- **[[dalle]]**, **[[sora]]**, and **[[whisper]]** — image, video, and speech systems

## What made it matter

OpenAI proved that [[scaling-laws]], [[transformer]] architectures, and [[rlhf]] post-training could produce systems people actually wanted to use — and that the race to [[foundation-model]] dominance would reshape [[microsoft]], [[google]], [[nvidia]], and every lab that followed.`,
  },
  {
    slug: "anthropic",
    name: "Anthropic",
    type: "company",
    summary:
      "Safety-first frontier lab founded by former OpenAI leaders, best known for Claude and Constitutional AI.",
    tags: ["frontier-lab", "claude", "ai-safety"],
    contentMarkdown: `In 2021 a cluster of researchers walked out of [[openai]] convinced that the industry was racing toward powerful models without a matching investment in [[alignment]]. Led by siblings [[dario-amodei]] and [[daniela-amodei]], and joined by [[jared-kaplan]], [[jack-clark]], and later interpretability researcher [[chris-olah]], they founded Anthropic in [[san-francisco]] with a blunt thesis: scale carefully, or don't scale at all.

Two years later the lab shipped [[claude]] ([[claude-launch-2023]]), an assistant that competed with [[gpt-4]] on capability while marketing itself as the thoughtful, long-context alternative. Anthropic's technical signature became [[constitutional-ai]] — training models to critique themselves against written principles rather than relying on [[rlhf]] alone.

## Defining traits

- Flagship product: the [[claude]] model family
- Research brand: [[constitutional-ai]], interpretability, responsible scaling
- Major cloud partner: [[amazon]] (AWS Bedrock), distinct from the [[openai]]–[[microsoft]] axis

## Why it mattered

Anthropic showed that a lab could leave the most famous AI company in the world, raise enormous capital, and still become a top-three frontier competitor — while making safety research part of its public identity rather than a footnote.`,
  },
  {
    slug: "deepmind",
    name: "DeepMind",
    type: "company",
    summary:
      "London lab that beat the world at Go, folded proteins, and later merged into Google DeepMind to power Gemini.",
    tags: ["research-lab", "alphago", "london"],
    contentMarkdown: `Long before ChatGPT, a London startup was teaching machines to master games older than writing. DeepMind, founded in [[london]] in 2010 by [[demis-hassabis]], [[shane-legg]], and [[mustafa-suleyman]], bet that deep reinforcement learning could crack problems humans thought required intuition. When [[alphago]] defeated Lee Sedol in 2016 ([[alphago-lee-sedol-2016]]), the world watched a machine invent moves Go masters called beautiful.

[[google]] acquired DeepMind in 2014 ([[deepmind-acquired-2014]]), giving the lab the compute to pursue science as well as games. [[alphafold]] later predicted protein structures at a scale that stunned biology. In 2023 the lab merged with Google Brain ([[google-deepmind-merge-2023]]) under Hassabis, folding decades of research into the [[gemini]] product line.

## Landmark systems

- **[[alphago]]** — superhuman Go via deep RL
- **[[alphafold]]** — protein structure prediction as scientific AI
- Research DNA that feeds today's [[gemini]] models

## Culture and legacy

DeepMind proved that long-horizon research bets — not only chatbots — could redefine what AI was for. Its alumni and ideas still shape debates about [[agi]], from [[david-silver]]'s RL work to [[mustafa-suleyman]]'s later path through [[inflection-ai]] into [[microsoft]].`,
  },
  {
    slug: "google",
    name: "Google",
    type: "company",
    summary:
      "Search giant and Alphabet subsidiary whose researchers invented the Transformer and now race with Gemini after merging Brain and DeepMind.",
    tags: ["big-tech", "gemini", "alphabet"],
    contentMarkdown: `For years Google was the quiet giant of modern AI: its researchers invented the [[transformer]] ([[attention-is-all-you-need]]), shipped [[bert]] into Search, and trained [[palm]] in the background while the public still associated the company with blue links. Then [[chatgpt-launch-2022]] arrived, and the company's "AI-first" slogan suddenly felt like a race it was losing.

CEO [[sundar-pichai]] responded by accelerating productization and, in 2023, merging Google Brain with [[deepmind]] ([[google-deepmind-merge-2023]]) under [[demis-hassabis]]. The unified bet became [[gemini]] ([[gemini-launch-2023]]) — a multimodal [[foundation-model]] family meant to reclaim the narrative from [[openai]] and [[anthropic]].

## AI spine

- Architecture heritage: [[attention]], [[transformer]], [[bert]], [[palm]]
- Product face: [[gemini]] across Search, Workspace, and cloud APIs
- Infrastructure: custom TPUs alongside [[nvidia]] GPUs

## The paradox

Google both invented the modern LLM stack and got blindsided by a consumer chat product. That tension — research excellence versus product urgency — still defines how the company competes with [[microsoft]], [[meta]], and open-weight challengers like [[deepseek]].`,
  },
  {
    slug: "xai",
    name: "xAI",
    type: "company",
    summary:
      "Elon Musk's AI lab, founded after his exit from OpenAI's orbit, building Grok and the Colossus supercluster.",
    tags: ["frontier-lab", "grok", "musk"],
    contentMarkdown: `[[elon-musk]] helped create [[openai]], then spent years publicly criticizing the direction it took under [[sam-altman]]. In 2023 he answered with xAI — a new lab whose first product, [[grok]], launched inside the social network formerly known as Twitter, pitching itself as a less filtered alternative to [[chatgpt]] and [[claude]].

xAI's other signature move was industrial: building **[[colossus]]**, a vast GPU cluster meant to compress years of scaling into months. The company treats compute abundance as strategy, leaning hard on [[nvidia]] hardware while competing for talent against every frontier lab in [[san-francisco]].

## What it ships

- **[[grok]]** — conversational models integrated with X
- **[[colossus]]** — training infrastructure as a public flex
- Positioning against [[openai]], [[anthropic]], and [[google]]

## Why watch it

xAI is the clearest example of AI as personal-industrial rivalry: a co-founder of the ChatGPT lab building a competitor with megawatts, memes, and a direct line to a massive social feed.`,
  },
  {
    slug: "meta",
    name: "Meta",
    type: "company",
    summary:
      "Social giant that made open-weight Llama models a strategic weapon, guided by Yann LeCun's research culture.",
    tags: ["big-tech", "llama", "open-weights"],
    contentMarkdown: `While [[openai]] and [[anthropic]] guarded their weights, [[mark-zuckerberg]] made a different bet: release powerful models and let the world build on them. Meta's [[llama]] family — especially after [[llama-open-weights-2023]] — turned [[open-weights]] distribution into a strategic weapon, flooding [[hugging-face]] with derivatives and forcing closed labs to justify their walls.

Behind that strategy sits [[yann-lecun]], Meta's Chief AI Scientist and a vocal skeptic of near-term doom narratives. FAIR's research culture, born when Facebook still sounded like a college directory, now feeds products across Instagram, WhatsApp, and the company's metaverse ambitions.

## Pillars

- **[[llama]]** — flagship open-weight [[foundation-model]] line
- Research leadership from [[yann-lecun]] and FAIR
- Massive [[nvidia]] training spend competing with [[google]] and [[microsoft]]

## Impact

Meta proved that "open" could be a competitive moat: developers who fine-tune Llama often never touch [[gpt-4]] APIs. That choice reshaped pricing, talent, and the politics of [[agi]] access worldwide.`,
  },
  {
    slug: "mistral-ai",
    name: "Mistral AI",
    type: "company",
    summary:
      "Paris-based frontier lab that made Europe a serious player in open and commercial language models.",
    tags: ["frontier-lab", "europe", "open-weights"],
    contentMarkdown: `In 2023, while American labs dominated headlines, a small team in [[paris]] led by [[arthur-mensch]] shipped models so capable that developers briefly wondered if Europe had just skipped a generation. Mistral AI mixed open-weight releases with commercial APIs, positioning itself as the Continent's answer to [[openai]] and [[meta]]'s [[llama]].

The company's speed — from founding to frontier-class models in months — owed much to talent from [[google]] and Meta, plus a European policy environment shaped by the [[eu-ai-act]]. Mistral became proof that [[foundation-model]] labs need not only be Bay Area stories.

## Signature moves

- Rapid open and closed model releases competing with [[llama]] and [[claude]]
- Strong developer brand across Europe and beyond
- Explicit European identity amid US–China AI polarization

## Why it mattered

Mistral turned [[paris]] into a node on the global AI map overnight, and showed that open-weight strategies could coexist with serious commercial ambition.`,
  },
  {
    slug: "cohere",
    name: "Cohere",
    type: "company",
    summary:
      "Toronto-rooted enterprise LLM company co-founded by Transformer co-author Aidan Gomez.",
    tags: ["enterprise", "llm", "toronto"],
    contentMarkdown: `Not every LLM company wanted to be a consumer chatbot. Cohere, co-founded by [[aidan-gomez]] — one of the co-authors of [[attention-is-all-you-need]] — built for enterprises that needed retrieval, embeddings, and controllable language models rather than viral apps. Roots in [[toronto]]'s deep-learning scene gave it proximity to [[geoffrey-hinton]]'s intellectual lineage without the ChatGPT circus.

While [[openai]] chased consumer mindshare, Cohere sold the unglamorous middle: RAG pipelines, private deployments, and models tuned for business workflows — a quieter path adjacent to [[retrieval-augmented-generation]] and enterprise clouds.

## Focus

- Enterprise language models, embeddings, and retrieval
- Co-founder pedigree from the original [[transformer]] paper
- Competes for API budgets against [[openai]], [[anthropic]], and [[google]]

## Niche that mattered

Cohere reminded the industry that [[foundation-model]] value is not only chat interfaces — it is also the boring, high-margin work of putting language into company systems safely.`,
  },
  {
    slug: "deepseek",
    name: "DeepSeek",
    type: "company",
    summary:
      "Chinese lab that shocked markets in 2025 with efficient open reasoning models led by Liang Wenfeng.",
    tags: ["chinese-ai", "open-weights", "reasoning"],
    contentMarkdown: `In January 2025, a relatively little-known Chinese lab briefly knocked hundreds of billions off Western tech valuations. DeepSeek, led by [[liang-wenfeng]] and based in the [[beijing]] AI ecosystem, released **[[deepseek-r1]]** — a reasoning-focused open-weight model that looked startlingly competitive with systems from [[openai]] and [[anthropic]], at a fraction of the rumored training cost ([[deepseek-r1-shock-2025]]).

The shock was not only performance. It was the story it told about [[scaling-laws]], [[mixture-of-experts]], and whether US export controls and [[nvidia]] chip scarcity could preserve a durable lead.

## What stood out

- **[[deepseek-r1]]** — open reasoning model that went viral worldwide
- Extreme engineering efficiency under hardware constraints
- Competition with [[alibaba]] [[qwen]], [[bytedance]] [[doubao]], and [[moonshot-ai]] [[kimi]]

## Aftershock

DeepSeek forced every frontier lab to answer a new question: if open Chinese models can match closed Western ones on key benchmarks, what exactly is the moat?`,
  },
  {
    slug: "safe-superintelligence",
    name: "Safe Superintelligence",
    type: "company",
    summary:
      "Ilya Sutskever's post-OpenAI lab with a single product: safe superintelligence, no near-term chat apps.",
    tags: ["ai-safety", "research-lab", "agi"],
    contentMarkdown: `After helping build [[openai]] and surviving the [[openai-board-crisis-2023]], [[ilya-sutskever]] left to found Safe Superintelligence (SSI) in 2024. The pitch was almost monastic: one mission, no consumer chatbot, no quarterly feature race — only the problem of reaching safe superintelligence.

In a market obsessed with shipping assistants, SSI's refusal to productize became its brand. It attracted talent and capital by treating [[alignment]] as the product, not a safety team bolted onto a growth company.

## Stance

- Founded by [[ilya-sutskever]] after departing [[openai]]
- Explicitly avoids near-term commercial model launches
- Competes for researchers with [[anthropic]], [[openai]], and [[thinking-machines-lab]]

## Why it exists

SSI is a bet that the next leap toward [[agi]] requires organizational focus that a ChatGPT-scale business cannot maintain — a living critique of the lab Sutskever once co-founded.`,
  },
  {
    slug: "thinking-machines-lab",
    name: "Thinking Machines Lab",
    type: "company",
    summary:
      "Mira Murati's post-OpenAI startup aiming to make frontier models more customizable and collaborative.",
    tags: ["frontier-lab", "startups", "openai-alumni"],
    contentMarkdown: `When [[mira-murati]] left [[openai]] — after years as CTO and a brief stint as interim CEO during [[openai-board-crisis-2023]] — the industry assumed she would not stay quiet. Thinking Machines Lab, launched in 2025 with co-founders including [[john-schulman]], positioned itself around a softer but ambitious idea: frontier capability plus human customization, not only raw scaling.

The company entered a crowded alumni landscape alongside [[anthropic]] and [[safe-superintelligence]], proving that OpenAI's diaspora had become an ecosystem of its own.

## Ambition

- Founded by former [[openai]] CTO [[mira-murati]]
- Co-founders include RL pioneer [[john-schulman]]
- Focus on collaborative, customizable [[foundation-model]] systems

## Context

Thinking Machines is less a single-product story than a people story: what happens when the operators of [[chatgpt]] and [[gpt-4]] leave to build again from a blank page.`,
  },
  {
    slug: "inflection-ai",
    name: "Inflection AI",
    type: "company",
    summary:
      "Builder of the Pi assistant whose talent and tech largely folded into Microsoft after a 2024 deal.",
    tags: ["assistant", "microsoft", "startups"],
    contentMarkdown: `Inflection AI tried to build a kinder chatbot. Co-founded by [[mustafa-suleyman]] — already famous from [[deepmind]] — with Reid Hoffman and Karén Simonyan, the company shipped Pi as a personal, emotionally aware assistant meant to feel different from [[chatgpt]]'s encyclopedic tone.

In 2024 the story bent sharply: much of Inflection's talent and technology moved into [[microsoft]], where Suleyman became CEO of Microsoft AI. The episode became a case study in how Big Tech can absorb promising AI startups without a traditional acquisition headline.

## Arc

- Built Pi as a consumer companion AI
- Founded by [[mustafa-suleyman]] after [[deepmind]] and before Microsoft AI
- 2024 talent/tech shift deepened [[microsoft]]'s AI bench alongside the [[openai]] partnership

## Lesson

Inflection showed that in the [[foundation-model]] era, the scarcest assets are people and trained systems — and both can change addresses overnight.`,
  },
  {
    slug: "world-labs",
    name: "World Labs",
    type: "company",
    summary:
      "Fei-Fei Li's startup pursuing spatial intelligence — AI that understands and generates 3D worlds.",
    tags: ["spatial-ai", "computer-vision", "startups"],
    contentMarkdown: `After ImageNet remade computer vision, [[fei-fei-li]] asked what comes after flat pixels. World Labs, which she co-founded, pursues **spatial intelligence**: models that perceive, reason about, and generate three-dimensional environments — a bet that [[multimodal-ai]] must leave the 2D screen to matter in robotics and mixed reality.

The company sits at the intersection of [[stanford-university]] research culture and [[san-francisco]] startup urgency, linking Li's ImageNet legacy ([[imagenet-created-2009]], [[imagenet-alexnet-2012]]) to a post-LLM research frontier.

## Focus

- Spatial / world models beyond text-only [[foundation-model]]s
- Founded by [[fei-fei-li]], pioneer of ImageNet
- Adjacent to robotics, simulation, and generative 3D

## Why it is interesting

World Labs is a reminder that the AI story is larger than chatbots: the next hard problems may look more like understanding a room than completing a paragraph.`,
  },
  {
    slug: "microsoft",
    name: "Microsoft",
    type: "company",
    summary:
      "Enterprise software giant that bet early on OpenAI and turned Copilot into the default face of workplace AI.",
    tags: ["big-tech", "copilot", "azure"],
    contentMarkdown: `When [[satya-nadella]] steered [[microsoft]] into a multibillion-dollar partnership with [[openai]], critics called it expensive. Then [[chatgpt]] exploded, [[github-copilot]] became a developer habit, and Azure became the cloud where many frontier models lived. Suddenly Microsoft looked less like a follower of [[google]] and more like the company that had bought a front-row seat to the future.

The relationship is complicated — Microsoft ships Copilot everywhere while OpenAI remains a separate lab — but it redefined enterprise AI distribution. Hiring [[mustafa-suleyman]] to lead Microsoft AI after [[inflection-ai]] only underlined the strategy: own the workplace surface area.

## AI footprint

- Deep partnership with [[openai]] on Azure and product integration
- **[[github-copilot]]** as the breakout coding assistant before [[cursor]]
- Consumer and productivity Copilot experiences across Office and Windows

## Strategic read

Microsoft's genius was distribution. It did not need to invent the [[transformer]]; it needed to put [[gpt-4]]-class intelligence where people already work.`,
  },
  {
    slug: "amazon",
    name: "Amazon",
    type: "company",
    summary:
      "AWS giant that became Anthropic's key cloud partner and a major host for enterprise model deployment.",
    tags: ["big-tech", "aws", "cloud"],
    contentMarkdown: `Amazon's AI story is less about a flashy consumer chatbot and more about the pipes. Under CEO [[andy-jassy]], AWS became the cloud where enterprises experiment with [[claude]], open models, and custom fine-tunes — and Amazon's large investment in [[anthropic]] made Bedrock a counterweight to the [[microsoft]]–[[openai]] stack.

Trainium and Inferentia chips hint at a longer game: reduce dependence on [[nvidia]] while still selling GPU instances to everyone who needs them.

## Pillars

- Major investor and cloud partner of [[anthropic]]
- Bedrock as a multi-model enterprise platform
- Custom silicon ambitions alongside [[nvidia]] GPUs

## Quiet power

In the [[foundation-model]] boom, Amazon often wins by being where the models run — even when another company's name is on the model card.`,
  },
  {
    slug: "apple",
    name: "Apple",
    type: "company",
    summary:
      "Consumer hardware giant betting on on-device AI and privacy as its answer to cloud-first assistants.",
    tags: ["big-tech", "on-device", "privacy"],
    contentMarkdown: `Apple entered the generative AI era late and on its own terms. Rather than launching a ChatGPT clone, it framed **Apple Intelligence** around on-device models, Private Cloud Compute, and a privacy story meant to contrast with cloud assistants from [[openai]] and [[google]].

The company has hired researchers across the industry — including alumni connected to [[ian-goodfellow]]'s generative lineage — while keeping most model details quieter than open labs. The bet is classic Apple: the best AI is the one that disappears into the phone you already trust.

## Approach

- On-device and privacy-preserving [[foundation-model]] features
- Selective cloud partnerships rather than owning a public chatbot brand
- Hardware–software integration as the moat versus [[microsoft]] and [[google]]

## Tension

Apple must prove that smaller, private models can feel as magical as [[gpt-4]] in the cloud — or users will keep jumping out to [[chatgpt]] anyway.`,
  },
  {
    slug: "alibaba",
    name: "Alibaba",
    type: "company",
    summary:
      "Chinese tech conglomerate whose Qwen models became a global open-weight force via Alibaba Cloud.",
    tags: ["chinese-ai", "qwen", "cloud"],
    contentMarkdown: `While Western audiences debated [[gpt-4]] versus [[claude]], Alibaba Cloud was shipping **[[qwen]]** — a [[foundation-model]] family that quietly became one of the most downloaded open-weight lines on [[hugging-face]]. From [[beijing]]'s broader Chinese AI ecosystem, Alibaba treated models as both research prestige and cloud product.

Qwen's release cadence pressured rivals [[baidu]], [[tencent]], [[bytedance]], and later [[deepseek]], while giving international developers a strong non-US option under an [[open-weights]] ethos.

## Highlights

- **[[qwen]]** — influential open and commercial LLM family
- Distribution through Alibaba Cloud APIs and open releases
- Competes domestically and globally on multilingual performance

## Significance

Alibaba showed that Chinese labs could shape the global open-model commons, not only domestic chat apps.`,
  },
  {
    slug: "baidu",
    name: "Baidu",
    type: "company",
    summary:
      "China's search giant with a long AI research history and the ERNIE foundation-model family.",
    tags: ["chinese-ai", "ernie", "search"],
    contentMarkdown: `Before the ChatGPT panic, Baidu had already spent years calling itself an AI company. The search giant — sometimes nicknamed China's Google — built speech, vision, and autonomous-driving stacks early, and later launched the **ERNIE** [[foundation-model]] family to compete with [[openai]]-style assistants in Chinese markets.

[[andrew-ng]] once led Baidu's AI group, a reminder of how global talent flowed through [[beijing]] long before [[deepseek-r1-shock-2025]]. Today Baidu races [[alibaba]], [[tencent]], and [[bytedance]] for enterprise and consumer AI share.

## Legacy threads

- Early deep-learning investment relative to peers
- ERNIE models for search, cloud, and apps
- Historical link to Western researchers like [[andrew-ng]]

## Context

Baidu is the incumbent that had to reinvent itself when startups and siblings in Chinese Big Tech turned LLMs into a national priority.`,
  },
  {
    slug: "bytedance",
    name: "ByteDance",
    type: "company",
    summary:
      "TikTok's parent company, applying recommendation-scale infrastructure to Doubao and domestic LLMs.",
    tags: ["chinese-ai", "doubao", "recommendation"],
    contentMarkdown: `ByteDance already knew how to train models that hold human attention — that is what TikTok's recommendation engine is. Turning that infrastructure toward language, it built **[[doubao]]**, a domestic assistant and [[foundation-model]] family competing with [[alibaba]] [[qwen]], [[moonshot-ai]] [[kimi]], and [[deepseek]].

The company's edge is data feedback loops at consumer scale, plus engineering culture optimized for latency and personalization rather than academic leaderboards alone.

## Assets

- **[[doubao]]** assistant and model family
- Recommendation-system DNA applied to generative AI
- Fierce rivalry with [[tencent]] and [[alibaba]] in China

## Global tension

ByteDance's AI ambitions sit beside geopolitical scrutiny of TikTok — a reminder that model quality and trust are different currencies.`,
  },
  {
    slug: "tencent",
    name: "Tencent",
    type: "company",
    summary:
      "WeChat-and-gaming conglomerate shipping Hunyuan models across China's largest product surfaces.",
    tags: ["chinese-ai", "hunyuan", "cloud"],
    contentMarkdown: `If AI is about distribution, Tencent starts with an unfair map: WeChat, games, payments, and cloud relationships that already touch hundreds of millions of daily lives. Its **Hunyuan** [[foundation-model]] family is the company's bid to weave generative AI through that empire rather than invent a standalone ChatGPT moment.

Tencent competes with [[alibaba]], [[bytedance]], and [[baidu]] for talent and GPU access in [[beijing]] and beyond, while watching open releases from [[deepseek]] reset expectations about cost.

## Surfaces

- Hunyuan models for enterprise and consumer features
- Integration potential across WeChat and gaming
- Cloud AI services rivaling Alibaba Cloud

## Strategic note

Tencent may not always win model benchmarks, but it can put models where users already spend hours — a different kind of moat.`,
  },
  {
    slug: "nvidia",
    name: "NVIDIA",
    type: "company",
    summary:
      "GPU company that became the arms dealer of the generative AI boom under CEO Jensen Huang.",
    tags: ["hardware", "cuda", "gpus"],
    contentMarkdown: `The generative AI boom has a surprising protagonist: a graphics-chip company founded to render video-game worlds. Under [[jensen-huang]], [[nvidia]] turned **[[cuda]]** and data-center GPUs — especially the **[[nvidia-h100]]** — into the scarce resource every lab from [[openai]] to [[deepseek]] needed. Huang's leather-jacket keynotes became ritual; waiting lists for chips became strategy.

Competitors like [[amd]], [[groq]], and [[cerebras]] tell alternative hardware stories, but NVIDIA's software moat and installed base remain the default assumption of the [[foundation-model]] era.

## Empire

- **[[cuda]]** — the software layer researchers build on
- **[[nvidia-h100]]** and successors — training workhorses
- CUDA libraries, networking, and full-stack AI systems

## Irony

NVIDIA did not invent the [[transformer]]. It made training transformers a national-priority industrial process.`,
  },
  {
    slug: "amd",
    name: "AMD",
    type: "company",
    summary:
      "Lisa Su's chipmaker, the leading challenger to NVIDIA in AI GPUs and data-center compute.",
    tags: ["hardware", "gpus", "competition"],
    contentMarkdown: `For years [[lisa-su]] rebuilt AMD from near-irrelevance into a credible high-performance computing force. In the AI boom that credibility became existential: cloud providers and labs hunting alternatives to [[nvidia]] looked to Instinct accelerators and EPYC CPUs as the second source.

AMD cannot casually displace [[cuda]]'s software gravity, but every percentage point of share matters when [[microsoft]], [[amazon]], and [[meta]] spend tens of billions on accelerators.

## Challenge

- Instinct GPU line for AI training and inference
- EPYC CPUs in AI server designs
- Software ecosystem still catching [[cuda]]

## Family footnote

Su and [[jensen-huang]] are related by marriage in an extended family story that tech Twitter never tires of retelling — a human subplot in a brutal hardware race.`,
  },
  {
    slug: "hugging-face",
    name: "Hugging Face",
    type: "company",
    summary:
      "The GitHub of machine learning — model hub and open ecosystem led by Clément Delangue and Thomas Wolf.",
    tags: ["open-source", "model-hub", "platform"],
    contentMarkdown: `Before every company had an AI strategy, Hugging Face was already where practitioners shared transformers. Under CEO [[clement-delangue]] and chief scientist [[thomas-wolf]], the platform became the default home for [[open-weights]] releases from [[meta]] [[llama]], [[mistral-ai]], [[alibaba]] [[qwen]], and [[deepseek]].

The company sells enterprise tooling around an open commons: if GitHub is for code, Hugging Face is for models, datasets, and demos — a cultural hub as much as a startup.

## Role

- Model Hub as distribution layer for open AI
- Libraries that popularized [[transformer]] fine-tuning
- Leadership from [[clement-delangue]] and [[thomas-wolf]]

## Why it matters

Closed labs can hide weights; they cannot hide from an ecosystem that makes open alternatives one click away.`,
  },
  {
    slug: "scale-ai",
    name: "Scale AI",
    type: "company",
    summary:
      "Data-labeling and evaluation company that became infrastructure for RLHF and frontier training.",
    tags: ["data", "rlhf", "infrastructure"],
    contentMarkdown: `Models are hungry for human judgment. Scale AI, founded by [[alexandr-wang]], grew by supplying labeled data, evaluation, and [[rlhf]] annotation pipelines to labs that needed millions of preference labels — including [[openai]], [[anthropic]], and [[google]] — and later to governments treating AI as strategic infrastructure.

In a romantic telling of AI, researchers invent architectures. In the operational telling, companies like Scale turn human feedback into training signal.

## Business

- Data labeling and model evaluation at frontier scale
- [[rlhf]] and preference-data pipelines
- Founder-CEO [[alexandr-wang]] as a young face of AI infrastructure

## Quiet leverage

When every lab races on [[scaling-laws]], the bottleneck often shifts to data quality — Scale's entire thesis.`,
  },
  {
    slug: "perplexity",
    name: "Perplexity",
    type: "company",
    summary:
      "AI answer-engine company turning web search into cited conversational answers under Aravind Srinivas.",
    tags: ["search", "rag", "assistant"],
    contentMarkdown: `Search boxes taught a generation to type keywords. Perplexity, led by [[aravind-srinivas]], taught them to ask questions and expect cited answers. Its **[[perplexity-answer-engine]]** blends [[foundation-model]] generation with live web retrieval — a product-shaped version of [[retrieval-augmented-generation]] aimed squarely at Google's heart.

Whether Perplexity becomes the next search giant or a feature that incumbents copy, it forced the industry to admit that blue links might not be the final UI for knowledge.

## Product bet

- Answer engine with citations rather than ten blue links
- Competes with [[google]] Search and [[chatgpt]] browsing modes
- Founded/led by former research talent including [[aravind-srinivas]]

## Stakes

Perplexity is the clearest consumer clash between classic search and generative AI — a fight about habit, not only benchmarks.`,
  },
  {
    slug: "anysphere",
    name: "Anysphere",
    type: "company",
    summary:
      "San Francisco startup behind Cursor, the AI-native code editor challenging GitHub Copilot.",
    tags: ["devtools", "cursor", "coding"],
    contentMarkdown: `Developers already lived in their editors. Anysphere, founded by [[michael-truell]] and MIT teammates in [[san-francisco]], asked what happens if the editor itself becomes an agent. **[[cursor]]** embedded [[foundation-model]]s deeply into coding workflows — multi-file edits, chat-over-codebase, agentic refactors — and grew by word of mouth among people who live in terminals.

The company competes with [[github-copilot]] from [[microsoft]], but its cultural win was making AI pairing feel native rather than bolted on.

## Product

- **[[cursor]]** — AI-first code editor
- Heavy use of models from [[openai]], [[anthropic]], and others
- Founder story centered on [[michael-truell]] and early MIT crew

## Shift

Cursor helped normalize the idea that the IDE, not the chatbot website, might be where coding [[agi]] shows up first.`,
  },
  {
    slug: "stability-ai",
    name: "Stability AI",
    type: "company",
    summary:
      "Company that popularized open image generation through Stable Diffusion and a turbulent open-source brand.",
    tags: ["generative-ai", "images", "open-source"],
    contentMarkdown: `In 2022, image generation stopped being a lab demo and became a browser tab. Stability AI amplified **[[stable-diffusion]]**, an open [[diffusion-model]] that anyone could run, fine-tune, and argue about. Against closed aesthetics from [[midjourney]] and [[openai]]'s [[dalle]], Stability bet that openness would win the artists and the memes.

The company's later years were messy — leadership churn, funding stress, community drama — but the diffusion open-source wave it rode permanently changed creative software.

## Legacy

- Popularized **[[stable-diffusion]]** as open image generation
- Contrasted with closed [[midjourney-image]] and [[dalle]]
- Helped seed a vast ecosystem of fine-tunes and UIs

## Aftertaste

Stability proved that open generative models can outrun corporate messaging — and that governing the community afterward is the hard part.`,
  },
  {
    slug: "midjourney",
    name: "Midjourney",
    type: "company",
    summary:
      "Independent research lab whose Discord-native image product defined a generation's AI aesthetic.",
    tags: ["generative-ai", "images", "design"],
    contentMarkdown: `While others shipped web apps, Midjourney built a culture inside Discord. Typing \`/imagine\` became a ritual; the model's painterly, cinematic look became the default aesthetic of early generative art. Unlike [[stability-ai]]'s open **[[stable-diffusion]]**, Midjourney kept **[[midjourney-image]]** closed, selling taste and community as much as pixels.

The lab stayed curiously independent amid Big Tech's buying spree, proving a small team could own a creative category without becoming a [[foundation-model]] generalist.

## Signature

- Discord-first product experience
- Distinct visual style versus [[dalle]] and Stable Diffusion
- Closed weights, strong brand

## Cultural dent

For millions of people, "AI art" still looks like Midjourney — a reminder that product taste can beat raw model size.`,
  },
  {
    slug: "moonshot-ai",
    name: "Moonshot AI",
    type: "company",
    summary:
      "Beijing-area startup behind Kimi, famous for extremely long-context assistants in China's LLM race.",
    tags: ["chinese-ai", "kimi", "long-context"],
    contentMarkdown: `In China's crowded LLM market, Moonshot AI found a memorable hook: context windows so large that users could drop entire libraries into **[[kimi]]** and keep chatting. The product went viral domestically, competing with [[deepseek]], [[alibaba]] [[qwen]], and [[bytedance]] [[doubao]] for attention in [[beijing]]'s startup scene.

Long context is partly engineering theater and partly genuine workflow shift — Moonshot bet that memory, not only reasoning benchmarks, would win consumers.

## Product

- **[[kimi]]** — long-context consumer assistant
- Competes in China's second-wave LLM startup cohort
- Focus on document-heavy and research workflows

## Place in the map

Moonshot is a reminder that the AI race is multi-polar: different labs optimize for different user joys, and China's consumer internet can crown winners the West barely notices — until a [[deepseek-r1]] moment forces everyone to look.`,
  },
  {
    slug: "character-ai",
    name: "Character.AI",
    type: "company",
    summary:
      "Conversational entertainment platform co-founded by Transformer pioneer Noam Shazeer, later tied to a major Google deal.",
    tags: ["consumer", "chatbots", "entertainment"],
    contentMarkdown: `Not every breakthrough model wants to be an office assistant. Character.AI, co-founded by [[noam-shazeer]] — already legendary for [[transformer]] and [[mixture-of-experts]] work at [[google]] — turned roleplay and companion chat into a consumer phenomenon, especially among younger users who wanted characters, not copilots.

The company's later entanglement with Google — talent and technology flowing back toward Mountain View in a headline-grabbing deal — underscored how quickly Big Tech re-absorbs the people who invent its future.

## Story beats

- Consumer character chat at massive engagement scale
- Co-founded by [[noam-shazeer]], author lineage from [[attention-is-all-you-need]]
- Strategic gravity well of [[google]] after breakout growth

## Why include it

Character.AI proved that LLM demand is emotional and social, not only productive — a product lesson [[chatgpt]] competitors still study.`,
  },
  {
    slug: "runway",
    name: "Runway",
    type: "company",
    summary:
      "Applied AI research company building generative video tools for filmmakers and creators.",
    tags: ["generative-video", "creative-tools", "startups"],
    contentMarkdown: `Filmmaking tools used to mean lenses and timelines. Runway treated them like prompts. The company pushed generative video and creative editing suites that let artists iterate scenes the way writers iterate sentences — a path running parallel to [[openai]]'s [[sora]] and open [[diffusion-model]] experiments.

Based in the creative-tech corridor rather than pure research prestige, Runway sits between Hollywood workflows and [[foundation-model]] papers.

## Focus

- Generative video and creative AI software
- Competes in mindshare with [[sora]] and open video models
- Bridges artists and research labs

## Stakes

Runway is an early answer to whether generative video becomes a creator tool category — or just a feature inside larger platforms.`,
  },
  {
    slug: "groq",
    name: "Groq",
    type: "company",
    summary:
      "Inference-chip company pitching Language Processing Units for extreme LLM latency versus GPU norms.",
    tags: ["hardware", "inference", "lpu"],
    contentMarkdown: `Training gets the glory; inference gets the users. Groq bets that the next bottleneck is tokens per second, not parameter count. Its Language Processing Units (LPUs) aim to serve LLMs with startlingly low latency, challenging the assumption that [[nvidia]] GPUs must dominate every stage of the stack.

Demos of blistering chat speeds made Groq a darling of developers tired of waiting on tokens — even as questions remain about generality versus [[cuda]]'s vast software world.

## Bet

- Custom LPU silicon for LLM inference
- Latency as product differentiation versus [[nvidia]]
- Competes philosophically with [[amd]] and [[cerebras]] for post-GPU narratives

## Why it matters

If inference becomes the profit center of AI, hardware stories like Groq's could matter as much as who trains the next [[gpt-5]].`,
  },
  {
    slug: "cerebras",
    name: "Cerebras",
    type: "company",
    summary:
      "Wafer-scale chip company building giant AI processors as an alternative to GPU clusters.",
    tags: ["hardware", "wafer-scale", "training"],
    contentMarkdown: `Most AI chips are small rectangles on a package. Cerebras etched a computer the size of a dinner plate — wafer-scale engines designed to train and run neural networks without stitching together thousands of GPUs. It is a radical manufacturing and systems bet against the [[nvidia]] cluster orthodoxy.

Customers exploring alternatives to [[nvidia-h100]] farms see Cerebras as a science-project-turned-product: fewer nodes, enormous on-chip memory, different software assumptions.

## Approach

- Wafer-scale AI processors
- Alternative to multi-GPU [[cuda]] clusters
- Targets training and inference workloads for large models

## Narrative role

Cerebras keeps alive the idea that AI hardware can still be reinvented — not only scaled — in the shadow of [[jensen-huang]]'s empire.`,
  },
  {
    slug: "databricks",
    name: "Databricks",
    type: "company",
    summary:
      "Data lakehouse platform that absorbed MosaicML and sells enterprise AI atop the modern data stack.",
    tags: ["enterprise", "data", "platform"],
    contentMarkdown: `Enterprises already trusted Databricks with their data. Buying MosaicML and building generative features on the lakehouse let the company sell a seductive story: your models, your data, one platform — without sending everything to [[openai]]'s API.

In the enterprise AI land grab against cloud giants [[amazon]], [[microsoft]], and [[google]], Databricks plays the open-data-culture card: notebooks, governance, and fine-tuning glued to the tables companies already own.

## Platform

- Lakehouse + MosaicML heritage for model training
- Enterprise RAG and governance workflows
- Competes with hyperscaler AI suites

## Why it fits the graph

Databricks is where [[retrieval-augmented-generation]] meets corporate reality — less glamorous than [[chatgpt]], often more decisive for Fortune 500 budgets.`,
  },
  {
    slug: "figure-ai",
    name: "Figure",
    type: "company",
    summary:
      "Humanoid robotics startup pairing embodied agents with frontier models, including OpenAI collaboration lore.",
    tags: ["robotics", "humanoid", "embodied-ai"],
    contentMarkdown: `Language models talk; humanoids have to walk. Figure builds general-purpose humanoid robots aimed at real work — warehouses, eventually homes — and has been linked with partnerships that bring [[foundation-model]] brains into physical bodies, including collaboration narratives involving [[openai]].

The company sits at the awkward, exciting border between LLM hype and classical robotics hard problems: batteries, actuators, safety cages, and the long shadow of [[agi]] as something that acts, not only chats.

## Ambition

- General-purpose humanoid robots
- Pairing embodiment with modern AI stacks
- Competes in a rising humanoid race among startups and Big Tech

## Why watch

If spatial intelligence ([[world-labs]]) and language intelligence ([[gpt-5]], [[claude]]) ever fully meet, companies like Figure are where the handshake becomes a handshake.`,
  },
  {
    slug: "elevenlabs",
    name: "ElevenLabs",
    type: "company",
    summary:
      "Voice AI startup that made synthetic speech startlingly human and sparked deepfake-era debates.",
    tags: ["voice", "audio", "generative-ai"],
    contentMarkdown: `Text was only the first interface. ElevenLabs made synthetic voices so natural that creators cloned narration styles in minutes — and ethicists immediately worried about scams and consent. The company turned speech synthesis into a mainstream generative category alongside image tools like [[midjourney]] and music models.

In a stack with [[whisper]] for ears and ElevenLabs for mouths, audio became as generative as text.

## Product space

- Ultra-realistic text-to-speech and voice cloning
- Creator and enterprise narration workflows
- Policy debates parallel to those around [[dalle]] and deepfakes

## Place in the story

ElevenLabs is a reminder that the generative wave is multimodal by nature: once [[transformer]]s conquered text, every other channel was next.`,
  },
];
