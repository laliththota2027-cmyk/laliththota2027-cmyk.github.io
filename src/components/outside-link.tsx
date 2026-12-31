import type { ComponentProps } from "react";

/** A link to another site: opens beside the portfolio instead of replacing it, and says so to screen readers. */
export function OutsideLink({ children, ...rest }: ComponentProps<"a">) {
  return <a {...rest} target="_blank" rel="noopener">{children}<span className="sr-only"> (opens in a new tab)</span></a>;
}
