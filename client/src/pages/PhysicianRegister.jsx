import { useState } from "react";


function PhysicianRegister({goToLogin}) {

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [address, setAddress] = useState("");
    const [specialty, setSpecialty] = useState("");
    const [officeName, setOfficeName] = useState("");
    const handleRegister = async () => {
        console.log("BUTTON CLICKED");

        const userData = {
            firstName,
            lastName,
            email,
            password,
            phoneNumber,
            address,
            specialty,
            officeName
    };

        const response = await fetch(
            "http://localhost:5000/physician-register",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(userData)
            }
        );

        console.log("Sent");    
        const result = await response.text();
        console.log(result);

        if (response.ok) {
            goToLogin();
        }
    }
    return (
        <div>
        <h1>Welcome</h1>

        <input
            type="text"
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
        />

        <br />
        <br />

        <input
            type="text"
            placeholder="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
        />

        <br />
        <br />


        <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
        />

        <br />
        <br />

        <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
        />

        <br />
        <br />


        <input
            type="phoneNumber"
            placeholder="Phone Number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
        />

        <br />
        <br />


        <input
            type="text"
            placeholder="Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
        />

        <br />
        <br />

        <input
            type="text"
            placeholder="Specialty"
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
        />


        <br />
        <br />

        <input
        type="text"
        placeholder="Office Name"
        value={officeName}
        onChange={(e) => setOfficeName(e.target.value)}
        />


        <br />
        <br />

        <button onClick={handleRegister}>
            Register
        </button>
        <br />
    <br />
    <p>Already have an account?</p>
    <button onClick={goToLogin}>
        Go to login
    </button>
    </div>
    );
}

export default PhysicianRegister;
