import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/globals.css";
import { BrowserRouter } from "react-router-dom";

console.log("main.tsx loaded");

const el = document.getElementById("root");
if (!el) {
  // jika root tidak ada, tulis pesan ke DOM supaya kelihatan
  document.body.innerHTML = "<pre style='color:red;padding:16px'>ERROR: #root element not found. Check index.html</pre>";
  throw new Error("root element not found");
}
console.log("found #root element:", el);

createRoot(el).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);