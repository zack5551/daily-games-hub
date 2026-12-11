import type { ReactNode } from "react";

type Tone = "neutral" | "brand" | "warn" | "done";

export function Badge({ children, tone = "neutral", title }: { children: ReactNode; tone?: Tone; title?: string }) {
  return <span className={`badge badge-${tone}`} title={title}>{children}</span>;
}

/** Standard label for anything that isn't real player data. */
export function ProvisionalBadge() {
  return (
    <Badge tone="warn" title="Scored against our own list of expected answers, not real player data.">
      Provisional score
    </Badge>
  );
}
