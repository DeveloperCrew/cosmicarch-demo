interface ArrowUpRightProps {
  className?: string;
}

export function ArrowUpRight({ className }: ArrowUpRightProps) {
  return (
    <svg
      className={className}
      width="9"
      height="9"
      viewBox="0 0 9 9"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1.5 7.5 7.5 1.5M2.5 1.5h5v5"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="square"
      />
    </svg>
  );
}
