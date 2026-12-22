/** Simple 2 px line icons with no fill (handoff 3.7). No icon library is needed. */
type IconProps = { size?: number; className?: string };

function Svg({ size = 24, className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className={className}
    >
      {children}
    </svg>
  );
}

export const ArrowLeft = (p: IconProps) => (
  <Svg {...p}>
    <path d="M15 4 L7 12 L15 20" />
  </Svg>
);

export const ArrowRight = (p: IconProps) => (
  <Svg {...p}>
    <path d="M9 4 L17 12 L9 20" />
  </Svg>
);

export const Close = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 4 L20 20 M20 4 L4 20" />
  </Svg>
);

export const Plus = ({ size = 18, className }: IconProps) => (
  <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 18 18" stroke="currentColor" strokeWidth={2} className={className}>
    <path d="M2 9 H16 M9 2 V16" />
  </svg>
);

export const Minus = ({ size = 18, className }: IconProps) => (
  <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 18 18" stroke="currentColor" strokeWidth={2} className={className}>
    <path d="M2 9 H16" />
  </svg>
);

/** Menu button: two lines, the upper one stepped (3.6). */
export const MenuLines = ({ className }: { className?: string }) => (
  <svg aria-hidden="true" focusable="false" width={28} height={20} viewBox="0 0 28 20" fill="none" stroke="currentColor" strokeWidth={2} className={className}>
    <path d="M1 3 H12 C15 3 14 10 17 10 H27 M1 17 H27" />
  </svg>
);

/** Error marker for form messages: words plus an icon, never colour alone (3.2). */
export const Alert = ({ size = 18, className }: IconProps) => (
  <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth={2} className={className}>
    <circle cx="9" cy="9" r="7.5" />
    <path d="M9 4.5 V10 M9 12.2 V13.6" />
  </svg>
);
