"use client";

import { useState } from "react";
import Landing from "@/components/Landing";
import Analyzer from "@/components/Analyzer";

export default function Home() {
  const [view, setView] = useState<"landing" | "analyzer">("landing");
  return view === "landing" ? <Landing onStart={() => setView("analyzer")} /> : <Analyzer onBack={() => setView("landing")} />;
}
