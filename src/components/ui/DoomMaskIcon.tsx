export function DoomMaskIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Hooded cowl silhouette */}
      <path
        d="M16 2L6 8.5L3.5 22L8 29.5H24L28.5 22L26 8.5L16 2Z"
        fill="var(--bg-void)"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="miter"
      />
      {/* Inner hood fold */}
      <path
        d="M16 4.5L9 9.5L7.5 21.5L10.5 27H21.5L24.5 21.5L23 9.5L16 4.5Z"
        fill="var(--bg-panel-2)"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.5"
      />
      {/* Angular armored faceplate */}
      <path
        d="M10.5 10.5L16 8.5L21.5 10.5L22.5 19.5L19 25.5H13L9.5 19.5L10.5 10.5Z"
        fill="var(--bg-panel)"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      {/* Brow ridge & nose bridge */}
      <path
        d="M10.5 13.2L16 14.8L21.5 13.2M16 14.8V19"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="square"
      />
      {/* Glowing eye slits */}
      <polygon points="11.3,14.8 14.8,15.7 11.8,16.5" fill="currentColor" />
      <polygon points="20.7,14.8 17.2,15.7 20.2,16.5" fill="currentColor" />
      {/* Armored mouthplate & vertical grille vents */}
      <path
        d="M12.2 20.2H19.8L18.5 24.4H13.5L12.2 20.2Z"
        fill="var(--bg-void)"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M14.2 20.8V23.8M16 20.8V23.8M17.8 20.8V23.8"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="square"
      />
    </svg>
  );
}
