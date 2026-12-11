import { useEffect, useReducer, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { formatCountdown, getDailyKey, getDropNumber, type AttemptRecord } from "@dailydrop/game-core";
import { REJECT_MESSAGES } from "@dailydrop/validation";
import {
  MAX_SCORE, PROMPT_SECONDS, caseForDay, initialState, rankFor, reducer, resultEmoji, shareText, storyFor, totalScore,
  type PromptResult, type RareCrimesCase, type RareCrimesState,
} from "@dailydrop/game-rare-crimes";
import type { GameScreenProps } from "../index";
import { attemptStore } from "../../lib/services";
import { useDaily } from "../../lib/time";
import { ProvisionalBadge } from "../../components/Badge";
import "./rare-crimes.css";

const TIER_COLORS: Record<string, string> = {
  common: "var(--tier-common)",
  uncommon: "var(--tier-uncommon)",
  rare: "var(--tier-rare)",
  "one-of-a-kind": "var(--tier-unique)",
};

function colorFor(r: PromptResult | undefined) {
  return r?.score ? TIER_COLORS[r.score.tier.id] : "var(--tier-none)";
}

/** Loads today's saved attempt, if it belongs to today's case. */
function loadSaved(gameId: string, dailyKey: string, c: RareCrimesCase): AttemptRecord<RareCrimesState> | null {
  const a = attemptStore.get<RareCrimesState>(gameId, dailyKey);
  return a?.state?.caseId === c.id ? a : null;
}

export default function RareCrimesGame({ game }: GameScreenProps) {
  // The attempt belongs to the day it started, even if midnight passes mid-game.
  const [dailyKey] = useState(() => getDailyKey());
  const [theCase] = useState(() => caseForDay(dailyKey));
  const saved = useRef(loadSaved(game.id, dailyKey, theCase));
  const [state, dispatch] = useReducer(
    (s: RareCrimesState, a: Parameters<typeof reducer>[2]) => reducer(theCase, s, a),
    undefined,
    () => saved.current?.state ?? initialState(theCase),
  );

  // Persist every step once the ranked attempt has started.
  useEffect(() => {
    if (state.phase === "intro") return;
    const now = Date.now();
    const prev = saved.current;
    const done = state.phase === "summary";
    const rec: AttemptRecord<RareCrimesState> = {
      gameId: game.id,
      dailyKey,
      status: done ? "completed" : "in-progress",
      startedAt: prev?.startedAt ?? now,
      updatedAt: now,
      ...(done ? { completedAt: prev?.completedAt ?? now, score: totalScore(state.results) } : {}),
      state,
    };
    saved.current = rec;
    attemptStore.save(rec);
  }, [state, game.id, dailyKey]);

  const drop = getDropNumber(dailyKey);

  return (
    <div className="rc" data-testid="rare-crimes">
      {state.phase === "intro" && <Intro c={theCase} drop={drop} onStart={() => dispatch({ type: "start", now: Date.now() })} />}
      {state.phase === "prompt" && (
        <Prompt
          key={state.index}
          c={theCase}
          state={state}
          onSubmit={(raw) => dispatch({ type: "submit", raw, now: Date.now() })}
          onTimeout={() => dispatch({ type: "timeout", now: Date.now() })}
        />
      )}
      {state.phase === "reveal" && (
        <Reveal c={theCase} state={state} onNext={() => dispatch({ type: "next", now: Date.now() })} />
      )}
      {state.phase === "summary" && <Summary c={theCase} drop={drop} results={state.results} />}
    </div>
  );
}

function Progress({ total, results, current }: { total: number; results: PromptResult[]; current: number }) {
  return (
    <div className="rc-progress" aria-label={`Clue ${Math.min(current + 1, total)} of ${total}`}>
      {Array.from({ length: total }).map((_, i) => (
        <span key={i} className={i === current && !results[i] ? "seg seg-now" : "seg"} style={results[i] ? { background: colorFor(results[i]) } : undefined} />
      ))}
    </div>
  );
}

function Intro({ c, drop, onStart }: { c: RareCrimesCase; drop: number; onStart: () => void }) {
  return (
    <section className="rc-card rc-intro">
      <div className="rc-tape" aria-hidden="true">CRIME SCENE · DO NOT CROSS · CRIME SCENE · DO NOT CROSS</div>
      <p className="rc-kicker">Rare Crimes · Case #{drop}</p>
      <h1 className="rc-title">{c.title}</h1>
      <p className="rc-teaser">{c.teaser}</p>
      <ol className="rc-rules">
        <li><b>7 clues</b>, one at a time, <b>{PROMPT_SECONDS} seconds</b> each.</li>
        <li>Your answer has to fit the prompt. <b>The rarer it is, the more it scores.</b></li>
        <li>Your answers fill in the crime. Read the story at the end.</li>
      </ol>
      <div className="rc-notice">
        <ProvisionalBadge />
        <p>This is your one ranked attempt today. Scores come from our own list of expected answers until enough people have played.</p>
      </div>
      <button className="btn btn-brand btn-block" onClick={onStart} data-testid="rc-start">Open the case</button>
    </section>
  );
}

function Prompt({ c, state, onSubmit, onTimeout }: { c: RareCrimesCase; state: RareCrimesState; onSubmit: (raw: string) => void; onTimeout: () => void }) {
  const prompt = c.prompts[state.index]!;
  const [value, setValue] = useState("");
  const [left, setLeft] = useState(PROMPT_SECONDS * 1000);
  const fired = useRef(false);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => input.current?.focus(), []);
  useEffect(() => {
    const start = state.promptStartedAt ?? Date.now();
    const tick = () => {
      const ms = PROMPT_SECONDS * 1000 - (Date.now() - start);
      setLeft(Math.max(0, ms));
      if (ms <= 0 && !fired.current) {
        fired.current = true;
        onTimeout();
      }
    };
    tick();
    const id = window.setInterval(tick, 100);
    return () => window.clearInterval(id);
  }, [state.promptStartedAt, onTimeout]);

  const secs = Math.ceil(left / 1000);
  return (
    <section className="rc-card">
      <Progress total={c.prompts.length} results={state.results} current={state.index} />
      <p className="rc-kicker">Clue {state.index + 1} of {c.prompts.length}</p>
      <h2 className="rc-prompt" data-testid="rc-prompt">{prompt.prompt}</h2>
      <p className="rc-hint">{prompt.hint}</p>
      <div className={secs <= 5 ? "rc-timer is-low" : "rc-timer"} role="progressbar" aria-label="Time left" aria-valuemin={0} aria-valuemax={PROMPT_SECONDS} aria-valuenow={secs}>
        <div style={{ width: `${(left / (PROMPT_SECONDS * 1000)) * 100}%` }} />
      </div>
      <p className="rc-secs">{secs}s</p>
      <form
        className="rc-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (!fired.current) {
            fired.current = true;
            onSubmit(value);
          }
        }}
      >
        <input
          ref={input}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          maxLength={40}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          enterKeyHint="go"
          placeholder="Type your answer"
          aria-label={prompt.prompt}
          data-testid="rc-input"
        />
        <button className="btn btn-brand" type="submit" data-testid="rc-submit">Lock it in</button>
      </form>
    </section>
  );
}

function Reveal({ c, state, onNext }: { c: RareCrimesCase; state: RareCrimesState; onNext: () => void }) {
  const r = state.results[state.index]!;
  const prompt = c.prompts[state.index]!;
  const last = state.index === c.prompts.length - 1;
  const label =
    r.outcome === "timeout" ? "Time's up"
    : r.outcome === "rejected" ? REJECT_MESSAGES[r.reason ?? "empty"]
    : r.score!.tier.label;

  return (
    <section className="rc-card" aria-live="polite">
      <Progress total={c.prompts.length} results={state.results} current={state.index} />
      <p className="rc-kicker">{prompt.prompt}</p>
      <span className="rc-tier" style={{ background: colorFor(r) }} data-testid="rc-tier">{label}</span>
      <p className="rc-answer">{r.raw.trim() || "No answer"}</p>
      <p className="rc-points" data-testid="rc-points">+{r.points}</p>
      {r.score?.unverified && (
        <p className="rc-explain">Not on our list yet, so it counts as Rare for now. Real answer checks arrive with the server.</p>
      )}
      <div className="rc-common">
        <p className="rc-common-title">Expected common answers <span className="muted">(our list, not player data)</span></p>
        <p>{prompt.baseline.common.join(" · ")}</p>
      </div>
      <button className="btn btn-brand btn-block" onClick={onNext} autoFocus data-testid="rc-next">
        {last ? "Close the case" : "Next clue"}
      </button>
    </section>
  );
}

function Summary({ c, drop, results }: { c: RareCrimesCase; drop: number; results: PromptResult[] }) {
  const total = totalScore(results);
  const { msLeft } = useDaily();
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");
  const text = shareText(c, drop, results);
  const story = storyFor(c, results);

  return (
    <section className="rc-card rc-summary">
      <p className="rc-kicker">Case closed · #{drop}</p>
      <div className="rc-verdict">
        <div>
          <h1 className="rc-rank" data-testid="rc-rank">{rankFor(total)}</h1>
          <ProvisionalBadge />
        </div>
        <p className="rc-total"><span data-testid="rc-total">{total}</span><small>/{MAX_SCORE}</small></p>
      </div>

      <article className="rc-story" data-testid="rc-story">
        <h2>{c.title}</h2>
        <p>
          {story.map((seg, i) =>
            seg.kind === "text" ? (
              <span key={i}>{seg.text}</span>
            ) : (
              <mark key={i} style={{ borderColor: colorFor(results[seg.slot]) }} className={seg.missing ? "is-missing" : undefined}>{seg.text}</mark>
            ),
          )}
        </p>
      </article>

      <ul className="rc-breakdown">
        {results.map((r, i) => (
          <li key={i}>
            <span aria-hidden="true">{resultEmoji(r)}</span>
            <span className="rc-b-answer">{r.raw.trim() || "No answer"}</span>
            <span className="muted">{r.score?.tier.label ?? (r.outcome === "timeout" ? "Time's up" : "Not counted")}</span>
            <b>{r.points}</b>
          </li>
        ))}
      </ul>

      <pre className="rc-share" data-testid="rc-share">{text}</pre>
      <button
        className="btn btn-brand btn-block"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setCopied("ok");
          } catch {
            setCopied("fail");
          }
        }}
      >
        {copied === "ok" ? "Copied" : copied === "fail" ? "Couldn't copy: select the text above" : "Copy result"}
      </button>

      <p className="rc-next-drop">Next case in <b>{formatCountdown(msLeft)}</b></p>
      <p className="muted rc-small">Leaderboards open once real players have been scored.</p>
      <Link to="/" className="btn btn-ghost btn-block">Back to today's games</Link>
    </section>
  );
}
