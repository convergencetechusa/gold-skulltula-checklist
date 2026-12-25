import { useEffect, useRef, useState } from "react";
import { SKULLTULAS } from "./data";
import { SideQuestsTab } from "./SideQuestsTab";
import { SkulltulaChecklist } from "./SkulltulaChecklist";
import {
  exportUnifiedBackup,
  importAnyBackup,
  loadFlagProgress,
  loadProgress,
  saveFlagProgress,
  saveProgress,
  SIDEQUEST_KEY,
  STORAGE_KEY,
  WALKTHROUGH_KEY,
  type ProgressMap,
} from "./storage";
import { WalkthroughTab } from "./WalkthroughTab";

type TabId = "walkthrough" | "skulltulas" | "sidequests";

const TABS: { id: TabId; label: string }[] = [
  { id: "walkthrough", label: "Walkthrough" },
  { id: "skulltulas", label: "Gold Skulltulas" },
  { id: "sidequests", label: "Side Quests & Gear" },
];

function toggleFlag(progress: ProgressMap, id: string): ProgressMap {
  const next = { ...progress };
  if (next[id]) delete next[id];
  else next[id] = true;
  return next;
}

export default function App() {
  const [tab, setTab] = useState<TabId>("walkthrough");
  const [progress, setProgress] = useState<ProgressMap>(() => loadProgress());
  const [walkthrough, setWalkthrough] = useState<ProgressMap>(() => loadFlagProgress(WALKTHROUGH_KEY));
  const [sidequests, setSidequests] = useState<ProgressMap>(() => loadFlagProgress(SIDEQUEST_KEY));
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [resetArmed, setResetArmed] = useState(false);
  const [importError, setImportError] = useState("");
  const [lightboxId, setLightboxId] = useState<number | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    saveFlagProgress(WALKTHROUGH_KEY, walkthrough);
  }, [walkthrough]);

  useEffect(() => {
    saveFlagProgress(SIDEQUEST_KEY, sidequests);
  }, [sidequests]);

  useEffect(() => {
    const locked = settingsOpen || lightboxId !== null;
    document.body.classList.toggle("locked", locked);
    return () => document.body.classList.remove("locked");
  }, [settingsOpen, lightboxId]);

  const lightboxIndex = lightboxId === null ? -1 : SKULLTULAS.findIndex((item) => item.id === lightboxId);
  const lightboxItem = lightboxIndex >= 0 ? SKULLTULAS[lightboxIndex] : null;

  function toggleSkulltula(id: number) {
    setProgress((current) => toggleFlag(current, String(id)));
  }

  function stepLightbox(delta: number) {
    setLightboxId((current) => {
      if (current === null) return current;
      const index = SKULLTULAS.findIndex((item) => item.id === current);
      if (index < 0) return current;
      const next = (index + delta + SKULLTULAS.length) % SKULLTULAS.length;
      return SKULLTULAS[next].id;
    });
  }

  function downloadBackup() {
    const payload = exportUnifiedBackup(progress, walkthrough, sidequests);
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "oot-s2-companion-progress.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  async function importBackup(file: File) {
    setImportError("");
    try {
      const parsed = JSON.parse(await file.text()) as unknown;
      const imported = importAnyBackup(parsed);
      if (imported.skulltulas) setProgress(imported.skulltulas);
      if (imported.walkthrough) setWalkthrough(imported.walkthrough);
      if (imported.sidequests) setSidequests(imported.sidequests);
      setResetArmed(false);
    } catch {
      setImportError("That file is not valid JSON progress data.");
    }
  }

  function resetProgress() {
    if (!resetArmed) {
      setResetArmed(true);
      return;
    }
    setProgress({});
    setWalkthrough({});
    setSidequests({});
    setResetArmed(false);
  }

  useEffect(() => {
    if (lightboxId === null && !settingsOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setLightboxId(null);
        setSettingsOpen(false);
        setResetArmed(false);
      }
      if (lightboxId !== null && event.key === "ArrowRight") stepLightbox(1);
      if (lightboxId !== null && event.key === "ArrowLeft") stepLightbox(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxId, settingsOpen]);

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-top">
          <div>
            <p className="eyebrow">Ocarina of Time · Switch 2 Remake</p>
            <h1>Hyrule Companion</h1>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={() => {
              setSettingsOpen(true);
              setResetArmed(false);
              setImportError("");
            }}
          >
            Backup
          </button>
        </div>
        <p className="hero-copy">
          Main story walkthrough, all 100 Gold Skulltulas, and side-quest gear for the Switch 2 remake.
        </p>
      </header>

      {tab === "walkthrough" && (
        <WalkthroughTab
          progress={walkthrough}
          onToggle={(id) => setWalkthrough((current) => toggleFlag(current, id))}
        />
      )}
      {tab === "skulltulas" && (
        <SkulltulaChecklist
          progress={progress}
          onToggle={toggleSkulltula}
          onOpenPhoto={setLightboxId}
        />
      )}
      {tab === "sidequests" && (
        <SideQuestsTab
          progress={sidequests}
          onToggle={(id) => setSidequests((current) => toggleFlag(current, id))}
        />
      )}

      <nav className="tabbar" aria-label="Companion sections">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={tab === item.id ? "active" : ""}
            onClick={() => setTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {settingsOpen && (
        <div className="modal-backdrop" onClick={() => setSettingsOpen(false)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="settings-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-head">
              <h2 id="settings-title">Backup & Settings</h2>
              <button type="button" className="icon-btn" onClick={() => setSettingsOpen(false)}>
                Close
              </button>
            </div>
            <p>
              Progress is stored on this device under <code>{STORAGE_KEY}</code>,{" "}
              <code>{WALKTHROUGH_KEY}</code>, and <code>{SIDEQUEST_KEY}</code>. Export a JSON backup
              before switching browsers or clearing site data. Older Skulltula-only backups still import.
            </p>
            <div className="modal-actions">
              <button type="button" className="primary" onClick={downloadBackup}>
                Export JSON
              </button>
              <button type="button" onClick={() => fileRef.current?.click()}>
                Import JSON
              </button>
              <button type="button" className={resetArmed ? "danger armed" : "danger"} onClick={resetProgress}>
                {resetArmed ? "Confirm reset" : "Reset progress"}
              </button>
            </div>
            {resetArmed && (
              <p className="warn">
                Tap Confirm reset to clear walkthrough, Gold Skulltula, and side-quest checkboxes. This
                cannot be undone.
              </p>
            )}
            {importError && <p className="warn">{importError}</p>}
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              hidden
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) void importBackup(file);
                event.target.value = "";
              }}
            />
          </div>
        </div>
      )}

      {lightboxItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Gold Skulltula ${lightboxItem.id} photo`}
          onClick={() => setLightboxId(null)}
        >
          <button type="button" className="lightbox-close" onClick={() => setLightboxId(null)}>
            Close
          </button>
          <button
            type="button"
            className="lightbox-nav prev"
            onClick={(event) => {
              event.stopPropagation();
              stepLightbox(-1);
            }}
            aria-label="Previous photo"
          >
            ‹
          </button>
          <figure onClick={(event) => event.stopPropagation()}>
            <img
              src={lightboxItem.photo}
              alt={`Gold Skulltula ${lightboxItem.id} location in ${lightboxItem.area}`}
            />
            <figcaption>
              <strong>
                #{lightboxItem.id} · {lightboxItem.area}
              </strong>
              <span>{lightboxItem.text}</span>
            </figcaption>
          </figure>
          <button
            type="button"
            className="lightbox-nav next"
            onClick={(event) => {
              event.stopPropagation();
              stepLightbox(1);
            }}
            aria-label="Next photo"
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
}
