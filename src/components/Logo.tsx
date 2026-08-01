type LogoProps = {
  className?: string
  size?: number
}

export function Logo({ className, size = 24 }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      width={size}
      height={size}
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="512" height="512" rx="108" fill="#252525" />
      <path
        d="M256 148 L172 332 M256 148 L340 332 M196 332 L316 332"
        stroke="#529cca"
        strokeWidth="20"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
      <circle cx="256" cy="148" r="40" fill="#529cca" />
      <circle cx="172" cy="332" r="32" fill="#6badde" />
      <circle cx="340" cy="332" r="32" fill="#6badde" />
    </svg>
  )
}
