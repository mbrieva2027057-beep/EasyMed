// cd client
// npm run dev
import { useState } from "react";
 
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Calendar from "./pages/Calendar";
import PhysicianRegister from "./pages/PhysicianRegister";
 
function App() {
   
  const [loggedIn, setLoggedIn] = useState(false);
  const [authPage, setAuthPage] = useState("login");
  const [page, setPage] = useState("home");
   
if (!loggedIn) {
   
  if (authPage === "login") {
    return (
      <Login
      setLoggedIn={setLoggedIn}
      goToRegister={() => setAuthPage("register")}
      />
    );
  }
   
  if (authPage === "register") {
    return (
      <Register
        goToLogin={() => setAuthPage("login")}
        goToPhysicianRegister={() =>
          setAuthPage("physician")
        }
      />
    );
  }
   
  return (
    <PhysicianRegister
    goToLogin={() => setAuthPage("login")}
    />
  );
}
   
  if (page === "calendar") {
    return (
    <Calendar
    setPage={setPage}
    />
    );
  }
   
    return (
    <Home
    setPage={setPage}
    setLoggedIn={setLoggedIn}
    />
  );
}
 
export default App;