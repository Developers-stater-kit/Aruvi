import { cx } from "@/lib/format";
import s from "./Wordmark.module.css";

/**
 * The English wordmark, drawn from svg/aruvi-wordmark.svg (handoff 3.1).
 * Never retype ARUVI in a font. Colour follows currentColor.
 */
interface WordmarkProps {
  width: number;
  className?: string;
  /** Accessible name; pass null when a parent link already names it. */
  label?: string | null;
}

export function Wordmark({ width, className, label = "ARUVI" }: WordmarkProps) {
  const height = Math.round((width * 108) / 434);
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="-4 -2 434 108" width={width} height={height} fill="currentColor" className={className} {...a11y}>
      <path d="M41 8 L6 100 L10.5 100 L43.8 14 Z M38 0 H49 L91 100 H76 Z M-3 97 H20 V100 H-3 Z M67 97 H100 V100 H67 Z" />
      <path d="M18 68 C28 61 35 73 45 66 C52 61 58 65 64 68 L65.4 71.5 C58 69 53 65.5 46.5 70 C36 77 28 66 16.6 71.6 Z" />
      <path d="M120 0 H133 V100 H120 Z M111 0 H133 V3 H111 Z M111 97 H143 V100 H111 Z" />
      <path
        fillRule="evenodd"
        d="M133 0 H146 C166 0 177 10 177 26 C177 43 164 53 146 53 H133 V49.5 H143 C156 49.5 163 41 163 26 C163 11 156 3.5 143 3.5 H133 Z"
      />
      <path d="M139 52 H154.5 C167 78 176 96 191 96 C201 96 206 88 206.5 74 L209 82 C206 96 200 103 189 103 C169 103 155 85 139 52 Z" />
      <path d="M206 0 H219 V64 C219 86 228 96.5 245 96.5 C262 96.5 270 85 270 64 V0 H274.5 V64 C274.5 89 262 102 242 102 C219 102 206 90 206 66 Z M197 0 H229 V3 H197 Z M260 0 H285 V3 H260 Z" />
      <path d="M297 0 H312 L350 100 H339 Z M346.5 92 L343.8 86 L377.5 0 H382 Z M288 0 H321 V3 H288 Z M368 0 H391 V3 H368 Z" />
      <path d="M405 0 H418 V100 H405 Z M396 0 H427 V3 H396 Z M396 97 H427 V100 H396 Z" />
    </svg>
  );
}

/** The stream symbol, svg/aruvi-symbol.svg. Stroke follows the size rule in 3.1. */
export function StreamSymbol({ width, className }: { width: number; className?: string }) {
  const stroke = width > 90 ? 6 : width >= 38 ? 8 : 11;
  return (
    <svg
      viewBox="0 0 160 100"
      width={width}
      height={Math.round((width * 100) / 160)}
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="square"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 14 H28 C42 14 40 38 54 38 H64 C78 38 76 62 90 62 H100 C114 62 112 86 126 86 H156" />
    </svg>
  );
}

/**
 * The logo: the stream symbol beside the ARUVI wordmark. Sized by height
 * through --lockup-h; the symbol takes the accent colour (--lockup-accent).
 */
export function Lockup({ className, label = "ARUVI" }: { className?: string; label?: string | null }) {
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true as const };
  return (
    <span className={cx(s.lockup, className)} {...a11y}>
      <StreamSymbol width={48} className={s.symbol} />
      <Wordmark width={132} label={null} className={s.word} />
    </span>
  );
}
