import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import ProcessFlow from "@/pages/ProcessFlow";
import Dashboard from "@/pages/Dashboard";
import Comparison from "@/pages/Comparison";
import Simulator from "@/pages/Simulator";
import Admin from "@/pages/Admin";

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/process" element={<ProcessFlow />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/comparison" element={<Comparison />} />
          <Route path="/simulator" element={<Simulator />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Layout>
    </Router>
  );
}
