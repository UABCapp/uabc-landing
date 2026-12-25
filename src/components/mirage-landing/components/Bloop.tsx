"use client";

import { useId } from "react";
import styles from "./bloop.module.css";

export type BloopExpression = "whisk" | "normal" | "blink" | "double-blink" | "wink" | "curious" | "playful";

const body = "M64 32.4C66.76 32.4 69.72 30.27 73.5 28.54C77.28 26.82 81.7 26.11 84.7 28.15C87.7 30.18 88.91 34.74 88.96 39.04C89 43.35 88.34 46.96 89.63 49.2C90.93 51.44 94.38 52.67 98.09 54.87C101.8 57.06 105.14 60.39 105.4 64C105.66 67.61 102.84 71.09 99.46 73.5C96.07 75.91 92.75 77.41 91.37 79.8C89.99 82.19 90.35 85.82 89.96 89.96C89.56 94.09 87.96 98.27 84.7 99.85C81.44 101.43 76.89 100.2 73.13 98.09C69.38 95.98 66.58 93.6 64 93.6C61.42 93.6 58.62 95.98 54.87 98.09C51.11 100.2 46.56 101.43 43.3 99.85C40.04 98.27 38.44 94.09 38.04 89.96C37.65 85.82 38.01 82.19 36.63 79.8C35.25 77.41 31.93 75.91 28.54 73.5C25.16 71.09 22.34 67.61 22.6 64C22.86 60.39 26.2 57.06 29.91 54.87C33.62 52.67 37.07 51.44 38.37 49.2C39.66 46.96 39 43.35 39.04 39.04C39.09 34.74 40.3 30.18 43.3 28.15C46.3 26.11 50.72 26.82 54.5 28.54C58.28 30.27 61.24 32.4 64 32.4Z";

export function Bloop({ expression = "whisk", className = "", size = 128, paused = false, compact = false }: {
  expression?: BloopExpression;
  className?: string;
  size?: number;
  paused?: boolean;
  compact?: boolean;
}) {
  const id = `bloop-${useId().replace(/:/g, "")}`;
  return <svg aria-hidden="true" focusable="false" className={`${styles.bloop} ${className}`} data-expression={expression} data-paused={paused} width={size} height={size} viewBox={compact ? "18 18 92 92" : "0 0 128 128"}>
    <defs>
      <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="128" height="128" style={{ maskType: "luminance" }}>
        <rect width="128" height="128" fill="white" />
        <g className={styles.gaze} fill="black">
          <ellipse className={`${styles.eye} ${styles.left}`} cx="51" cy="63.5" rx="5.5" ry="7.75" />
          <ellipse className={`${styles.eye} ${styles.right}`} cx="76" cy="63.5" rx="5.5" ry="7.75" />
          <path className={styles.whisk} d="M73 58.5C71.3 57.4 69.7 59.9 71.4 61L77.3 64L71.4 67C69.7 68.1 71.3 70.6 73 69.5L81.7 65.4C83 64.7 83 63.3 81.7 62.6Z" />
        </g>
      </mask>
    </defs>
    <g mask={`url(#${id})`}><path d={body} transform="rotate(-12 64 64)" fill="currentColor" /></g>
  </svg>;
}
