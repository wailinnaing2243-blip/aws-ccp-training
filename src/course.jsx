import React, { useState, useEffect, useRef } from "react";
import { courses, review } from "./course-data";
import { paths, symbols, colors } from "./icons";
import { CourseHeader, Hero, Tools, Footer } from "./CourseLayout";

const filters = [
  "All lessons",
  "Cloud Concepts",
  "Security",
  "Technology",
  "Billing & Support",
  "Exam Review",
  "Saved",
];
const num = (i) => String(i + 1).padStart(2, "0");
function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem("ccp-course-" + key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function Icon({ name, size = 18 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      stroke="currentColor"
      fill="none"
      strokeWidth="1.8"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
function Quiz({ course, score, submit }) {
  const [retry, setRetry] = useState(false),
    [picks, setPicks] = useState({}),
    [invalid, setInvalid] = useState(null);
  const box = useRef(null);
  const result = retry ? null : score;
  function check() {
    if (result) {
      setRetry(true);
      setPicks({});
    } else {
      const answers = [];
      let correct = 0;
      for (const [i, q] of course.quiz.entries()) {
        const selected = picks[i] || [],
          key = q[2];
        if (selected.length !== [key].flat().length) {
          setInvalid(i);
          box.current.querySelector("[name=q" + i + "]").focus();
          box.current
            .querySelector("#q" + i)
            .scrollIntoView({ block: "center" });
          return;
        }
        const answer = Array.isArray(key) ? selected : selected[0];
        answers.push(answer);
        if (JSON.stringify(key) === JSON.stringify(answer)) correct++;
      }
      submit({ answers, correct, answered: answers.length });
      setRetry(false);
    }
    setInvalid(null);
    box.current.scrollIntoView();
  }
  return (
    <div className="quizbox" id="practice" ref={box}>
      <h3>
        Practice quiz{" "}
        {result && " · " + result.correct + " / " + course.quiz.length}
      </h3>
      <p>အဖြေရွေးပြီး အဖြေစစ်မည် ကိုနှိပ်ပါ။</p>
      {course.quiz.map(([question, options, key, why], i) => {
        const keys = [key].flat(),
          answer = result?.answers[i],
          correct = JSON.stringify(answer) === JSON.stringify(key);
        const multi = Array.isArray(key),
          checked = result ? [answer].flat() : picks[i] || [];
        return (
          <div
            key={i}
            className="question"
            role="group"
            aria-labelledby={"q" + i}
          >
            <p className="qtext" id={"q" + i}>
              {i + 1}. {question}
              {invalid === i && " (Select " + keys.length + ")"}
            </p>
            {options.map((option, j) => (
              <label key={j} className="opt">
                <input
                  type={multi ? "checkbox" : "radio"}
                  name={"q" + i}
                  value={j}
                  disabled={!!result}
                  checked={checked.includes(j)}
                  onChange={(e) =>
                    setPicks({
                      ...picks,
                      [i]: multi
                        ? e.target.checked
                          ? [...checked, j].sort((a, b) => a - b)
                          : checked.filter((k) => k !== j)
                        : [j],
                    })
                  }
                />{" "}
                {String.fromCharCode(65 + j)}. {option}
              </label>
            ))}
            {result && (
              <div className={"explain " + (correct ? "right" : "wrong")}>
                {correct
                  ? "✓ မှန်ပါတယ်။"
                  : "အဖြေမှန် — " + keys.map((k) => options[k]).join(", ")}
                <br />
                {why}
              </div>
            )}
          </div>
        );
      })}
      <div className="actions">
        <button className="btn" id="submitquiz" onClick={check}>
          {result ? "Try again" : "အဖြေစစ်မည်"}
        </button>
        <b role="status" id="result">
          {result
            ? "Score " + result.correct + " / " + course.quiz.length
            : invalid !== null
              ? "Question " +
                (invalid + 1) +
                " — Choose " +
                [course.quiz[invalid][2]].flat().length
              : ""}
        </b>
      </div>
    </div>
  );
}
function Sidebar({ index, done }) {
  const ref = useRef(null);
  useEffect(() => {
    const media = matchMedia("(max-width:960px)");
    function resize() {
      ref.current.open = !media.matches;
    }
    resize();
    media.addEventListener("change", resize);
    return () => media.removeEventListener("change", resize);
  }, [index]);
  return (
    <details
      className="side"
      ref={ref}
      onToggle={() => {
        const el = ref.current;
        if (el?.open)
          el.scrollTop +=
            el.querySelector(".selected").getBoundingClientRect().top -
            el.getBoundingClientRect().top -
            70;
      }}
    >
      <summary>
        Course curriculum &nbsp; · &nbsp; {num(index)} / {courses.length}
      </summary>
      <nav>
        <a className="back" href="#home">
          ← Course curriculum
        </a>
        {courses.map((c, i) => (
          <a
            key={c.id}
            className={i === index ? "selected" : ""}
            href={"#lesson-" + (i + 1)}
          >
            {done.includes(c.id) ? "✓" : num(i)} &nbsp; {c.title}
          </a>
        ))}
      </nav>
    </details>
  );
}
function currentLesson(hash) {
  const i = Number(hash.match(/^#lesson-(\d+)(?:-task-\d+\.\d+)?$/)?.[1]) - 1;
  return courses[i] ? i : -1;
}
export default function Course() {
  const [hash, setHash] = useState(() => location.hash),
    [term, setTerm] = useState(""),
    [filter, setFilter] = useState(0);
  const [saved, setSaved] = useState(() => read("saved", [])),
    [done, setDone] = useState(() => read("done", []));
  const [scores, setScores] = useState(() => read("scores", {})),
    [last, setLast] = useState(() => read("last", null)),
    [warning, setWarning] = useState("");
  function write(key, value) {
    try {
      localStorage.setItem("ccp-course-" + key, JSON.stringify(value));
    } catch {
      setWarning(
        "Storage unavailable. Progress will only last until this page closes.",
      );
    }
  }
  useEffect(() => {
    const change = () => setHash(location.hash);
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  const index = currentLesson(hash);
  const course = courses[index];
  useEffect(() => {
    if (course) {
      setLast(course.id);
      write("last", course.id);
    }
  }, [course]);
  useEffect(() => {
    const heading = document.getElementById(hash.slice(1));
    if (hash.includes("-task-") && heading) heading.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash]);
  function bookmark(c) {
    const active = saved.includes(c.id);
    return (
      <button
        className="save"
        aria-label={"Bookmark " + c.title}
        aria-pressed={active}
        onClick={() => {
          const next = active
            ? saved.filter((id) => id !== c.id)
            : [...saved, c.id];
          setSaved(next);
          write("saved", next);
        }}
      >
        <Icon name="save" size={20} />
      </button>
    );
  }
  function submit(result) {
    const updated = { ...scores, [course.id]: result },
      completed = [...new Set([...done, course.id])];
    setScores(updated);
    setDone(completed);
    write("scores", updated);
    write("done", completed);
  }
  const count = courses.filter((c) => done.includes(c.id)).length,
    p = Math.round((100 * count) / courses.length);
  let next = courses.findIndex((c) => c.id === last && !done.includes(c.id));
  if (next < 0) next = courses.findIndex((c) => !done.includes(c.id));
  const visible = courses
    .map((c, i) => ({ c, i }))
    .filter(
      ({ c }) =>
        (!filter ||
          (filter === 6
            ? saved.includes(c.id)
            : filter === 5
              ? c === review
              : c.domain.startsWith("Domain " + filter))) &&
        [c.title, c.domain, c.lead, c.content, c.tip]
          .join(" ")
          .replace(/<[^>]*>/g, " ")
          .toLowerCase()
          .includes(term.trim().toLowerCase()),
    );
  return (
    <>
      <CourseHeader
        progress={
          <>
            <div className="ring" style={{ "--p": p + "%" }}>
              <b>{p}%</b>
            </div>
            <div>
              My progress
              <small>
                {count} of {courses.length} lessons
              </small>
            </div>
          </>
        }
      />
      <main className="shell">
        {!course ? (
          <div id="home">
            <Hero
              start={
                <a
                  className="btn"
                  id="start"
                  href={"#lesson-" + (next < 0 ? courses.length : next + 1)}
                >
                  {next < 0
                    ? "Review course"
                    : count || last !== null
                      ? "Continue learning"
                      : "Start learning"}
                  <Icon name="arrow" />
                </a>
              }
              meta={
                <>
                  <Icon name="book" />
                  {courses.length} lessons &nbsp; · &nbsp; <Icon name="quiz" />
                  {courses.reduce((n, c) => n + c.quiz.length, 0)} questions
                </>
              }
            />
            <Tools term={term} setTerm={setTerm} />
            <div className="filters" id="filters">
              {filters.map((name, i) => (
                <button
                  key={name}
                  aria-pressed={filter === i}
                  className={filter === i ? "active" : ""}
                  onClick={() => setFilter(i)}
                >
                  {i === 6 && <Icon name="save" size={16} />} {name}
                </button>
              ))}
            </div>
            <div className="grid" id="grid">
              {visible.map(({ c, i }) => {
                const [color, tint] = colors[i % colors.length].split(" ");
                return (
                  <div
                    key={c.id}
                    className="card"
                    style={{ "--c": color, "--t": tint }}
                  >
                    <div className="row">
                      <span className="symbol">
                        <Icon name={symbols[i]} size={27} />
                      </span>
                      <span className="num">LESSON {num(i)}</span>
                      {bookmark(c)}
                    </div>
                    <h3>
                      <a href={"#lesson-" + (i + 1)}>{c.title}</a>
                    </h3>
                    <p>{c.lead}</p>
                    <div className="bottom">
                      <span className="row">
                        <Icon name="quiz" size={16} /> {c.quiz.length} questions
                      </span>
                      {done.includes(c.id) && (
                        <b className="good">✓ Completed</b>
                      )}
                      <Icon name="arrow" size={20} />
                    </div>
                  </div>
                );
              })}
            </div>
            {!visible.length && (
              <div id="empty">
                {filter === 6 && !saved.length
                  ? "Bookmark a lesson to find it here."
                  : "No lessons found. Try a different keyword or filter."}
              </div>
            )}
          </div>
        ) : (
          <div id="reader" className="reader">
            <Sidebar index={index} done={done} />
            <article>
              <div className="row">
                <a className="back" href="#home">
                  ← All lessons
                </a>
                {bookmark(course)}
              </div>
              <div className="hlabel">
                Lesson {num(index)} &nbsp; · &nbsp; {course.domain}
              </div>
              <h1 className="lesson-title">{course.title}</h1>
              <p className="subtitle">{course.lead}</p>
              <div
                className="section"
                dangerouslySetInnerHTML={{
                  __html:
                    course.content +
                    '<div class="examtip"><b>Exam မှာ မှတ်ရန်</b><br>' +
                    course.tip +
                    "</div>",
                }}
              />
              <Quiz
                key={course.id}
                course={course}
                score={scores[course.id]}
                submit={submit}
              />
              <div className="actions">
                <button
                  className="btn light"
                  id="prev"
                  onClick={() =>
                    (location.hash = index ? "lesson-" + index : "home")
                  }
                >
                  ← {index ? "Previous" : "Home"}
                </button>
                <button
                  className="btn"
                  id="next"
                  disabled={!done.includes(course.id)}
                  onClick={() =>
                    (location.hash =
                      index === courses.length - 1 ? "home" : "lesson-" + (index + 2))
                  }
                >
                  {index === courses.length - 1 ? "Overview" : "Next lesson"} →
                </button>
              </div>
            </article>
          </div>
        )}
        <Footer warning={warning} />
      </main>
    </>
  );
}
