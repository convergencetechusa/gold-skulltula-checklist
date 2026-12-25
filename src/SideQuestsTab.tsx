import { useMemo, useState } from "react";
import { SIDE_QUESTS, SIDE_QUEST_ITEM_IDS } from "./sidequests";
import type { ProgressMap } from "./storage";

export function SideQuestsTab({
  progress,
  onToggle,
}: {
  progress: ProgressMap;
  onToggle: (id: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [sectionId, setSectionId] = useState("all");
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const search = query.trim().toLowerCase();
  const doneCount = SIDE_QUEST_ITEM_IDS.filter((id) => progress[id]).length;
  const total = SIDE_QUEST_ITEM_IDS.length;

  const sections = useMemo(() => {
    return SIDE_QUESTS.map((section) => {
      const shown = section.items.filter((item) => {
        if (!search) return true;
        return [section.title, section.intro, item.text, item.note ?? ""]
          .join(" ")
          .toLowerCase()
          .includes(search);
      });
      const done = section.items.filter((item) => progress[item.id]).length;
      return { ...section, shown, done };
    }).filter((section) => {
      if (sectionId !== "all" && section.id !== sectionId) return false;
      return section.shown.length > 0;
    });
  }, [sectionId, search, progress]);

  return (
    <>
      <div className="progress-card">
        <div className="progress-meta">
          <strong>
            {doneCount} / {total}
          </strong>
          <span>{Math.round((doneCount / total) * 100)}% of side goals</span>
        </div>
        <div className="progress-track" aria-hidden="true">
          <div className="progress-fill" style={{ width: `${(doneCount / total) * 100}%` }} />
        </div>
      </div>

      <section className="filters" aria-label="Side quest filters">
        <label className="search">
          <span>Search</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Bottle, song, upgrade, or trade item"
            autoComplete="off"
          />
        </label>
        <label className="area-select">
          <span>Guide</span>
          <select value={sectionId} onChange={(event) => setSectionId(event.target.value)}>
            <option value="all">All guides</option>
            {SIDE_QUESTS.map((section) => (
              <option key={section.id} value={section.id}>
                {section.title}
              </option>
            ))}
          </select>
        </label>
      </section>

      <main className="list">
        {sections.length === 0 ? (
          <p className="empty">No side-quest entries match these filters.</p>
        ) : (
          sections.map((section) => {
            const isCollapsed = Boolean(collapsed[section.id]);
            return (
              <section key={section.id} className="area">
                <button
                  type="button"
                  className="area-toggle chapter-toggle"
                  onClick={() =>
                    setCollapsed((current) => ({ ...current, [section.id]: !current[section.id] }))
                  }
                  aria-expanded={!isCollapsed}
                >
                  <span>
                    <span className="area-name">{section.title}</span>
                    <span className="meta">{section.intro}</span>
                  </span>
                  <span className="area-count">
                    {section.done}/{section.items.length}
                  </span>
                </button>
                {!isCollapsed && (
                  <ul className="guide-list">
                    {section.shown.map((item) => {
                      const done = Boolean(progress[item.id]);
                      return (
                        <li key={item.id} className={done ? "found" : ""} data-guide={item.id}>
                          <label className="check">
                            <input
                              type="checkbox"
                              checked={done}
                              onChange={() => onToggle(item.id)}
                            />
                            <span className="box" aria-hidden="true" />
                          </label>
                          <div className="copy">
                            <p className="item-title">{item.text}</p>
                            {item.note && <p className="meta">{item.note}</p>}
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
