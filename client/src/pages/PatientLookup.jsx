import { useState, useEffect } from "react";

function PatientLookup({ setPage, user }) {
    const [claimCode, setClaimCode] = useState("");
    const [patients, setPatients] = useState([]);
    const [message, setMessage] = useState("");

    const loadPatients = () => {
        fetch("http://localhost:5000/my-patients", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ physicianUserId: user.user_id })
        })
            .then((response) => response.json())
            .then((data) => setPatients(data))
            .catch((error) => console.log(error));
    };

    useEffect(() => {
        loadPatients();
    }, []);

    const handleSearch = async () => {
        setMessage("");

        const response = await fetch("http://localhost:5000/claim-patient", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                claimCode: claimCode.trim().toUpperCase(),
                physicianUserId: user.user_id
            })
        });

        if (!response.ok) {
            setMessage(await response.text());
            return;
        }

        setMessage("Patient added!");
        setClaimCode("");
        loadPatients();
    };

    return (
        <div>
            <h1>Patients</h1>

            <input
                type="text"
                placeholder="Claim Code"
                value={claimCode}
                onChange={(e) => setClaimCode(e.target.value)}
            />
            <button onClick={handleSearch}>Add Patient</button>

            {message && <p>{message}</p>}

            <hr />

            {patients.length === 0 && <p>No patients yet.</p>}

            {patients.map((p) => (
                <div key={p.user_id}>
                    <h3>{p.first_name} {p.last_name}</h3>
                    <p>{p.email}</p>
                    <hr />
                </div>
            ))}

            <button onClick={() => setPage("home")}>Back</button>
        </div>
    );
}

export default PatientLookup;