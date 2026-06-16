import Form from "./components/Form";
import Interview from "./components/Interview";
import "styles/globals.css";
import Result from "./components/Result";
import { useState } from "react";
import { Toaster } from "sonner";
import { BrowserRouter, Router, Route, Routes } from "react-router";

export function App() {
  const [page, setpage] = useState<"form" | "Interview" | "result">("form");
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"></Route>
        <Route path="/form"></Route>
        <Route path="/interview"></Route>
        <Route path="/result"></Route>
      </Routes>
    </BrowserRouter>
  );
}
