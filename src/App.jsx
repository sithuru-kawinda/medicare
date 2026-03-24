import { useState, useEffect } from "react";
import { HomePage } from "./components/pages/HomePage";
import { AppShell } from "./components/layout/AppShell";
import { injectStyles } from "./components/common/styles";

export default function App() {
  const [page, setPage] = useState("home");
  
  useEffect(() => {
    injectStyles();
  }, []);
  
  return page === "home"
    ? <HomePage onEnter={() => setPage("app")} />
    : <AppShell onHome={() => setPage("home")} />;
}