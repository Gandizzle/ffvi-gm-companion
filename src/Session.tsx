import { useState, useLayoutEffect } from "react";
import {
  Clock3,
  MapPin,
  Layers,
  Users,
  BookOpen,
  Map as MapIcon,
  NotebookPen,
  LayoutList,
  ChevronDown,
  ChevronsDownUp,
  ChevronsUpDown,
  Circle,
  CircleCheck,
  MessagesSquare,
  Compass,
  Swords,
  ChevronRight,
  ChevronLeft,
  Link as LinkIcon,
  Route,
} from "lucide-react";
import { type Page, byId, sessions, scenes, roadScenes } from "./content";
import { sceneAnchor } from "./adventureMarkdown";
import { useStore } from "./store";
import { Body, Notes, Checks } from "./Reader";
import { Atlas } from "./Atlas";

const tabs = [
  ["overview", "Overview", LayoutList],
  ["scenes", "Scenes", BookOpen],
  ["road", "Road", Route],
  ["map", "Map", MapIcon],
  ["notes", "Notes", NotebookPen],
] as const;
export function Session({
  page,
  route,
  revisit,
}: {
  page: Page;
  route: string;
  revisit: number;
}) {
  const [id, section] = route.split("/");
  const guide = byId[page.id + "-road"];
  const onRoad = byId[id]?.track === "road";
  const list = (onRoad ? roadScenes : scenes).filter(
    (p) => p.session === page.id,
  );
  const current = byId[id]?.session ? id : "";
  const tab = onRoad
    ? "road"
    : current
      ? "scenes"
      : section || (list.length ? "scenes" : "overview");
  const [expanded, set] = useState<string[]>(() =>
    current ? [current] : list.slice(0, 1).map((p) => p.id),
  );
  const [quickOnly, setQuickOnly] = useState(false);
  const { data, save } = useStore();
  const complete = list.filter((p) => data.checks[p.id]).length;
  const index = sessions.indexOf(page);
  // Commit the expanded scene before looking up its heading on the next frame.
  useLayoutEffect(() => {
    if (current && current === guide?.id && !section) {
      const link = document.getElementById("road-tab");
      link?.focus({ preventScroll: true });
      link?.scrollIntoView({ block: "start" });
      return;
    }
    if (current) {
      set((prev) => (prev.includes(current) ? prev : [...prev, current]));
      const frame = requestAnimationFrame(() => {
        const target =
          document.getElementById(sceneAnchor(current, section)) ??
          document.getElementById(sceneAnchor(current));
        target?.focus({ preventScroll: true });
        target?.scrollIntoView({ block: "start" });
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [current, section, revisit, guide]);
  return (
    <>
      <div className="hero">
        <div className="heroInner">
          <div className="caps">
            <span className="ornament" />
            Session {page.id.slice(1)}
            <span className="status">{page.status}</span>
          </div>
          <h1>{page.title}</h1>
          <div className="meta">
            <span>
              <MapPin />
              {page.location}
            </span>
            <span>
              <Layers />
              Level {page.level}
            </span>
            {page.duration && (
              <span>
                <Clock3 />
                {page.duration}
              </span>
            )}
            {page.party && (
              <span title={page.party.join(" · ")}>
                <Users />
                {page.party.length} PCs
              </span>
            )}
          </div>
        </div>
      </div>
      <nav className={"tabs" + (guide ? " withRoad" : "")}>
        {tabs
          .filter(([id]) => id !== "road" || guide)
          .filter(([id]) => list.length || !["scenes", "map"].includes(id))
          .map(([id, label, Icon]) => (
            <a
              key={id}
              id={id === "road" ? "road-tab" : undefined}
              aria-current={tab === id ? "page" : undefined}
              className={tab === id ? "selected" : ""}
              href={id === "road" ? "#" + guide.id : "#" + page.id + "/" + id}
            >
              <Icon />
              {id === "road" ? guide.title : label}
            </a>
          ))}
      </nav>
      <div className="reading">
        {tab === "overview" && (
          <>
            <Checks page={page} />
            <Body page={page} />
          </>
        )}
        {tab === "notes" && <Notes session={page} />}
        {tab === "map" && <Atlas />}
        {(tab === "scenes" || (onRoad && guide)) && (
          <>
            <div className="sceneBar row">
              <div className="sceneProgress">
                <span className="caps">{onRoad ? "Road" : "Scenes"}</span>
                <small>
                  {complete} / {list.length}
                </small>
              </div>
              <button
                className="quickFilter"
                aria-pressed={quickOnly}
                onClick={() => setQuickOnly(!quickOnly)}
              >
                <span aria-hidden="true" />
                Quick Notes only
              </button>
              <div className="actions">
                <button
                  aria-label="Expand all"
                  title="Expand all"
                  onClick={() =>
                    set((prev) => [
                      ...new Set([...prev, ...list.map((p) => p.id)]),
                    ])
                  }
                >
                  <ChevronsUpDown />
                  <span>Expand all</span>
                </button>
                <button
                  aria-label="Collapse all"
                  title="Collapse all"
                  onClick={() =>
                    set((prev) =>
                      prev.filter((id) => !list.some((p) => p.id === id)),
                    )
                  }
                >
                  <ChevronsDownUp />
                  <span>Collapse all</span>
                </button>
              </div>
            </div>
            {onRoad && (
              <section
                className="roadGuide"
                id={sceneAnchor(guide.id)}
                tabIndex={-1}
              >
                <div className="caps">
                  {guide.status} · {guide.location}
                </div>
                <Body page={guide} quickOnly={quickOnly} />
              </section>
            )}
            {list.map((p) => {
              const active = expanded.includes(p.id);
              const done = data.checks[p.id];
              const Type = p.kind?.includes("Combat")
                ? Swords
                : p.kind === "Social"
                  ? MessagesSquare
                  : Compass;
              return (
                <article
                  key={p.id}
                  id={sceneAnchor(p.id)}
                  tabIndex={-1}
                  className={
                    "scene " + (active ? "opened " : "") + (done ? "done" : "")
                  }
                >
                  <div className="sceneHead">
                    <button
                      className="sceneToggle"
                      aria-expanded={active}
                      onClick={() =>
                        set(
                          active
                            ? expanded.filter((i) => i !== p.id)
                            : [...expanded, p.id],
                        )
                      }
                    >
                      <span className="diamond">
                        <span>{p.id.split("-")[1]}</span>
                      </span>
                      <span className="sceneTitle">
                        <strong>{p.title}</strong>
                        <span className="sub">
                          <span className="kind">
                            <Type />
                            {p.kind}
                          </span>
                          <span>
                            <Clock3 />
                            {p.duration}
                          </span>
                        </span>
                      </span>
                      <ChevronDown className={active ? "flip" : ""} />
                    </button>
                    <button
                      className="icon mark"
                      aria-label={(done ? "Reopen " : "Complete ") + p.title}
                      title={done ? "Mark incomplete" : "Mark complete"}
                      onClick={() =>
                        save({ checks: { ...data.checks, [p.id]: !done } })
                      }
                    >
                      {done ? <CircleCheck /> : <Circle />}
                    </button>
                  </div>
                  {p.bluf && (
                    <div className="sceneBluf">
                      <strong>BLUF</strong> {p.bluf}
                    </div>
                  )}
                  {active && (
                    <div className="sceneBody">
                      <Body page={p} quickOnly={quickOnly} />
                      <div className="row sceneFoot">
                        <a href={"#" + p.id}>
                          <LinkIcon size={15} />
                          {p.id}
                        </a>
                        <button
                          className="btn"
                          onClick={() =>
                            save({ checks: { ...data.checks, [p.id]: !done } })
                          }
                        >
                          <CircleCheck />
                          {done ? "Reopen scene" : "Mark complete"}
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </>
        )}
        <nav className="pager row">
          {index > 0 ? (
            <a href={"#" + sessions[index - 1].id}>
              <ChevronLeft /> {sessions[index - 1].title}
            </a>
          ) : (
            <span />
          )}
          {index < sessions.length - 1 && (
            <a href={"#" + sessions[index + 1].id}>
              {sessions[index + 1].title}
              <ChevronRight />
            </a>
          )}
        </nav>
      </div>
    </>
  );
}
