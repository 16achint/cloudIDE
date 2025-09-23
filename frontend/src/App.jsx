import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import IDE from "./pages/IDE";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/auth/ProtectedRoute.jsx";
import Signup from "./pages/Signup.jsx";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected routes */}
        <Route
          path="/dashboard"
          element={
            // <ProtectedRoute>
            <Dashboard />
            // </ProtectedRoute>
          }
        />
        <Route
          path="/ide"
          element={
            // <ProtectedRoute>
            <IDE />
            // </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;

// import VSCodeFileExplorer from "./components/common/VSCodeFileExplorer";
// import TerminalComponent from "./components/common/TerminalComponent";

// export default function App() {
//   return (
//     <div style={{ height: '100vh', width: '100vw' }}>
//       {/* <TerminalComponent sessionId="user-123" /> */}
//     </div>
//   );
// }
