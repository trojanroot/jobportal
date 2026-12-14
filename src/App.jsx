import Layout from "./layout/Layout";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/home/Home";
import Job from "./pages/jobs/Jobs";
import Companies from "./pages/companies/Companies";
import About from "./pages/aboutus/About";
import CareerTip from "./pages/careertip/CareerTip";
import Login from "./pages/login/Login";
import Signup from "./pages/signup/Signup";
import Apply from "./pages/apply/Apply";
import UnderConstruction from "./pages/underConstruction/underConstruction";
import Hospital from "./pages/Hospital/HospitalDepartment";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/jobs" element={<Job />} />
          <Route path="/companies" element={<Companies />} />
          <Route path="/about" element={<About />} />
          <Route path="/careertip" element={<CareerTip />} />
          <Route path="/underconstruction" element={<UnderConstruction />} />
          <Route path="/hospital" element={<Hospital />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/apply" element={<Apply />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
