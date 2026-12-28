"use client";
import { useState } from "react";
import { Headphones, Keyboard, Mouse, Mic, ShoppingBag } from "lucide-react";
import { CopyButton } from "./UI";
import type { Project } from "./data";
const catalog = [
  {
    name: "Studio",
    price: 2499,
    icon: Headphones,
    info: "Over-ear headphones",
  },
  { name: "Type", price: 3599, icon: Keyboard, info: "Compact keyboard" },
  { name: "Glide", price: 999, icon: Mouse, info: "Wireless mouse" },
];
function Shop() {
  const [event, record] = useState("");
  const [cart, set] = useState(() => catalog.map(() => 0)),
    [item, select] = useState(0),
    [open, toggle] = useState(false);
  function add(i: number, n: number) {
    const qty = cart[i] + n;
    record(
      (qty ? "PUT" : "DELETE") +
        " /cart/items/" +
        (i + 1) +
        (qty ? "  " + JSON.stringify({ quantity: qty }) : ""),
    );
    set(cart.map((v, j) => (i === j ? v + n : v)));
    toggle(true);
  }
  return (
    <>
      <button aria-expanded={open} onClick={() => toggle(!open)}>
        <ShoppingBag size={18} /> Cart ({cart.reduce((a, b) => a + b)})
      </button>
      {open ? (
        <div className="drawer">
          <strong className="order">Order summary</strong>
          {!cart.some(Boolean) && <p>Your cart is empty.</p>}
          {cart.map(
            (n, i) =>
              n > 0 && (
                <div className="row" key={i}>
                  <strong>
                    {catalog[i].name} · ₹{catalog[i].price * n}
                  </strong>
                  <button
                    aria-label={"Decrease " + catalog[i].name}
                    onClick={() => add(i, -1)}
                  >
                    −
                  </button>
                  {n}
                  <button
                    aria-label={"Increase " + catalog[i].name}
                    onClick={() => add(i, 1)}
                  >
                    +
                  </button>
                  <button
                    aria-label={"Remove " + catalog[i].name}
                    onClick={() => add(i, -n)}
                  >
                    Remove
                  </button>
                </div>
              ),
          )}
          <p aria-live="polite">
            Total ₹{cart.reduce((a, n, i) => a + n * catalog[i].price, 0)}
          </p>
          {event && (
            <div className="trace">
              <small>Sample request · local only</small>
              <code>{event}</code>
            </div>
          )}
          <button onClick={() => toggle(false)}>← Browse products</button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-2">
            {catalog.map(({ name, icon: Icon }, i) => (
              <button
                key={name}
                aria-pressed={item === i}
                onClick={() => select(i)}
              >
                <Icon size={42} strokeWidth={1.3} />
                {name}
                <span>₹{catalog[i].price}</span>
              </button>
            ))}
          </div>
          <p>
            {catalog[item].info} · ₹{catalog[item].price}
          </p>
          <button className="btn" onClick={() => add(item, 1)}>
            Add to cart +
          </button>
        </>
      )}
    </>
  );
}
function Speech() {
  const [draft, edit] = useState<string | null>(null);
  const [history, set] = useState([
      "Hello, aaj hum apne project ke backend APIs test karenge.",
      "Kal ka demo is ready.",
    ]),
    [q, search] = useState(""),
    [index, pick] = useState(0);
  const matches = (t: string) =>
    t.toLowerCase().includes(q.trim().toLowerCase());
  const count = history.filter(matches).length;
  return (
    <>
      <div className="transcriptStatus">
        Hindi + English <span>Record 0{index + 1}</span>
      </div>
      <div className="wave" aria-hidden="true">
        <Mic />
        {Array.from({ length: 45 }, (_, i) => (
          <i
            key={i}
            style={{
              height: Math.round(8 + 35 * Math.sin(i * 57) ** 2),
              animationDelay: -i / 10 + "s",
            }}
          />
        ))}
      </div>
      <textarea
        aria-label="Transcript"
        value={draft ?? history[index]}
        onChange={(e) => edit(e.target.value)}
      />
      <div className="row">
        <CopyButton value={draft ?? history[index]} />
        {draft !== null && (
          <>
            <button
              className="btn"
              disabled={!draft.trim()}
              onClick={() => {
                set(history.map((t, i) => (i === index ? draft.trim() : t)));
                edit(null);
              }}
            >
              Save edit
            </button>
            <button onClick={() => edit(null)}>Discard</button>
          </>
        )}
      </div>
      <small className="history" aria-live="polite">
        Session history ·{" "}
        {count === 0
          ? "No results"
          : count === 1
            ? "1 match"
            : count + " matches"}
      </small>
      <input
        aria-label="Search history"
        type="search"
        placeholder="Search history"
        value={q}
        onChange={(e) => search(e.target.value)}
      />
      {history.map(
        (t, i) =>
          matches(t) && (
            <button
              className="record"
              disabled={draft !== null}
              aria-pressed={index === i}
              key={i}
              onClick={() => pick(i)}
            >
              0{i + 1}　{t.slice(0, 38)}
              {t.length > 38 ? "…" : ""}
            </button>
          ),
      )}
    </>
  );
}
function Plate({ steps }: { steps: string[] }) {
  const [s, set] = useState(0);
  return (
    <>
      <svg
        className="vision"
        viewBox="0 0 360 180"
        role="img"
        aria-label={steps[s] + ", fictional vehicle with plate SR 000"}
        style={{ filter: s === 1 ? "grayscale(1) contrast(1.6)" : "" }}
      >
        <defs>
          <linearGradient id="bodyPaint" x2="0" y2="1">
            <stop stopColor="#edf5fb" />
            <stop offset=".45" stopColor="#62788a" />
            <stop offset=".51" stopColor="#cad9e3" />
            <stop offset="1" stopColor="#344558" />
          </linearGradient>
        </defs>
        <path stroke="#536876" d="M0 164H360M40 180L135 95M320 180L225 95" />
        <g
          style={{
            transform: s >= 3 ? "translate(-360px,-286px) scale(3)" : "",
          }}
        >
          <path
            fill="url(#bodyPaint)"
            stroke="currentColor"
            d="M64 150Q52 94 72 86L86 72L105 33Q110 22 180 22T255 33L274 72L288 86Q308 94 296 150Z"
          />
          <path
            fill="#101525"
            d="M98 75L119 36H241L262 75ZM80 148h38v18H80ZM242 148h38v18h-38Z"
          />
          <path
            fill="#172334"
            d="M122 94H238L225 112H135ZM82 120H126L138 140H79ZM278 120H234L222 140H281Z"
          />
          <path
            fill="none"
            stroke="#d7eeff"
            d="M90 87L270 87M141 101H219M148 106H212"
          />
          <path stroke="white" strokeWidth="6" d="M76 99l50 6M284 99l-50 6" />
          <rect x="146" y="116" width="68" height="20" fill="white" />
          <text x="180" y="131" textAnchor="middle" fontSize="14">
            SR 000
          </text>
          {s >= 2 && (
            <rect
              x="142"
              y="112"
              width="76"
              height="28"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
          )}
        </g>
        {s === 2 && (
          <path className="scan" stroke="currentColor" d="M30 20H330" />
        )}
        {s === 4 &&
          [0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={102 + i * 30 + (i > 1 ? 13 : 0)}
              y={62}
              width={28}
              height={52}
              stroke="#096250"
              strokeDasharray="3 2"
              fill="none"
            />
          ))}
      </svg>
      <p aria-live="polite">
        {s + 1}/6 · {steps[s]} {s >= 4 && "· SR 000 (sample)"}
      </p>
      <progress max={6} value={s + 1} aria-label="Vision pipeline stage" />
      <div className="explain">
        {
          [
            "Start with a fictional vehicle image.",
            "Increase contrast to separate edges from background detail.",
            "Locate the plate before reading its characters.",
            "Crop the candidate region to exclude headlights and grille.",
            "Separate the glyphs and read the sample text.",
            "OCR reads SR 000. Authenticity is still unknown without independent verification.",
          ][s]
        }
      </div>
      <button disabled={!s} onClick={() => set(s - 1)}>
        ← Previous
      </button>{" "}
      <button onClick={() => set((s + 1) % 6)}>
        {s === 5 ? "Reset" : "Next stage →"}
      </button>
    </>
  );
}
export function Demo({ p }: { p: Project }) {
  const shop = p.slug === "shoppingkart",
    speech = p.slug === "speech-to-text";
  return (
    <div className={"demo " + p.slug}>
      <small>
        {shop
          ? "Shopping cart · Local demo"
          : speech
            ? "Simulated transcription"
            : "Conceptual visualization"}
      </small>
      {shop ? <Shop /> : speech ? <Speech /> : <Plate steps={p.steps} />}
    </div>
  );
}
export function Flow({ project }: { project?: Project }) {
  const [s, set] = useState(0),
    steps = project?.steps || [
      "User action",
      "Frontend",
      "REST API",
      "Backend logic",
      "Database",
      "Response",
    ],
    details = project?.details || [
      "Select product 7",
      "Build request",
      "GET /products/7",
      "Validate ID",
      "Read product 7",
      '{"id":7,"name":"Studio"}',
    ];
  return (
    <div className="flow">
      <small>
        {project
          ? "System architecture"
          : "Educational API journey · local sample"}
      </small>
      <div className="stages">
        {steps.map((x, i) => (
          <button key={x} aria-pressed={s === i} onClick={() => set(i)}>
            <span>0{i + 1}</span> {x}
          </button>
        ))}
      </div>
      <progress
        aria-label="Request progress"
        max={steps.length}
        value={s + 1}
      />
      <div className="flowDetail" aria-live="polite">
        <strong>{steps[s]}</strong>
        <p>{details[s]}</p>
      </div>
      <button className="btn" onClick={() => set((s + 1) % steps.length)}>
        {s === steps.length - 1 ? "Restart" : "Next step →"}
      </button>
    </div>
  );
}
