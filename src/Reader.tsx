import { useState, useRef, useEffect, type ReactNode } from "react";
import Markdown from "react-markdown";
import gfm from "remark-gfm";
import {
  X,
  Maximize2,
  BookOpen,
  Compass,
  MapPin,
  MessageCircle,
  Hourglass,
  ChevronRight,
  ExternalLink,
  Download,
  Upload,
  FileText,
  Search,
  Monitor,
  CheckCheck,
} from "lucide-react";
import {
  byId,
  type Page,
  pages,
  search,
  sessions,
  library,
  groupTitles,
} from "./content";
import { adventureMarkdown, type NoteKind } from "./adventureMarkdown";
import { fields, fieldId, download, markdown, decode, key } from "./state";
import { useStore } from "./store";

export function Modal({
  label,
  children,
  close,
  styleName = "",
}: {
  label: string;
  children: ReactNode;
  close: () => void;
  styleName?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      aria-label={label}
      className={styleName}
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <section>
        <div className="dialogHead row">
          <h2>{label}</h2>
          <button className="icon" aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </section>
    </dialog>
  );
}
const quickNotes = {
  GM: { label: "GM cue", Icon: Compass },
  PLACE: { label: "Location", Icon: MapPin },
  NPC: { label: "Character", Icon: MessageCircle },
  PRESSURE: { label: "Pressure", Icon: Hourglass },
};

function Quote({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  const [focus, set] = useState(false);
  if (className) {
    const { label, Icon } = quickNotes[className as NoteKind] ?? quickNotes.GM;
    return (
      <aside
        className={"quickNote " + className}
        role="note"
        aria-label={"GM only · " + label}
      >
        <div className="row">
          <span className="caps">
            <Icon size={16} />
            {label}
          </span>
          <small>GM only</small>
        </div>
        {children}
      </aside>
    );
  }
  return (
    <blockquote>
      <div className="row">
        <span className="caps">
          <BookOpen size={17} />
          Read aloud
        </span>
        <button
          className="icon"
          aria-label="Focus narration"
          onClick={() => set(true)}
        >
          <Maximize2 size={16} />
        </button>
      </div>
      {children}
      {focus && (
        <Modal styleName="focus" label="Read aloud" close={() => set(false)}>
          {children}
        </Modal>
      )}
    </blockquote>
  );
}
export function Body({
  page,
  quickOnly = false,
}: {
  page: Page;
  quickOnly?: boolean;
}) {
  const { open } = useStore();
  return (
    <div className={quickOnly ? "prose quickOnly" : "prose"}>
      <Markdown
        remarkPlugins={[gfm, [adventureMarkdown, page.id]]}
        components={{
          blockquote: Quote,
          a: ({ href, children }) => {
            const id = href?.startsWith("#") ? href.slice(1) : "";
            if (byId[id] && !byId[id].session && !sessions.includes(byId[id]))
              return (
                <button className="textLink" onClick={() => open(id)}>
                  {children}
                </button>
              );
            return (
              <a
                href={href}
                {...(!id ? { target: "_blank", rel: "noopener" } : {})}
              >
                {children}
              </a>
            );
          },
        }}
      >
        {page.body}
      </Markdown>
    </div>
  );
}
export function Checks({ page }: { page: Page }) {
  const { data, save } = useStore();
  if (!page.checks) return null;
  const rows = Object.entries(page.checks);
  return (
    <div className="card checklist">
      <h2 className="row">
        <span>
          {page.id === "foreshadowing"
            ? "Clues delivered"
            : "Preparation checklist"}
        </span>
        <small>
          {rows.filter(([id]) => data.checks[page.id + "." + id]).length} /{" "}
          {rows.length}
        </small>
      </h2>
      {rows.map(([id, label]) => {
        const k = page.id + "." + id;
        return (
          <label key={k} className={data.checks[k] ? "checked" : ""}>
            <input
              type="checkbox"
              checked={!!data.checks[k]}
              onChange={(e) =>
                save({ checks: { ...data.checks, [k]: e.target.checked } })
              }
            />
            {label}
          </label>
        );
      })}
    </div>
  );
}
export function RecordPage({
  page,
  panel = false,
}: {
  page: Page;
  panel?: boolean;
}) {
  const stats = page.stats;
  return (
    <>
      <div className="actions">
        <span className="badge">{page.status}</span>
        {panel && (
          <a href={"#" + page.id}>
            Full page <ExternalLink size={14} />
          </a>
        )}
        {page.group === "handouts" && (
          <a
            className="btn"
            href={"#show/" + page.id}
            target="_blank"
            rel="noopener"
          >
            <Monitor /> Present
          </a>
        )}
      </div>
      {stats && (
        <div className="statline card">
          <b>{stats.role}</b>
          <p>
            Difficulty {stats.difficulty} · Thresholds {stats.thresholds} · HP{" "}
            {stats.hp} · Stress {stats.stress}
          </p>
          <span>
            Attack {stats.attack >= 0 ? "+" : ""}
            {stats.attack} · {stats.weapon}
          </span>
        </div>
      )}
      <Body page={page} />
      <Checks page={page} />
    </>
  );
}
export function Shelf({ group }: { group: string }) {
  const list =
    group === "bible"
      ? library.map((id) => byId[id])
      : group === "sessions"
        ? sessions
        : pages.filter((p) => p.group === group);
  return (
    <div className="shelf">
      {list.map((p) => (
        <a className="card row" href={"#" + p.id} key={p.id}>
          <div>
            <h3>{p.title}</h3>
            <small>{p.status}</small>
          </div>
          <ChevronRight />
        </a>
      ))}
    </div>
  );
}
export function SearchBox() {
  const [query, set] = useState("");
  const matches = search(query);
  return (
    <>
      <label className="searchInput">
        <Search />
        <input
          autoFocus
          value={query}
          onChange={(e) => set(e.target.value)}
          placeholder="Search campaign…"
          onKeyDown={(e) => {
            if (e.key === "Enter" && matches.length)
              location.hash = matches[0].id;
          }}
        />
      </label>
      {matches.length === 0 && <p>No matching records.</p>}
      {matches.map((p) => (
        <a key={p.id} className="result row" href={"#" + p.id}>
          <span>{p.title}</span>
          <small>{p.session || groupTitles[p.group] || "Campaign Bible"}</small>
        </a>
      ))}
    </>
  );
}
export function Notes({ session }: { session: Page }) {
  const { data, save } = useStore();
  const [expanded, setExpanded] = useState(false);
  return (
    <>
      <div className="row">
        <h2>Session records</h2>
        <button
          className="btn"
          onClick={() =>
            download(session.id + "-notes.md", markdown(data, session.id))
          }
        >
          <Download /> Markdown
        </button>
      </div>
      <p className="muted">
        Saved in this browser. Export a backup before changing devices.
      </p>
      {session.questions && (
        <details className="card">
          <summary>Continuity questions</summary>
          <ul>
            {session.questions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </details>
      )}
      {fields.map((name, i) => {
        const k = session.id + "." + fieldId(name);
        return (
          (i === 0 || expanded || data.notes[k]) && (
            <label key={k} className="note">
              {name}
              <textarea
                rows={i ? 3 : 7}
                placeholder={
                  i
                    ? "Record " + name.toLowerCase() + "…"
                    : "What happened at the table?"
                }
                value={data.notes[k] || ""}
                onChange={(e) =>
                  save({ notes: { ...data.notes, [k]: e.target.value } })
                }
              />
            </label>
          )
        );
      })}
      <button className="btn" onClick={() => setExpanded(!expanded)}>
        <CheckCheck />
        {expanded ? "Hide empty fields" : "All continuity fields"}
      </button>
    </>
  );
}
export function Records() {
  const [id, set] = useState("S01");
  return (
    <>
      <select
        aria-label="Session"
        value={id}
        onChange={(e) => set(e.target.value)}
      >
        {sessions.map((s) => (
          <option key={s.id} value={s.id}>
            {s.id} · {s.title}
          </option>
        ))}
      </select>
      <Notes session={byId[id]} key={id} />
      <hr />
      <a href="#history">
        Campaign history <ChevronRight size={15} />
      </a>
    </>
  );
}
export function Backups() {
  const { data, save, error } = useStore();
  const [message, say] = useState("");
  async function restore(file: File) {
    try {
      const next = decode(await file.text());
      if (
        !confirm(
          "Replace all local gameplay and notes with this backup? This cannot be undone.",
        )
      )
        return;
      save(next, true);
      say("Backup loaded. Check the storage status before closing this page.");
    } catch {
      say("Invalid or unsupported backup. Nothing was changed.");
    }
  }
  return (
    <div className="prose">
      <p>
        Notes, checklists, completed scenes, Fear, clocks and combatants live in
        this browser only. Export after play and before clearing site data. Keep
        private backups outside Git.
      </p>
      <h2>Gameplay backup</h2>
      <p>
        To switch devices, transfer the JSON privately and import it on the
        other device. Import replaces all gameplay after confirmation. Personal
        images are separate and stay on the original device.
      </p>
      <div className="actions">
        <button
          className="btn primary"
          onClick={() =>
            download(
              "ffvi-backup-" + new Date().toISOString().slice(0, 10) + ".json",
              JSON.stringify(data, null, 2),
            )
          }
        >
          <Download /> Export JSON
        </button>
        <label className="btn file">
          <Upload /> Import JSON
          <input
            aria-label="Import JSON"
            type="file"
            accept=".json"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void restore(file);
              e.target.value = "";
            }}
          />
        </label>
      </div>
      <p role="status">{message}</p>
      {error && (
        <button
          className="btn"
          onClick={() =>
            download("original-backup.json", localStorage.getItem(key) ?? "")
          }
        >
          Download previous raw save
        </button>
      )}
      <h2>Campaign history</h2>
      <p>
        Export played history and all local session records as Markdown. Review
        the file before sharing or approving changes to the campaign.
      </p>
      <button
        className="btn"
        onClick={() => download("campaign-history.md", markdown(data))}
      >
        <FileText /> Export history
      </button>
      <p>
        For a single session, use <a href="#records">Session Records</a>.
      </p>
    </div>
  );
}
