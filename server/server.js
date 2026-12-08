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
                res.send("Login Successful");
            } else {
                res.send("Incorrect Password");
            }
        }
    );
});

app.post("/register", (req, res) => {

    const {
        firstName,
        lastName,
        email,
        password
    } = req.body;

    const sql = `
        INSERT INTO users (first_name, last_name, email, password)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [firstName, lastName, email, password],
        (err, result) => {

            if (err) {
                console.log("Registration Error:", err);
                return res.status(500).send("Database Error");
            }

            console.log("User registered successfully!");

            res.status(201).send("Registration Successful");
        }
    );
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
         
        const {
            firstName,
            lastName,
            email,
            password,
            phoneNumber,
            address,
            specialty
        } = req.body;
         
        db.query(
            `INSERT INTO users
            (
            first_name,
            last_name,
            email,
            password,
            physician_status
            )
            VALUES (?, ?, ?, ?, ?)`,
            [
                firstName,
                lastName,
                email,
                password,
                true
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
                    specialty
                    )
                    VALUES (?, ?, ?, ?)`,
                    [
                        userId,
                        phoneNumber,
                        address,
                        specialty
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
app.listen(5000, () => {
    console.log("Server running on port 5000");
});