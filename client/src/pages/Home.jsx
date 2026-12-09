import "./Home.css";
function Home({
    user,
    setPage,
    setLoggedIn,
    isPhysician
}) {
    return (
        <div className="dashboard">
         
        <h1>EasyMed Dashboard</h1>
         
        <div className="tile-container">
         
        <div className="tile"
          onClick={() => setPage("calendar")}
        >
          <h2>Calendar</h2>
          <p>Manage appointments</p>
        </div>
         
        <div className="tile">
          
          <h2>
            {isPhysician ? "Patients" : "Physicians"}
          </h2>
           
          <p>
            {isPhysician
              ? "View patient information"
              : "View physician information"
            }
          </p>

        </div>
          
        <div
          className="tile"
          onClick={() => setPage("profile")}
        >
          <h2>Profile</h2>
          <p>Account Information</p>
        </div>
        <button onClick={() => setLoggedIn(false)}>
          Logout
        </button>
        <p>{user?.email}</p>
        </div>
         
        </div>
    );
}
 
export default Home;