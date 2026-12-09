// cd client
// npm run dev
import { useState } from "react";
 
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Calendar from "./pages/Calendar";
import PhysicianRegister from "./pages/PhysicianRegister";
import Profile from "./pages/Profile";
import PhysiciansPage from "./pages/PhysicianPage";
import PatientLookup from "./pages/PatientLookup";

function App() {
   
  const [loggedIn, setLoggedIn] = useState(false);
  const [authPage, setAuthPage] = useState("login");
  const [page, setPage] = useState("home");
  const [isPhysician, setIsPhysician] = useState(false);
  const [user, setUser] = useState(null);

if (!loggedIn) {
   
  if (authPage === "login") {
    return (
      <Login
        setLoggedIn={setLoggedIn}
        setIsPhysician={setIsPhysician}
        setUser={setUser}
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
    user={user}
  />
    );
  }
  if (page === "profile") {
    return (
    <Profile
    setPage={setPage}
    userEmail={user?.email}
/>

);
}
if (page === "PhysicianPage") {
  return (
    <PhysiciansPage
      setPage={setPage}
      user={user}
    />
  );
}

if (page === "PatientLookup") {
  return (
    <PatientLookup
      setPage={setPage}
      user={user}
    />
  );
}
   
    return (
    <Home
    user={user}
    isPhysician={isPhysician}
    setPage={setPage}
    setLoggedIn={setLoggedIn}
/>
  );
}
 
export default App;