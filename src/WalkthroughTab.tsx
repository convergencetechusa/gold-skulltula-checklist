import { useMemo, useState } from "react";
import { WALKTHROUGH, WALKTHROUGH_STEP_IDS } from "./walkthrough";
import type { ProgressMap } from "./storage";

export function WalkthroughTab({
  progress,
  onToggle,
}: {
  progress: ProgressMap;
  onToggle: (id: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [chapterId, setChapterId] = useState("all");
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const search = query.trim().toLowerCase();
  const doneCount = WALKTHROUGH_STEP_IDS.filter((id) => progress[id]).length;
  const total = WALKTHROUGH_STEP_IDS.length;

  const chapters = useMemo(() => {
    return WALKTHROUGH.map((chapter) => {
      const shown = chapter.steps.filter((step) => {
        if (!search) return true;
        return [chapter.title, chapter.summary, step.text, step.note ?? ""]
          .join(" ")
          .toLowerCase()
          .includes(search);
      });
      const done = chapter.steps.filter((step) => progress[step.id]).length;
      return { ...chapter, shown, done };
    }).filter((chapter) => {
      if (chapterId !== "all" && chapter.id !== chapterId) return false;
      return chapter.shown.length > 0;
    });
  }, [chapterId, search, progress]);

  return (
    <>
      <div className="progress-card">
        <div className="progress-meta">
          <strong>
            {doneCount} / {total}
          </strong>
          <span>{Math.round((doneCount / total) * 100)}% of story steps</span>
        </div>
        <div className="progress-track" aria-hidden="true">
          <div className="progress-fill" style={{ width: `${(doneCount / total) * 100}%` }} />
        </div>
      </div>

      <section className="filters" aria-label="Walkthrough filters">
        <label className="search">
          <span>Search</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Chapter, boss, item, or remake tip"
            autoComplete="off"
          />
        </label>
        <label className="area-select">
          <span>Jump to chapter</span>
          <select value={chapterId} onChange={(event) => setChapterId(event.target.value)}>
            <option value="all">All chapters</option>
            {WALKTHROUGH.map((chapter) => (
              <option key={chapter.id} value={chapter.id}>
                {chapter.number}. {chapter.title}
              </option>
            ))}
          </select>
        </label>
      </section>

      <main className="list">
        {chapters.length === 0 ? (
          <p className="empty">No walkthrough steps match these filters.</p>
        ) : (
          chapters.map((chapter) => {
            const isCollapsed = Boolean(collapsed[chapter.id]);
            const pct = Math.round((chapter.done / chapter.steps.length) * 100);
            return (
              <section key={chapter.id} className="area" id={chapter.id}>
                <button
                  type="button"
                  className="area-toggle chapter-toggle"
                  onClick={() =>
                    setCollapsed((current) => ({ ...current, [chapter.id]: !current[chapter.id] }))
                  }
                  aria-expanded={!isCollapsed}
                >
                  <span>
                    <span className="chapter-kicker">
                      {chapter.era} · Chapter {chapter.number}
                    </span>
                    <span className="area-name">{chapter.title}</span>
                    <span className="meta">{chapter.summary}</span>
                  </span>
                  <span className="area-count">
                    {chapter.done}/{chapter.steps.length}
                  </span>
                </button>
                <div className="chapter-bar" aria-hidden="true">
                  <div className="progress-fill" style={{ width: `${pct}%` }} />
                </div>
                {!isCollapsed && (
                  <ul className="guide-list">
                    {chapter.shown.map((step) => {
                      const done = Boolean(progress[step.id]);
                      return (
                        <li key={step.id} className={done ? "found" : ""} data-step={step.id}>
                          <label className="check">
                            <input
                              type="checkbox"
                              checked={done}
                              onChange={() => onToggle(step.id)}
                            />
                            <span className="box" aria-hidden="true" />
                          </label>
                          <div className="copy">
                            <p className="item-title">{step.text}</p>
                            {step.note && <p className="meta">{step.note}</p>}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>
            );
          })
        )}
      </main>
    </>
  );
}
