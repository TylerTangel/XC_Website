import "./css/App.css";
import Login from "./pages/Login";
import Student from "./pages/Student";
import Admin from "./pages/Admin";
import Signup from "./pages/Signup";
import { Routes, Route, useLocation } from "react-router-dom";

function App() {
  const location = useLocation();
  const firstName = location.state?.firstName;

  return (
    <div>
      <header>
        <h1>
          <img id='logo' src='/images/ScotsLogo.png' alt='Maryville Scots Logo'/>
          XC Schedule Form
        </h1>
        <div id="welcome-header">
        {firstName && <h2>Welcome, {firstName}!</h2>}
        </div>
      </header>
      <main className="main-content">
          <Routes>
            <Route path="/" element={<Login></Login>} />
            <Route path="/student" element={<Student></Student>} />
            <Route path="/admin" element={<Admin></Admin>} />
            <Route path="/signup" element={<Signup></Signup>} />
          </Routes>
      </main>
    </div>
  );
}

export default App;

