// src/router/AppRouter.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LangProvider from "../i18n/LangProvider";
import App from "../App";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <LangProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/pl" replace />} />
          <Route path="/pl/*" element={<App />} />
          <Route path="/en/*" element={<App />} />
          <Route path="*" element={<Navigate to="/pl" replace />} />
        </Routes>
      </LangProvider>
    </BrowserRouter>
  );
}
