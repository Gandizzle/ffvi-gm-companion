import { useEffect, useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  BookOpen,
  Users,
  Map,
  ScrollText,
  UserRound,
  Shield,
  Files,
  ChevronRight,
  PanelRight,
  Menu,
  Search,
  Check,
  Database,
  CloudCheck,
  X,
  Route,
  BookMarked,
  ArrowUpCircle,
  TriangleAlert,
} from "lucide-react";
import { byId, scenes, roadScenes, sessions, groupTitles } from "./content";
import { Provider, useStore } from "./store";
import {
  Backups,
  Modal,
  RecordPage,
  Records,
  SearchBox,
  Shelf,
} from "./Reader";
import { Session } from "./Session";
import { Tools } from "./Tools";
import { Atlas, Presentation } from "./Atlas";
import "@fontsource-variable/source-sans-3";
import "@fontsource-variable/source-serif-4";
import "@fontsource-variable/source-serif-4/wght-italic.css";
import "@fontsource/cinzel/latin-600.css";
import "./style.css";

function Sidebar({
  session,
  route,
  close,
}: {
  session: string;
  route: string;
  close: () => void;
}) {
  const { data, error } = useStore();
  const onRoad = byId[route.split("/")[0]]?.track === "road";
  const nav = (links: [string, typeof Users][]) =>
    links.map(([id, Icon]) => (
      <a key={id} className={route === id ? "active" : ""} href={"#" + id}>
        <Icon />
        {groupTitles[id]}
      </a>
    ));
  return (
    <aside className="sidebar">
      <div className="brand">
        <a href="#S01">
          <img src={import.meta.env.BASE_URL + "icon.svg"} alt="" />
          <span>
            Final Fantasy VI<small>GM Companion</small>
          </span>
        </a>
        <button aria-label="Close navigation" className="icon" onClick={close}>
          <X />
        </button>
      </div>
      <nav>
        <div className="caps">Campaign</div>
        {nav([
          ["bible", BookOpen],
          ["characters", Users],
          ["atlas", Map],
          ["records", ScrollText],
        ])}
        <div className="caps">Sessions</div>
        {sessions.map((s) => (
          <div key={s.id}>
            <a
              href={"#" + s.id}
              className={"sessionLink " + (session === s.id ? "active" : "")}
            >
              <span>{s.id.slice(1)}</span>
              {s.title}
              {s.status === "Completed" && <Check size={15} />}
            </a>
            {session === s.id && (
              <div className="branches">
                {byId[s.id + "-road"] && (
                  <a
                    href={"#" + s.id + "-road"}
                    className={route === s.id + "-road" ? "current" : ""}
                  >
                    <Route size={14} /> Road encounters
                  </a>
                )}
                {(onRoad ? roadScenes : scenes)
                  .filter((p) => p.session === s.id)
                  .map((p, i) => (
                    <a
                      key={p.id}
                      href={"#" + p.id}
                      className={
                        (route.split("/")[0] === p.id ||
                        (!i && (route === s.id || route === s.id + "/scenes"))
                          ? "current "
                          : "") + (data.checks[p.id] ? "finished" : "")
                      }
                    >
                      <i />
                      {p.title}
                    </a>
                  ))}
                {onRoad && <a href={"#" + s.id + "/scenes"}>All main scenes</a>}
              </div>
            )}
          </div>
        ))}
        <a href="#roadmap" className="roadmap">
          <Route />
          Full roadmap
        </a>
        <div className="caps">Reference</div>
        {nav([
          ["npcs", UserRound],
          ["adversaries", Shield],
          ["handouts", Files],
        ])}
      </nav>
      <div className="bottom">
        <a href="#backups">
          <Database />
          Data &amp; Backups
        </a>
        <small>
          {error ? (
            <>
              <TriangleAlert />
              Storage warning
            </>
          ) : (
            <>
              <CloudCheck />
              Saved locally
            </>
          )}
        </small>
      </div>
    </aside>
  );
}
function Update() {
  const [waiting, set] = useState<ServiceWorker | null>(null);
  useEffect(() => {
    if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
    let timer: number;
    navigator.serviceWorker
      .register(import.meta.env.BASE_URL + "sw.js", { updateViaCache: "none" })
      .then((reg) => {
        function check() {
          if (reg.waiting && navigator.serviceWorker.controller)
            set(reg.waiting);
        }
        check();
        reg.addEventListener("updatefound", () =>
          reg.installing?.addEventListener("statechange", check),
        );
        timer = window.setInterval(() => reg.update().catch(() => {}), 3600000);
      })
      .catch(() => console.warn("Offline storage unavailable"));
    return () => clearInterval(timer);
  }, []);
  return (
    waiting && (
      <button
        className="btn update"
        onClick={() => {
          if (!confirm("Load the new version and reload this tab now?")) return;
          if (waiting.state === "activated") {
            location.reload();
            return;
          }
          navigator.serviceWorker.addEventListener(
            "controllerchange",
            () => location.reload(),
            { once: true },
          );
          waiting.postMessage("activate");
        }}
      >
        <ArrowUpCircle />
        Update available
      </button>
    )
  );
}
const getRoute = () => location.hash.slice(1) || "S01";
function App() {
  const [route, setRoute] = useState(getRoute);
  const [revisit, repeat] = useState(0);
  const [drawer, setDrawer] = useState("");
  const [tools, toggle] = useState(true);
  const [modal, open] = useState("");
  const main = useRef<HTMLElement>(null);
  const narrow = () => matchMedia("(max-width: 1120px)").matches;
  const id = route.split("/")[0];
  const page = Object.hasOwn(byId, id) ? byId[id] : undefined;
  const session =
    page?.session || (page && sessions.includes(page) ? page.id : "");
  const parent = session
    ? "sessions"
    : page?.group && groupTitles[page.group]
      ? page.group
      : page?.group === "locations"
        ? "atlas"
        : "bible";
  useEffect(() => {
    function go() {
      setDrawer("");
      open("");
      setRoute(getRoute());
      if (!byId[getRoute().split("/")[0]]?.session)
        main.current?.scrollTo(0, 0);
    }
    function keyboard(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open("search");
      }
      if (e.key === "Escape") setDrawer("");
    }
    window.addEventListener("hashchange", go);
    window.addEventListener("keydown", keyboard);
    return () => {
      window.removeEventListener("hashchange", go);
      window.removeEventListener("keydown", keyboard);
    };
  }, []);
  if (id === "show") return <Presentation id={route.split("/")[1]} />;
  const title =
    page?.title ||
    (Object.hasOwn(groupTitles, id) ? groupTitles[id] : "Page not found");
  return (
    <Provider open={open}>
      <div
        className={"layout " + (tools ? "" : "hideTools ") + "drawer-" + drawer}
        onClick={(e) => {
          const anchor = (e.target as Element).closest("a");
          if (anchor?.hash === "#" + route) {
            open("");
            setDrawer("");
            if (page?.session) repeat((n) => n + 1);
            else main.current?.scrollTo(0, 0);
          }
        }}
      >
        {drawer && (
          <button
            aria-label="Dismiss sidebar"
            className="scrim"
            onClick={() => setDrawer("")}
          />
        )}
        <Sidebar session={session} route={route} close={() => setDrawer("")} />
        <header>
          <button
            className="icon hamburger"
            aria-label="Open navigation"
            onClick={() => setDrawer("nav")}
          >
            <Menu />
          </button>
          <div className="crumbs">
            {page ? (
              <>
                <a href={"#" + parent}>{groupTitles[parent]}</a>
                <ChevronRight />
                <span>{session ? "Session " + session.slice(1) : title}</span>
              </>
            ) : (
              <span>{title}</span>
            )}
          </div>
          <button
            className="searchBtn"
            aria-label="Search campaign"
            onClick={() => open("search")}
          >
            <Search />
            <span>Search campaign…</span>
            <kbd>{/Mac/.test(navigator.platform) ? "⌘" : "Ctrl"} K</kbd>
          </button>
          <button
            className="toolBtn"
            aria-label="Toggle GM tools"
            onClick={() => (narrow() ? setDrawer("tools") : toggle(!tools))}
          >
            <PanelRight />
            GM Tools
          </button>
        </header>
        <main ref={main}>
          <Warning />
          {session ? (
            <Session
              page={byId[session]}
              key={session}
              route={route}
              revisit={revisit}
            />
          ) : (
            <div className="reading document" key={route}>
              <div className="caps">
                <BookMarked /> {page ? groupTitles[parent] : "GM Companion"}
              </div>
              <h1>{title}</h1>
              {page ? (
                <RecordPage page={page} />
              ) : id === "backups" ? (
                <Backups />
              ) : id === "records" ? (
                <Records />
              ) : id === "atlas" ? (
                <Atlas />
              ) : Object.hasOwn(groupTitles, id) ? (
                <Shelf group={id} />
              ) : (
                <a href="#S01">Return to Session 1</a>
              )}
            </div>
          )}
          <footer>
            Unofficial fan companion · Not affiliated with Square Enix or
            Darrington Press.{" "}
            <a
              href={import.meta.env.BASE_URL + "notices.txt"}
              target="_blank"
              rel="noopener"
            >
              Credits
            </a>
          </footer>
        </main>
        <Tools close={() => setDrawer("")} />
        {modal && (
          <Modal
            key={modal}
            label={modal === "search" ? "Search campaign" : byId[modal].title}
            close={() => open("")}
            styleName={modal === "search" ? "searchDialog" : "reference"}
          >
            {modal === "search" ? (
              <SearchBox />
            ) : (
              <RecordPage page={byId[modal]} panel />
            )}
          </Modal>
        )}
        <Update />
      </div>
    </Provider>
  );
}
function Warning() {
  const { error } = useStore();
  return error ? (
    <div className="warning" role="alert">
      {error} <a href="#backups">Backups</a>
    </div>
  ) : null;
}
createRoot(document.getElementById("root")!).render(<App />);
