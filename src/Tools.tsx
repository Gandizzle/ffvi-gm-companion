import { useState } from "react";
import {
  Eye,
  Minus,
  Plus,
  RotateCcw,
  Timer,
  Swords,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Heart,
  Zap,
  Settings2,
  Trash2,
  Shield,
  ShieldHalf,
  Bot,
  Info,
  X,
  Check,
} from "lucide-react";
import { byId, pages } from "./content";
import { combatant, type Tracker, type State } from "./state";
import { useStore } from "./store";
import { Modal } from "./Reader";

function Step({
  plus = false,
  disabled,
  click,
  name,
}: {
  plus?: boolean;
  disabled: boolean;
  click: () => void;
  name: string;
}) {
  return (
    <button
      className="step"
      disabled={disabled}
      aria-label={(plus ? "Increase " : "Decrease ") + name}
      onClick={click}
    >
      {plus ? <Plus /> : <Minus />}
    </button>
  );
}
function Fear() {
  const {
    data: { fear },
    save,
    open,
  } = useStore();
  return (
    <section className="fear">
      <div className="row">
        <h2>
          <Eye /> GM Fear
        </h2>
        <button
          className="icon"
          onClick={() => open("rules")}
          aria-label="Daggerheart rules"
        >
          <Info size={16} />
        </button>
      </div>
      <div className="fearControl row">
        <Step
          name="Fear"
          disabled={!fear}
          click={() => save({ fear: fear - 1 })}
        />
        <div className="fearCount">
          <strong>{fear}</strong> / 12
        </div>
        <Step
          plus
          name="Fear"
          disabled={fear === 12}
          click={() => save({ fear: fear + 1 })}
        />
      </div>
      <div className="gems" aria-label={fear + " Fear"}>
        {Array.from({ length: 12 }, (_, i) => (
          <button
            key={i}
            className={i < fear ? "lit" : ""}
            onClick={() => save({ fear: i + 1 === fear ? i : i + 1 })}
            aria-label={"Fear diamond " + (i + 1)}
          >
            <i />
          </button>
        ))}
      </div>
    </section>
  );
}
function Editor({ tracker, close }: { tracker?: Tracker; close: () => void }) {
  const { data, save } = useStore();
  const [countdown, toggle] = useState(tracker?.type === "countdown");
  const [total, setTotal] = useState(tracker ? tracker.stages.length - 1 : 4);
  return (
    <Modal label={tracker ? "Edit tracker" : "New tracker"} close={close}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const form = new FormData(e.currentTarget);
          const name = String(form.get("name")).trim();
          if (!name) return;
          const item: Tracker = {
            id: tracker?.id ?? crypto.randomUUID(),
            name,
            type: countdown ? "countdown" : "clock",
            consequence: String(form.get("consequence")),
            value:
              tracker && tracker.type === (countdown ? "countdown" : "clock")
                ? Math.min(tracker.value, total)
                : countdown
                  ? total
                  : 0,
            stages: Array.from({ length: total + 1 }, (_, i) =>
              String(form.get("stage" + i) ?? ""),
            ),
          };
          save({
            trackers: tracker
              ? data.trackers.map((t) => (t.id === tracker.id ? item : t))
              : [...data.trackers, item],
          });
          close();
        }}
      >
        <label>
          Name
          <input
            name="name"
            required
            pattern=".*\S.*"
            defaultValue={tracker?.name}
          />
        </label>
        <label>
          Type
          <select
            value={countdown ? "countdown" : "clock"}
            onChange={(e) => toggle(e.target.value === "countdown")}
          >
            <option value="clock">Narrative clock · count up</option>
            <option value="countdown">
              Daggerheart countdown · count down
            </option>
          </select>
        </label>
        <label>
          Total stages
          <input
            required
            type="number"
            min="1"
            max="100"
            value={total || ""}
            onChange={(e) =>
              setTotal(Math.max(0, Math.min(100, Number(e.target.value))))
            }
          />
        </label>
        {Array.from({ length: total + 1 }, (_, i) => (
          <label key={i}>
            Stage {i}
            <input name={"stage" + i} defaultValue={tracker?.stages[i]} />
          </label>
        ))}
        <label>
          Consequence
          <textarea name="consequence" defaultValue={tracker?.consequence} />
        </label>
        <div className="actions">
          <button className="btn primary">
            <Check /> Save tracker
          </button>
          {tracker && tracker.id !== "departure" && (
            <button
              type="button"
              className="btn"
              onClick={() => {
                if (confirm("Remove this tracker?")) {
                  save({
                    trackers: data.trackers.filter((t) => t.id !== tracker.id),
                  });
                  close();
                }
              }}
            >
              <Trash2 /> Remove
            </button>
          )}
        </div>
      </form>
    </Modal>
  );
}
function Clock({ item: t }: { item: Tracker }) {
  const { data, save } = useStore();
  const [edit, set] = useState(false);
  const n = t.stages.length - 1;
  const down = t.type === "countdown",
    start = down ? n : 0,
    end = down ? 0 : n,
    step = down ? -1 : 1;
  function move(value: number) {
    save({
      trackers: data.trackers.map((a) => (a.id === t.id ? { ...t, value } : a)),
    });
  }
  return (
    <div className="clock card">
      <div className="row">
        <strong>{t.name}</strong>
        <button
          className="icon"
          onClick={() => set(true)}
          aria-label={"Edit " + t.name}
        >
          <Settings2 size={16} />
        </button>
      </div>
      <div className="row stage">
        <span>{down ? "Countdown" : "Narrative clock"}</span>
        <b>
          {t.value} / {n}
        </b>
      </div>
      <div className="progress">
        {t.stages.slice(1).map((_, i) => (
          <i key={i} className={i < t.value ? "on" : ""} />
        ))}
      </div>
      <p>{t.stages[t.value] || "Stage " + t.value}</p>
      {t.value === end && <p className="gold">{t.consequence}</p>}
      <div className="actions">
        <button
          className="step"
          disabled={t.value === start}
          onClick={() => move(t.value - step)}
          aria-label={"Reverse " + t.name}
        >
          <ChevronLeft />
        </button>
        <button
          className="btn advance"
          disabled={t.value === end}
          onClick={() => move(t.value + step)}
        >
          Advance <ChevronRight />
        </button>
        <button
          className="step"
          aria-label={"Reset " + t.name}
          onClick={() => {
            if (confirm("Reset " + t.name + "?")) move(start);
          }}
        >
          <RotateCcw />
        </button>
      </div>
      {edit && <Editor tracker={t} close={() => set(false)} />}
    </div>
  );
}
function Fighter({
  f,
  number,
}: {
  f: State["fighters"][number];
  number: number;
}) {
  const { data, save, open } = useStore();
  const [expanded, set] = useState(false);
  const page = byId[f.ref],
    stats = page.stats!;
  const title = page.title + (number > 1 ? " " + number : "");
  const Icon =
    f.ref === "armor" ? Bot : f.ref === "officer" ? ShieldHalf : Shield;
  return (
    <div className="fighter card">
      <button
        className="fighterName"
        aria-expanded={expanded}
        onClick={() => set(!expanded)}
      >
        <Icon size={18} />
        {title}
        <ChevronDown className={expanded ? "flip" : ""} size={16} />
      </button>
      {(["hp", "stress"] as const).map((k) => {
        const max = stats[k],
          v = f[k],
          name = k === "hp" ? "HP" : "Stress";
        function change(n: number) {
          save({
            fighters: data.fighters.map((a) =>
              a.id === f.id ? { ...f, [k]: n } : a,
            ),
          });
        }
        return (
          <div key={k} className={"slots " + k} title={name + " remaining"}>
            <span>
              {k === "hp" ? <Heart /> : <Zap />}
              {name}
            </span>
            <div className="progress">
              {Array.from({ length: max }, (_, i) => (
                <i key={i} className={i < v ? "on" : ""} />
              ))}
            </div>
            <b>
              {v}/{max}
            </b>
            <Step
              name={title + " " + name}
              disabled={!v}
              click={() => change(v - 1)}
            />
            <Step
              name={title + " " + name}
              plus
              disabled={v === max}
              click={() => change(v + 1)}
            />
          </div>
        );
      })}
      {(!f.hp || !f.stress) && (
        <small>{!f.hp ? "Defeated" : "Vulnerable"}</small>
      )}
      {expanded && (
        <div className="miniStats">
          <small>Unmarked slots remaining</small>
          <p>
            Difficulty {stats.difficulty} · Thresholds {stats.thresholds}
          </p>
          <p>
            Attack +{stats.attack} · {stats.weapon}
          </p>
          <div className="row">
            <button className="gold" onClick={() => open(page.id)}>
              Features & tactics <ChevronRight size={15} />
            </button>
            <button
              className="icon"
              aria-label={"Remove " + title}
              onClick={() => {
                if (confirm("Remove " + title + "?"))
                  save({
                    fighters: data.fighters.filter((a) => a.id !== f.id),
                  });
              }}
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
export function Tools({ close }: { close: () => void }) {
  const { data, save, open } = useStore();
  const [dialog, show] = useState("");
  return (
    <aside className="tools" aria-label="GM tools">
      <div className="drawerHead row">
        <h2>GM Tools</h2>
        <button className="icon" aria-label="Close tools" onClick={close}>
          <X />
        </button>
      </div>
      <Fear />
      <section>
        <div className="row">
          <h2>
            <Timer /> Event Clocks
          </h2>
          <button
            className="icon"
            aria-label="Add clock"
            onClick={() => show("clock")}
          >
            <Plus size={19} />
          </button>
        </div>
        {data.trackers.map((t) => (
          <Clock key={t.id} item={t} />
        ))}
      </section>
      <section>
        <div className="row">
          <h2>
            <Swords /> Encounter
          </h2>
          <button
            className="icon"
            aria-label="Add combatant"
            onClick={() => show("add")}
          >
            <Plus size={19} />
          </button>
        </div>
        {data.fighters.map((f, i) => (
          <Fighter
            key={f.id}
            f={f}
            number={
              data.fighters.slice(0, i + 1).filter((a) => a.ref === f.ref)
                .length
            }
          />
        ))}
        <div className="row footTools">
          <button onClick={() => open("tactics")}>Yard tactics</button>
          <button
            onClick={() => {
              if (confirm("Restore HP and Stress for all current combatants?"))
                save({
                  fighters: data.fighters.map((f) => combatant(f.ref, f.id)),
                });
            }}
          >
            <RotateCcw size={14} /> Reset encounter
          </button>
        </div>
        <small>Unplaytested homebrew · Slots remaining</small>
      </section>
      {dialog === "clock" && <Editor close={() => show("")} />}
      {dialog === "add" && (
        <Modal label="Add combatant" close={() => show("")}>
          {pages
            .filter((p) => p.stats)
            .map((p) => (
              <button
                key={p.id}
                className="row result"
                onClick={() => {
                  save({ fighters: [...data.fighters, combatant(p.id)] });
                  show("");
                }}
              >
                {p.title}
                <Plus />
              </button>
            ))}
        </Modal>
      )}
    </aside>
  );
}
