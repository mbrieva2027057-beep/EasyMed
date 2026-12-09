// cd server
// node server.js

//git add .
//git commit -m "what I did"
// git push
const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();

app.use(cors());
app.use(express.json());
    app.post("/appointments", (req, res) => {
        const {
        appointmentDate,
        notes
    } = req.body;
        db.query(
        `INSERT INTO appointments
        (user_id, appointment_date, notes)
        VALUES (?, ?, ?)`,
        [1, appointmentDate, notes],
        (err, result) => {
            if (err) {
            console.log(err);
            return res.status(500).send("Database Error");
            }
            console.log("APPOINTMENT CREATED");
            res.send("Appointment Created");
        }
    );
});

app.post("/Login", (req, res) => {

    const { email, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE email = ?",
        [email],
        (err, results) => {

            if (err) {
                console.log(err);
                return res.status(500).send("Database Error");
            }

            if (results.length === 0) {
                return res.send("User not found");
            }

            const user = results[0];

            if (user.password === password) {
                res.json({
                    success: true,
                    physicianStatus: user.physician_status,
                    user: user
                });
            } else {
                res.send("Incorrect Password");
            }
        }
    );
});

app.post("/register", (req, res) => {
    const claimCode =
        Math.random()
        .toString(36)
        .substring(2, 8)
        .toUpperCase();
    const {
        firstName,
        lastName,
        email,
        password
    } = req.body;

    const sql = `
        INSERT INTO users (first_name, last_name, email, password, claim_code, physician_status)
        VALUES (?, ?, ?, ?, ?, false)
    `;

    db.query(
        sql,
        [firstName, lastName, email, password, claimCode],
        (err, result) => {

            if (err) {
                console.log("Registration Error:", err);
                return res.status(500).send("Database Error");
            }

            console.log("User registered successfully!");

        }
    );
    res.json({claimCode: claimCode
});
});
app.get("/appointments", (req, res) => {

    db.query(
        "SELECT * FROM appointments",
        (err, results) => {

            if (err) {
                console.log(err);
                return res.status(500).send("Database Error");
            }

            res.json(results);
        }
    );

});
app.get("/physicians", (req, res) => {
     
    db.query(
        "SELECT * FROM physicians",
        (err, results) => {
         
            if (err) {
                console.log(err);
                return res.status(500).send("Database Error");
            }
         
        res.json(results);
        }
    );
     
});
    app.post("/physician-register", (req, res) => {
        const claimCode =
            Math.random()
            .toString(36)
            .substring(2, 8)
            .toUpperCase();
        const {
            firstName,
            lastName,
            email,
            password,
            phoneNumber,
            address,
            specialty,
            officeName
        } = req.body;
         
        db.query(
            `INSERT INTO users
            (
            first_name,
            last_name,
            email,
            password,
            physician_status,
            claim_code
            )
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
                firstName,
                lastName,
                email,
                password,
                true,
                claimCode
            ],
             
            (err, result) => {
                 
                if (err) {
                    console.log(err);
                    return res.status(500).send(
                        "User Insert Error"
                    );
                }
                const userId = result.insertId;
 
                db.query(
                    `INSERT INTO physicians
                    (
                    user_id,
                    phone,
                    address,
                    specialty,
                    officeName
                    )
                    VALUES (?, ?, ?, ?, ?)`,
                    [
                        userId,
                        phoneNumber,
                        address,
                        specialty,
                        officeName
                    ],
                     
                    (err, result) => {
                         
                        if (err) {
                            console.log(err);
                            return res.status(500).send(
                                "Physician Insert Error"
                            );
                        }
                         
                        res.send(
                            "Physician Registered"
                        );
                    }
                );
            }
        );
         
});
app.post("/profile", (req, res) => {

    const { email } = req.body;

    db.query(
        `SELECT *
         FROM users
         WHERE email = ?`,
        [email],

        (err, userResults) => {

            if (err) {
                return res.status(500)
                    .send("Database Error");
            }

            if (userResults.length === 0) {
                return res.status(404)
                    .send("User Not Found");
            }

            const user = userResults[0];

            if (!user.physician_status) {
                return res.json(user);
            }

            db.query(
                `SELECT *
                 FROM physicians
                 WHERE user_id = ?`,
                [user.user_id],

                (err, physicianResults) => {

                    if (err) {
                        return res.status(500)
                            .send("Database Error");
                    }

                    res.json({
                        ...user,
                        physician:
                            physicianResults[0]
                    });
                }
            );
        }
    );
});
app.listen(5000, () => {
    console.log("Server running on port 5000");
});