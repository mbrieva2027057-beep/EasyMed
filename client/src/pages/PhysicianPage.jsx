import { useState, useEffect } from "react";
 
function PhysicianPage({ setPage }) {
    const [physicians, setPhysicians] = useState([]);
     
    useEffect(() => {
        fetch("http://localhost:5000/physicians")
        .then((response) => response.json())
        .then((data) => setPhysicians(data))
        .catch((error) => console.log(error));
    }, []);
     
    return (
        <div>
        <h1>Physicians Directory</h1>
         
        <button onClick={() => setPage("home")}>
        Back
        </button>
         
        <hr />
         
        {physicians.map((physician) => (
                <div key={physician.physician_id}>
                <h3>{physician.name}</h3>
                 
                <p>
                <strong>Specialty:</strong> {physician.specialty}
                </p>
                 
                <p>
                <strong>Phone:</strong> {physician.phone}
                </p>
                 
                <hr />
                </div>
        ))}
        </div>
    );
}
 
export default PhysicianPage;