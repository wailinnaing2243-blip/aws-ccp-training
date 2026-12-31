import ThemeToggle from "./ThemeToggle";
import React, { useEffect, useState } from "react";
import Artwork from "./Artwork";
import { bank, domains, weights, colors, key } from "./exam-data";

const all = bank.map((_, i) => i),
  pool = (d) => all.filter((i) => bank[i].d === d);
const forms = ["Exam A", "Exam B", "Exam C", "Exam D", "Exam E", "Exam F", "Mixed exam"];
function shuffled(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function fullExam(mode) {
  if (["Exam C", "Exam D", "Exam E", "Exam F"].includes(mode))
    return all.filter((id) => bank[id].form === mode);
  return [16, 19, 22, 8].flatMap((count, d) => {
    const ids = pool(d);
    if (mode === "Mixed exam") return shuffled(ids).slice(0, count);
    return ids
      .filter((id) => !bank[id].form)
      .filter((_, i) => i % 2 === (mode === "Exam A" ? 0 : 1))
      .slice(0, count);
  });
}
function load() {
  try {
    return JSON.parse(localStorage.getItem(key)) || {};
  } catch {
    return {};
  }
}
function complete(s, id) {
  return s.a[id]?.length === bank[id].k.length;
}
function correct(s, id) {
  return complete(s, id) && bank[id].k.every((k) => s.a[id].includes(k));
}
function Bar({ value, color }) {
  return (
    <div className="track">
      <i style={{ width: value + "%", background: color }} />
    </div>
  );
}
function Breakdown({ session }) {
  return domains.map((d, j) => {
    const questions = session?.ids.filter((i) => bank[i].d === j);
    if (questions?.length === 0) return null;
    const n = questions?.filter((id) => correct(session, id)).length;
    return (
      <React.Fragment key={d}>
        <div className="row">
          <b>{d}</b>
          <small>
            {questions ? n + " / " + questions.length : weights[j] + "%"}
          </small>
        </div>
        <Bar
          value={questions ? (100 * n) / questions.length : weights[j]}
          color={colors[j]}
        />
      </React.Fragment>
    );
  });
}
function Home({ session, start, review }) {
  const [domain, setDomain] = useState(-1);
  return (
    <>
      <article>
        <Artwork />
        <div>
          <strong>AWS Certified Cloud Practitioner · CLF-C02</strong>
          <h1>Mock exam</h1>
          <p>
            65 questions &nbsp; · &nbsp; 90 minutes &nbsp; · &nbsp; 4 domains
            <br />
            English questions with Burmese answer reviews.
          </p>
          <div className="modes">
            {forms.map((mode, i) => (
              <button
                key={mode}
                className={i === 0 ? "primary" : ""}
                onClick={() => start(fullExam(mode), mode, true)}
              >
                {mode} {mode === "Mixed exam" ? "↻" : "→"}
              </button>
            ))}
          </div>
        </div>
      </article>
      <div className="grid">
        <section>
          <h2>Choose your exam</h2>
          <p>
            Exams A through F each have 65 questions with no shared items. Mixed
            exams draw from the full bank of {bank.length} questions. Exam F covers
            all 19 CLF-C02 exam objectives.
          </p>
          <p>
            Every new attempt shuffles questions and answer choices. Resuming
            keeps the same order.
          </p>
          <hr />
          <h2>Exam domains</h2>
          <p>Target share of questions in a full exam</p>
          <Breakdown />
        </section>
        <aside>
          <strong>Untimed practice</strong>
          <h2>Quick drill</h2>
          <small>10 questions with a review at the end.</small>
          <select
            id="domain"
            aria-label="Practice topic"
            value={domain}
            onChange={(e) => setDomain(+e.target.value)}
          >
            <option value="-1">All domains</option>
            {domains.map((d, i) => (
              <option key={d} value={i}>
                {d}
              </option>
            ))}
          </select>
          <button
            onClick={() =>
              start(shuffled(domain < 0 ? all : pool(domain)).slice(0, 10))
            }
          >
            Start practice →
          </button>
          <hr />
          <b>Recent full exams</b>
          <p>
            <small>
              {session.history?.length
                ? session.history.map((line, i) => (
                    <React.Fragment key={i}>
                      {i > 0 && <br />}
                      {line}
                    </React.Fragment>
                  ))
                : session.last || "No attempts yet"}
            </small>
          </p>
          {session.done && (
            <button onClick={review}>Review latest session</button>
          )}
        </aside>
      </div>
    </>
  );
}
function Clock({ end, onExpire }) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    if (!end) return;
    const update = () => {
      const time = Date.now();
      setNow(time);
      if (time >= end) onExpire();
    };
    update();
    const timer = setInterval(update, 500);
    return () => clearInterval(timer);
  }, [end, onExpire]);
  const t = Math.max(0, Math.ceil((end - now) / 1000));
  return (
    <b id="time">
      {end
        ? Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0")
        : "Untimed"}
    </b>
  );
}
function Attempt({ s, update, finish, exit }) {
  const { ids, pos } = s,
    id = ids[pos],
    q = bank[id],
    n = ids.length,
    count = ids.filter((i) => complete(s, i)).length;
  function go(pos) {
    update({ ...s, pos });
    scrollTo(0, 0);
  }
  function pick(k) {
    const selected = s.a[id] || [];
    const next = selected.includes(k)
      ? selected.filter((x) => x !== k)
      : q.k.length === 1
        ? [k]
        : selected.length < q.k.length
          ? [...selected, k]
          : selected;
    update({ ...s, a: { ...s.a, [id]: next } });
  }
  return (
    <>
      <div className="row">
        <h2>
          {s.mode || (s.end ? "Mock exam" : "Practice")} &nbsp;{" "}
          <small>
            Question {pos + 1} of {n}
          </small>
        </h2>
        <Clock end={s.end} onExpire={() => finish(true)} />
      </div>
      <Bar value={(100 * count) / n} color={colors[0]} />
      <div className="grid">
        <section>
          <div className="row">
            <strong>Choose {q.k.length === 1 ? "one" : "two"}</strong>
            <button
              className={s.f[id] ? "flag" : ""}
              onClick={() => update({ ...s, f: { ...s.f, [id]: !s.f[id] } })}
            >
              ⚑ {s.f[id] ? "Flagged" : "Flag for review"}
            </button>
          </div>
          <br />
          <h2>{q.q}</h2>
          {s.order[id].map((k, j) => {
            const on = !!s.a[id]?.includes(k);
            return (
              <button
                key={k}
                aria-pressed={on}
                className={"choice " + (on ? "on" : "")}
                onClick={() => pick(k)}
              >
                <b>{"ABCDE"[j]}</b>
                {q.o[k]}
              </button>
            );
          })}
          <div className="row actions">
            <button disabled={!pos} onClick={() => go(pos - 1)}>
              ← Previous
            </button>
            <button
              className="primary"
              onClick={() => (pos < n - 1 ? go(pos + 1) : finish())}
            >
              {pos < n - 1 ? "Next →" : "Submit"}
            </button>
          </div>
        </section>
        <aside>
          <b>
            {count} / {n} answered
          </b>
          <div className="map">
            {ids.map((x, j) => (
              <button
                key={x}
                onClick={() => go(j)}
                className={[
                  complete(s, x) ? "on" : "",
                  s.f[x] ? "flag" : "",
                  j === pos ? "here" : "",
                ].join(" ")}
              >
                {j + 1}
              </button>
            ))}
          </div>
          <small>
            {n - count} incomplete · {ids.filter((x) => s.f[x]).length} flagged
          </small>
          <button onClick={() => finish()}>Submit answers</button>
          <button onClick={exit}>Exit session</button>
          <p>
            <small>
              Progress saves in this browser. The exam clock keeps running if
              you close the tab.
            </small>
          </p>
        </aside>
      </div>
    </>
  );
}
function Results({ s, home, start }) {
  const [missedOnly, setMissedOnly] = useState(false),
    misses = s.ids.filter((i) => !correct(s, i)),
    n = s.ids.length;
  return (
    <>
      <div className="grid">
        <section>
          <strong>{s.expired ? "Time expired" : "Session complete"}</strong>
          <h1>{Math.round((100 * (n - misses.length)) / n)}% correct</h1>
          <p>
            {n - misses.length} of {n} correct · {misses.length} missed
          </p>
          <p>Your practice percentage counts every question equally. AWS reports a scaled exam score.</p>
          <div className="row">
            <button onClick={home}>Back to home</button>
            {!!misses.length && (
              <button className="primary" onClick={() => start(misses)}>
                Retry missed →
              </button>
            )}
          </div>
        </section>
        <aside>
          <Breakdown session={s} />
        </aside>
      </div>
      <div className="row">
        <h2>Answer review</h2>
        <label>
          <input
            type="checkbox"
            checked={missedOnly}
            onChange={(e) => setMissedOnly(e.target.checked)}
          />{" "}
          Missed only
        </label>
      </div>
      <br />
      {s.ids.map((id, j) => {
        const q = bank[id],
          ok = correct(s, id),
          names = (a) => a?.map((k) => q.o[k]).join(" + ") || "Unanswered";
        return (
          <details
            key={id}
            className={ok ? "pass" : ""}
            hidden={ok && missedOnly}
          >
            <summary>
              <span className={ok ? "good" : "bad"}>
                {j + 1}. {ok ? "Correct" : "Missed"} {s.f[id] ? "⚑" : ""}
              </span>{" "}
              &nbsp; {q.q}
            </summary>
            <p>
              Your answer — {names(s.a[id])}
              <br />
              <b className="good">Correct — {names(q.k)}</b>
            </p>
            <p lang="my">{q.e}</p>
            <a href={"/#lesson-" + q.l + (q.task ? "-task-" + q.task : "")}>
              Review lesson · {q.title}{q.task && " · CLF-C02 " + q.task}
            </a>
          </details>
        );
      })}
    </>
  );
}
export default function Exam() {
  const [s, setSession] = useState(load),
    [page, setPage] = useState(s.ids && !s.done ? "attempt" : "home"),
    [notice, setNotice] = useState("");
  function update(next) {
    setSession(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      setNotice(" Storage unavailable. Keep this tab open.");
    }
  }
  function navigate(page) {
    setPage(page);
    scrollTo(0, 0);
  }
  function start(list, mode = "Practice", timed = false) {
    const order = {};
    for (const id of list) order[id] = shuffled(bank[id].o.map((_, i) => i));
    update({
      mode,
      history: s.history,
      last: s.last,
      ids: shuffled(list),
      end: timed ? Date.now() + 5400000 : 0,
      a: {},
      f: {},
      pos: 0,
      order,
    });
    navigate("attempt");
  }
  function finish(auto = false) {
    if (
      !auto &&
      !confirm(
        "Submit now? " +
          s.ids.filter((i) => !complete(s, i)).length +
          " incomplete answers will count as incorrect.",
      )
    )
      return;
    const next = { ...s, done: true, expired: auto };
    if (s.end) {
      next.last =
        (s.mode || "Mock exam") +
        " · " +
        s.ids.filter((i) => correct(s, i)).length +
        " / 65 · " +
        new Date().toLocaleDateString();
      next.history = [next.last, ...(s.history || [])].slice(0, 5);
    }
    update(next);
    navigate("results");
  }
  function exit() {
    if (confirm("Discard this attempt?")) {
      update({ last: s.last, history: s.history });
      navigate("home");
    }
  }
  return (
    <>
      <header>
        <nav>
          <a className="brand row" href="/">
            <svg width="39" height="39" viewBox="0 0 40 40">
              <rect width="40" height="40" rx="12" fill="#6549df" />
              <path
                d="M10 24a5 5 0 0 1 2-10 8 8 0 0 1 15 2 5 5 0 0 1 2 10H15m0 4h9"
                stroke="white"
                fill="none"
                strokeWidth="2.7"
                strokeLinecap="round"
              />
            </svg>
            <div>
              Cloud<span>Study</span>
            </div>
          </a>
          <a href="/">
            Study path
          </a>
          <ThemeToggle />
        </nav>
      </header>
      <main id="app">
        {page === "home" ? (
          <Home session={s} start={start} review={() => navigate("results")} />
        ) : page === "attempt" ? (
          <Attempt s={s} update={update} finish={finish} exit={exit} />
        ) : (
          <Results s={s} home={() => navigate("home")} start={start} />
        )}
      </main>
      <footer>
        Independent CLF-C02 practice · All questions count toward your raw
        percentage. AWS scores 50 questions and leaves 15 unscored. Its passing
        score of 700 is scaled. A practice percentage cannot predict a pass.{" "}
        <a
          href="https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/"
          target="_blank"
        >
          Exam guide ↗
        </a>
        <br />
        <a
          href="https://aws.amazon.com/certification/certified-cloud-practitioner/"
          target="_blank"
        >
          AWS exam overview ↗
        </a>{" "}
        <span id="notice">{notice}</span>
      </footer>
    </>
  );
}
