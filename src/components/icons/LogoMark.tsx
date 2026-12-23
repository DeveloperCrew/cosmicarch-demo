interface LogoMarkProps {
  className?: string;
}

/**
 * Cosmic mark: a solid circle with a roof-and-mountain shape cut out of it.
 * The circle follows the text colour, the cut-out shows what is behind it,
 * so the same mark works on light and dark backgrounds.
 */
export function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="272 282.5 700 700"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M272 632.5a350 350 0 1 0 700 0a350 350 0 1 0-700 0Z M735 468L967 697A350 350 0 0 1 820 920L725 828V731H654V763L563 674L362 860L343 838Z"
      />
    </svg>
  );
}
