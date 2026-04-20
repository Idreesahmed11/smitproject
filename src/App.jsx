import { useState } from "react";
import Login from "./components/Login";
import SmitDashboard from "./components/SmitDashboard";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return isLoggedIn 
    ? <SmitDashboard onLogout={() => setIsLoggedIn(false)} />
    : <Login onLogin={() => setIsLoggedIn(true)} />;
}
