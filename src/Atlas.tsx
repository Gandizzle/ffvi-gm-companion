import { useState, useEffect, useRef } from "react";
import {
  ZoomIn,
  ZoomOut,
  Scan,
  Monitor,
  ImagePlus,
  Trash2,
} from "lucide-react";
import { get, set, del, keys } from "idb-keyval";
import { byId } from "./content";
import { Body } from "./Reader";

function Yard({ player }: { player: boolean }) {
  return (
    <svg
      viewBox="0 0 800 540"
      role="img"
      aria-label="Freight yard schematic, north up"
    >
      <defs>
        <pattern id="grid" width="25" height="25" patternUnits="userSpaceOnUse">
          <path d="M0 25V0H25" stroke="#253548" strokeWidth="1" fill="none" />
        </pattern>
        <pattern id="ties" width="15" height="34" patternUnits="userSpaceOnUse">
          <path d="M6 0V34" stroke="#695846" strokeWidth="6" />
        </pattern>
        <g id="crate">
          <rect width="38" height="38" fill="#463d32" />
          <path d="M2 2l34 34m0-34L2 36" />
        </g>
      </defs>
      <rect width="800" height="540" fill="url(#grid)" />
      <g stroke="#9ab2c2" fill="#1e3141" strokeWidth="2">
        <path
          d="M32 262V32H768V170M32 323V493H344M456 493H768V323"
          fill="none"
          strokeDasharray="8 4"
        />
        <rect x="80" y="60" width="190" height="100" rx="3" />
        <rect x="530" y="60" width="190" height="100" rx="3" />
        <path d="M270 93H530V127H270Z" />
        <path d="M290 93v34m24 0V93m172 0v34m24 0V93" />
        <rect
          x="400"
          y="178"
          width="400"
          height="28"
          fill="url(#ties)"
          stroke="none"
        />
        <path d="M400 183H800M400 201H800" />
        <rect x="310" y="164" width="180" height="45" rx="4" fill="#354551" />
        <path d="M325 164v45m150 0v-45" />
        <rect y="254" width="800" height="34" fill="url(#ties)" stroke="none" />
        <path d="M0 260H800M0 282H800" />
        {[65, 133, 201].map((x) => (
          <rect key={x} x={x} y="250" width="60" height="42" rx="6" />
        ))}
        <circle cx="157" cy="401" r="42" />
        <path d="M145 392L286 317L298 329L163 412Z" />
        <g stroke="#c1a573">
          {[0, 1, 2, 3, 4].map((i) => (
            <use
              key={i}
              href="#crate"
              x={520 + 42 * (i % 3)}
              y={350 + 42 * Math.floor(i / 3)}
            />
          ))}
        </g>
        <g stroke="#b7c9c7">
          <path d="M350 250l20-32h60l20 32v42l-20 22h-60l-20-22Z" />
          <circle cx="400" cy="266" r="28" />
        </g>
        <path
          d="M706 384V327H500V222H462"
          stroke="#bc8862"
          strokeWidth="7"
          fill="none"
          strokeDasharray="25 3"
        />
        <path d="M51 80l9-32 9 32-9-6Z" fill="#e8cc96" />
      </g>
      <g fill="#e0e9ed" textAnchor="middle" fontSize="18" fontWeight="600">
        <text x="60" y="102">
          N
        </text>
        <text x="175" y="115">
          Imperial office
        </text>
        <text x="625" y="108">
          Holding shed
        </text>
        <text x="400" y="116">
          Raised catwalk
        </text>
        <text x="400" y="192">
          Flatcar
        </text>
        <text x="160" y="238">
          Mine carts
        </text>
        <text x="400" y="272">
          M
        </text>
        <text x="400" y="340">
          Magitek armor
        </text>
        <text x="159" y="407">
          Crane
        </text>
        <text x="605" y="453">
          Cargo crates
        </text>
        <text x="610" y="319">
          Steam pipes
        </text>
        <text x="704" y="241">
          Rail exit →
        </text>
        <text x="400" y="500">
          ↑ Main entrance
        </text>
        {!player && (
          <>
            <text x="625" y="136" fill="#ffd689">
              Arvis
            </text>
            {(
              [
                [255, 183, "V"],
                [698, 157, "G2"],
                [466, 233, "P"],
                [493, 399, "G1"],
              ] as const
            ).map(([x, y, id]) => (
              <g key={id}>
                <circle cx={x} cy={y} r="20" fill="#7d3934" stroke="#ffa897" />
                <text x={x} y={y + 6}>
                  {id}
                </text>
              </g>
            ))}
          </>
        )}
      </g>
    </svg>
  );
}
function RouteMap() {
  return (
    <svg
      viewBox="0 0 800 540"
      role="img"
      aria-label="Schematic routes from Narshe to Castle Figaro"
    >
      <path
        d="M150 132L380 222 620 92M380 222L650 325 369 462M380 222L369 462M380 222L112 340"
        stroke="#c9a576"
        strokeWidth="3"
        strokeDasharray="8 6"
        fill="none"
      />
      {(
        [
          [150, 132, "Elder’s residence"],
          [380, 222, "Town square"],
          [620, 92, "Sealed mines"],
          [650, 325, "Freight yard"],
          [112, 340, "Workshop"],
          [369, 462, "Castle Figaro"],
        ] as const
      ).map(([x, y, name]) => (
        <g key={name}>
          <rect
            x={x - 102}
            y={y - 28}
            width="204"
            height="56"
            rx="7"
            fill="#1d2d41"
            stroke="#7d93a8"
          />
          <text
            x={x}
            y={y + 7}
            fill="#edd8b1"
            fontSize="21"
            textAnchor="middle"
          >
            {name}
          </text>
        </g>
      ))}
    </svg>
  );
}
function Viewer({ id, player = false }: { id: string; player?: boolean }) {
  const [zoom, z] = useState(1);
  const [pos, pan] = useState({ x: 0, y: 0 });
  const [src, image] = useState("");
  const drag = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    if (!id.startsWith("local:")) return;
    let url = "",
      cancelled = false;
    get<File>(id)
      .then((f) => {
        if (f && !cancelled) {
          url = URL.createObjectURL(f);
          image(url);
        }
      })
      .catch(() => image(""));
    return () => {
      cancelled = true;
      URL.revokeObjectURL(url);
    };
  }, [id]);
  return (
    <>
      <div
        className="mapFrame"
        onPointerDown={(e) => {
          drag.current = { x: e.clientX - pos.x, y: e.clientY - pos.y };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (drag.current)
            pan({
              x: e.clientX - drag.current.x,
              y: e.clientY - drag.current.y,
            });
        }}
        onLostPointerCapture={() => (drag.current = null)}
      >
        <div
          style={{
            transform:
              "translate(" + pos.x + "px," + pos.y + "px) scale(" + zoom + ")",
          }}
        >
          {id === "yard" ? (
            <Yard player={player} />
          ) : id === "route" ? (
            <RouteMap />
          ) : src ? (
            <img draggable={false} alt="Local reference" src={src} />
          ) : (
            <p>Local image unavailable.</p>
          )}
        </div>
      </div>
      <div className="actions mapControls">
        <button
          className="step"
          aria-label="Zoom out"
          disabled={zoom <= 1}
          onClick={() => z(zoom - 0.5)}
        >
          <ZoomOut />
        </button>
        {zoom * 100}%
        <button
          className="step"
          aria-label="Zoom in"
          disabled={zoom >= 5}
          onClick={() => z(zoom + 0.5)}
        >
          <ZoomIn />
        </button>
        <button
          className="btn"
          onClick={() => {
            pan({ x: 0, y: 0 });
            z(1);
          }}
        >
          <Scan />
          Fit
        </button>
        {!player && (
          <a
            className="btn"
            href={"#show/" + id}
            target="_blank"
            rel="noopener"
          >
            <Monitor />
            Present
          </a>
        )}
      </div>
    </>
  );
}
export function Atlas() {
  const [id, select] = useState("yard");
  const [images, list] = useState<string[]>([]);
  const [error, warn] = useState("");
  useEffect(() => {
    keys()
      .then((all) =>
        list(
          all.filter(
            (k): k is string => typeof k === "string" && k.startsWith("local:"),
          ),
        ),
      )
      .catch(() => warn("Image storage unavailable."));
  }, []);
  return (
    <>
      <div className="actions">
        <select
          aria-label="Map"
          value={id}
          onChange={(e) => select(e.target.value)}
        >
          <option value="yard">Imperial Freight Yard</option>
          <option value="route">Narshe to Figaro</option>
          {images.map((k) => (
            <option key={k} value={k}>
              {decodeURIComponent(k.slice(43))}
            </option>
          ))}
        </select>
        <label className="btn file">
          <ImagePlus />
          Local image
          <input
            aria-label="Import local image"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              e.target.value = "";
              if (!["image/png", "image/jpeg", "image/webp"].includes(f.type)) {
                warn("Choose a PNG, JPEG or WebP image.");
                return;
              }
              try {
                const k =
                  "local:" +
                  crypto.randomUUID() +
                  ":" +
                  encodeURIComponent(f.name);
                await set(k, f);
                list([...images, k]);
                select(k);
                warn("");
              } catch {
                warn("Could not store image. Check available browser space.");
              }
            }}
          />
        </label>
        {id.startsWith("local:") && (
          <button
            className="icon"
            aria-label="Delete local image"
            onClick={async () => {
              if (confirm("Delete this image from this browser?")) {
                await del(id);
                list(images.filter((k) => k !== id));
                select("yard");
              }
            }}
          >
            <Trash2 />
          </button>
        )}
      </div>
      <p className="muted">
        {error ||
          "Drag to pan. Personal images stay in this browser. Present opens a separate player view."}
      </p>
      <Viewer id={id} key={id} />
      {id === "yard" ? (
        <Body page={byId.yard} />
      ) : id === "route" ? (
        <p>
          Route sketch only, no fixed distances. <a href="#narshe">Narshe</a> ·{" "}
          <a href="#figaro">Castle Figaro</a>
        </p>
      ) : (
        <p>Only present personal images after checking for spoilers.</p>
      )}
    </>
  );
}
export function Presentation({ id }: { id: string }) {
  if (byId[id]?.group === "handouts")
    return <div className="handout">{byId[id].body}</div>;
  if (id === "yard" || id === "route" || id?.startsWith("local:"))
    return (
      <div className="present">
        <Viewer id={id} player key={id} />
      </div>
    );
  return <p>No player view available.</p>;
}
