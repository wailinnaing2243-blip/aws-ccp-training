"use client";

import dynamic from "next/dynamic";

// The initial screen depends on this browser’s saved study session.
const Exam = dynamic(() => import("../../src/exam"), { ssr: false });

export default function Page() {
  return <Exam />;
}
