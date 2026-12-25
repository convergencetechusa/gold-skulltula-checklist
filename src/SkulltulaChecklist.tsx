import { useMemo, useState } from "react";
import { AREAS, REWARDS, SKULLTULAS, type Era, type Skulltula } from "./data";
import { countFound, type ProgressMap } from "./storage";

type EraFilter = "all" | "child" | "adult";
type TimeFilter = "all" | "day" | "night" | "any";
type StatusFilter = "all" | "remaining" | "found";

function eraLabel(era: Era): string {
  if (era === "Both") return "Child, then Adult";
  return era;
}

function matchesEra(item: Skulltula, era: EraFilter): boolean {
  if (era === "all") return true;
  if (era === "child") return item.era !== "Adult";
  return item.era !== "Child";
}

function matchesTime(item: Skulltula, time: TimeFilter): boolean {
  if (time === "all") return true;
  if (time === "day") return item.time === "Day";
  if (time === "night") return item.time === "Night";
  return item.time === "Any";
}

function matchesSearch(item: Skulltula, query: string): boolean {
  if (!query) return true;
  const haystack = [
    String(item.id),
    item.area,
    item.text,
    eraLabel(item.era),
    item.time,
    item.needs ?? "",
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(query);
}

function PhotoThumb({
  item,
  onOpen,
}: {
  item: Skulltula;
  onOpen: (id: number) => void;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      className="thumb-btn"
      onClick={() => onOpen(item.id)}
      aria-label={`Open photo for Gold Skulltula ${item.id}`}
    >
      {failed ? (
        <span className="thumb-fallback">#{item.id}</span>
      ) : (
        <img
          src={item.photo}
          alt={`Gold Skulltula ${item.id} location in ${item.area}`}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
    </button>
  );
}

export function SkulltulaChecklist({
  progress,
  onToggle,
  onOpenPhoto,
}: {
  progress: ProgressMap;
  onToggle: (id: number) => void;
  onOpenPhoto: (id: number) => void;
}) {
  const [query, setQuery] = useState("");
  const [era, setEra] = useState<EraFilter>("all");
  const [time, setTime] = useState<TimeFilter>("all");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [area, setArea] = useState("All areas");
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const foundCount = countFound(progress);
  const search = query.trim().toLowerCase();

  const visibleItems = useMemo(() => {
    return SKULLTULAS.filter((item) => {
      const found = Boolean(progress[String(item.id)]);
      if (area !== "All areas" && item.area !== area) return false;
      if (!matchesEra(item, era)) return false;
      if (!matchesTime(item, time)) return false;
      if (status === "found" && !found) return false;
      if (status === "remaining" && found) return false;
      return matchesSearch(item, search);
    });
  }, [area, era, time, status, search, progress]);

  const grouped = useMemo(() => {
    return AREAS.map((name) => {
      const all = SKULLTULAS.filter((item) => item.area === name);
      const shown = visibleItems.filter((item) => item.area === name);
      const found = all.filter((item) => progress[String(item.id)]).length;
      return { name, all, shown, found };
    }).filter((group) => group.shown.length > 0);
  }, [visibleItems, progress]);

  function toggleArea(name: string) {
    setCollapsed((current) => ({ ...current, [name]: !current[name] }));
  }

  return (
    <>
      <div className="progress-card">
        <div className="progress-meta">
          <strong>{foundCount} / 100</strong>
          <span>{Math.round((foundCount / 100) * 100)}% complete</span>
        </div>
        <div className="progress-track" aria-hidden="true">
          <div className="progress-fill" style={{ width: `${foundCount}%` }} />
        </div>
      </div>

      <section className="rewards" aria-label="House of Skulltula rewards">
        <h2>House of Skulltula</h2>
        <ol>
          {REWARDS.map((reward) => {
            const unlocked = foundCount >= reward.tokens;
            return (
              <li key={reward.tokens} className={unlocked ? "unlocked" : ""}>
                <span className="reward-count">{reward.tokens}</span>
                <span className="reward-name">{reward.reward}</span>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="filters" aria-label="Checklist filters">
        <label className="search">
          <span>Search</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Area, item, song, or number"
            autoComplete="off"
          />
        </label>

        <fieldset>
          <legend>Era</legend>
          <div className="seg">
            {(
              [
                ["all", "All"],
                ["child", "Child"],
                ["adult", "Adult"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={era === value ? "active" : ""}
                onClick={() => setEra(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>Time</legend>
          <div className="seg">
            {(
              [
                ["all", "All"],
                ["day", "Day"],
                ["night", "Night"],
                ["any", "Any"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={time === value ? "active" : ""}
                onClick={() => setTime(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>Status</legend>
          <div className="seg">
            {(
              [
                ["all", "All"],
                ["remaining", "Remaining"],
                ["found", "Found"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={status === value ? "active" : ""}
                onClick={() => setStatus(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="area-select">
          <span>Area</span>
          <select value={area} onChange={(event) => setArea(event.target.value)}>
            <option>All areas</option>
            {AREAS.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>

        <p className="shown-count">
          Showing {visibleItems.length} of 100. Child and Adult views also include spots Either age can get.
        </p>
      </section>

      <main className="list">
        {grouped.length === 0 ? (
          <p className="empty">No Gold Skulltulas match these filters.</p>
        ) : (
          grouped.map((group) => {
            const isCollapsed = Boolean(collapsed[group.name]);
            return (
              <section key={group.name} className="area">
                <button
                  type="button"
                  className="area-toggle"
                  onClick={() => toggleArea(group.name)}
                  aria-expanded={!isCollapsed}
                >
                  <span className="area-name">{group.name}</span>
                  <span className="area-count">
                    {group.found}/{group.all.length}
                  </span>
                </button>
                {!isCollapsed && (
                  <ul>
                    {group.shown.map((item) => {
                      const found = Boolean(progress[String(item.id)]);
                      return (
                        <li key={item.id} className={found ? "found" : ""} data-id={item.id}>
                          <label className="check">
                            <input
                              type="checkbox"
                              checked={found}
                              onChange={() => onToggle(item.id)}
                            />
                            <span className="box" aria-hidden="true" />
                          </label>
                          <div className="copy">
                            <p className="item-title">
                              <span className="num">#{item.id}</span>
                              {item.text}
                            </p>
                            <p className="meta">
                              {[eraLabel(item.era), item.time, item.needs ?? ""]
                                .filter(Boolean)
                                .join(" · ")}
                            </p>
                          </div>
                          <PhotoThumb item={item} onOpen={onOpenPhoto} />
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

      <footer className="footnote">
        Switch 2 remake locations, including the three relocated tokens in Hyrule Field and Lon Lon Ranch.
        Photos from Nintendo Life.
      </footer>
    </>
  );
}
