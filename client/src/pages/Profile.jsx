import { useState, useEffect } from "react";

function Profile({
    setPage,
    userEmail
}) {

    const [profile, setProfile] =
        useState(null);

    useEffect(() => {

        fetch(
            "http://localhost:5000/profile",
            {
                method: "POST",
                headers: {
                    "Content-Type":
                        "application/json"
                },
                body: JSON.stringify({
                    email: userEmail
                })
            }
        )
            .then((response) =>
                response.json()
            )
            .then((data) =>
                setProfile(data)
            );

    }, []);

    if (!profile) {
        return <p>Loading...</p>;
    }

    return (
        <div>

            <h1>Profile</h1>

            <p>Name: {profile.first_name}</p>
            <p>Email: {profile.email}</p>
            <p>Claim Code: {profile.claim_code}</p>
            <p>
                Account Type:

                {profile.physician_status
                    ? " Physician"
                    : " Patient"}
            </p>

            {profile.physician_status &&
                profile.physician && (

                <>

                    <hr />

                    <h2>
                        Physician Information
                    </h2>

                    <p>
                        Phone:
                        {profile.physician.phone}
                    </p>

                    <p>
                        Office:
                        {profile.physician.officeName}
                    </p>

                    <p>
                        Address:
                        {profile.physician.address}
                    </p>

                    <p>
                        Specialty:
                        {profile.physician.specialty}
                    </p>

                </>
            )}

            <button
                onClick={() =>
                    setPage("home")
                }
            >
                Back
            </button>

        </div>
    );
}

export default Profile;