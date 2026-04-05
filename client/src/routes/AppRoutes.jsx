import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import MLAs from "../pages/MLAs";
import MLADetail from "../pages/MLADetail";
import Elections from "../pages/Elections";
import ElectionDetail from "../pages/ElectionDetail";
import DataViewer from "../pages/DataViewer";
import Governments from "../pages/Governments";
import GovernmentDetail from "../pages/GovernmentDetail";
import Constituencies from "../pages/Constituencies";
import ConstituencyDetail from "../pages/ConstituencyDetail";
import NotFound from "../pages/NotFound";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/mlas" element={<MLAs />} />
      <Route path="/mlas/:id" element={<MLADetail />} />
      <Route path="/elections" element={<Elections />} />
      <Route path="/elections/:id" element={<ElectionDetail />} />
      <Route path="/governments" element={<Governments />} />
      <Route path="/governments/:id" element={<GovernmentDetail />} />
      <Route path="/constituencies" element={<Constituencies />} />
      <Route path="/constituencies/:id" element={<ConstituencyDetail />} />
      <Route path="/data/:entity" element={<DataViewer />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}