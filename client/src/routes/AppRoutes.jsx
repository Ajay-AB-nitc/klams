import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import MLAs from "../pages/MLAs";
import NotFound from "../pages/NotFound";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/mlas" element={<MLAs />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}