import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import MLAs from "../pages/MLAs";
import MLADetail from "../pages/MLADetail";
import NotFound from "../pages/NotFound";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/mlas" element={<MLAs />} />
      <Route path="/mlas/:id" element={<MLADetail />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}