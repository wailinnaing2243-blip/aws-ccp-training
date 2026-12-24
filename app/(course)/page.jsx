"use client";

import dynamic from "next/dynamic";

// The initial screen depends on this browser’s saved study session.
const Course = dynamic(() => import("../../src/course"), { ssr: false });

export default function Page() {
  return <Course />;
}
