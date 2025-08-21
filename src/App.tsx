import { Route, Routes, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Home from "./pages/Home";
import About from "./pages/About";
import Portfolio from "./pages/Portfolio";
import Detail from "./pages/Detail";
import Dashboard from "./pages/Dashboard";
import { useAuth } from "./context/AuthContext"; 

function App() {
  const { isLoggedIn } = useAuth(); 

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/about" element={<About />}/>
        <Route path="/portfolio" element={<Portfolio/>} />
        <Route path="/portfolio/:id" element={<Detail/>} />
        <Route path="/login" element={<Login/>} />
        <Route
          path="/dashboard"
          element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" />}
        />
      </Routes>
    </>
  );
}

export default App;
 
