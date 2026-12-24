import React from "react";
import Artwork from "./Artwork";
export function CourseHeader({ progress }) {
  return (
    <header>
      <div className="shell">
        <a className="brand row" href="#home">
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
        <a
          className="mockLink"
          target="_blank"
          rel="noopener"
          href="AWS-CCP-Mock-Exam.html"
        >
          Mock exam ↗
        </a>
        <div className="progress row" id="progress">
          {progress}
        </div>
      </div>
    </header>
  );
}
export function Hero({ start, meta }) {
  return (
    <section className="hero">
      <Artwork />
      <div className="badge">AWS CERTIFICATION &nbsp; • &nbsp; CLF-C02</div>
      <h1>AWS Cloud Practitioner</h1>
      <p>မြန်မာဘာသာနဲ့ အခြေခံကနေ လေ့လာပြီး စာမေးပွဲအတွက် လေ့ကျင့်ကြမယ်။</p>
      <div className="row cta">
        {start}
        <div className="row meta" id="meta">
          {meta}
        </div>
      </div>
    </section>
  );
}
export function Tools({ term, setTerm }) {
  return (
    <div className="tools">
      <h2>Course curriculum</h2>
      <label className="row search">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        >
          <circle cx="10" cy="10" r="7" />
          <path d="M15 15l6 6" />
        </svg>
        <input
          id="search"
          type="search"
          placeholder="Search lessons..."
          aria-label="Search lessons"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        />
      </label>
    </div>
  );
}
export function Footer({ warning }) {
  return (
    <footer>
      CLF-C02 &nbsp; · &nbsp; 65 questions &nbsp; · &nbsp; 90 minutes &nbsp; ·
      &nbsp; Passing score 700 / 1000 &nbsp; · &nbsp;{" "}
      <a
        target="_blank"
        rel="noopener"
        href="https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/"
      >
        AWS Exam Guide ↗
      </a>
      <div id="warning" role="status">
        {warning}
      </div>
    </footer>
  );
}
