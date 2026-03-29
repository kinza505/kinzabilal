import { Routes, Route, Navigate } from "react-router-dom";
import './App.css';
import Navbar from './context/Navbar.jsx';
import Whatsapp from './components/Whatsapp.jsx';
import Home from "./Pages/Home.jsx";
import Footer from "./context/Footer.jsx";

// Layout Wrapper
const LayoutWithNavAndFooter = ({ children }) => {
  return (
    <div className="bg-[#0a0a0a] min-h-screen selection:bg-indigo-500 selection:text-white">
      <Navbar />
      {children}
      <Whatsapp />
      <Footer />
    </div>
  );
};

function App() {
  return (
    <Routes>
      {/* Home Route: Is ek hi route mein Hero aur About dono honge */}
      <Route 
        path="/" 
        element={
          <LayoutWithNavAndFooter>
            <Home />
          </LayoutWithNavAndFooter>
        } 
      />

      {/* Redirect /home to / for consistency */}
      <Route path="/home" element={<Navigate to="/" />} />
      
      {/* Agar aapko future mein koi bilkul alag page banana ho (e.g. Blog) to yahan add hoga */}
    </Routes>
  );
}

export default App;