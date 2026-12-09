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

app.post("/appointments/list", (req, res) => {

    const { userId } = req.body;

    db.query(
        `SELECT *
         FROM appointments
         WHERE user_id = ?`,
        [userId],

        (err, results) => {

            if (err) {
                return res.status(500)
                    .send("Database Error");
            }

            res.json(results);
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
app.post("/appointments", (req, res) => {

    const {
        userId,
        appointmentDate,
        appointmentTime,
        physicianEmail,
        notes
    } = req.body;

    db.query(
        `SELECT *
         FROM appointments
         WHERE physician_email = ?
         AND appointment_date = ?
         AND appointment_time = ?`,
        [
            physicianEmail,
            appointmentDate,
            appointmentTime
        ],

        (err, results) => {

            if (err) {
                console.log(err);
                return res.status(500)
                    .send("Database Error");
            }

            if (results.length > 0) {
                return res.send(
                    "Appointment Time Taken"
                );
            }

            db.query(
                `INSERT INTO appointments
                (
                    user_id,
                    appointment_date,
                    appointment_time,
                    physician_email,
                    notes
                )
                VALUES (?, ?, ?, ?, ?)`,
                [
                    userId,
                    appointmentDate,
                    appointmentTime,
                    physicianEmail,
                    notes
                ],

                (err, result) => {

                    if (err) {
                        console.log(err);
                        return res.status(500)
                            .send("Database Error");
                    }

                    res.send(
                        "Appointment Created"
                    );
                }
            );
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
app.post("/bills", (req, res) => {

    const {
        userEmail,
        physicianEmail,
        amount,
        dueDate,
        info
    } = req.body;

    db.query(
        `INSERT INTO bills
        (
            user_email,
            physician_email,
            amount,
            due_date,
            info
        )
        VALUES (?, ?, ?, ?, ?)`,
        [
            userEmail,
            physicianEmail,
            amount,
            dueDate,
            info
        ],

        (err, result) => {

            if (err) {
                console.log(err);
                return res
                    .status(500)
                    .send("Database Error");
            }

            res.send("Bill Created");
        }
    );
});
app.post("/user-bills", (req, res) => {

    const { email } = req.body;

    db.query(
        `SELECT *
         FROM bills
         WHERE user_email = ?`,
        [email],

        (err, results) => {

            if (err) {
                return res.status(500)
                    .send("Database Error");
            }

            res.json(results);
        }
    );
});
app.post("/my-patients", (req, res) => {

    const { physicianUserId } = req.body;

    db.query(
        `SELECT *
         FROM patient_physician pp
         JOIN users u
         ON pp.user_id = u.user_id
         JOIN physicians p
         ON pp.physician_id = p.physician_id
         WHERE p.user_id = ?`,
        [physicianUserId],

        (err, results) => {

            if (err) {
                return res.status(500)
                    .send("Database Error");
            }

            res.json(results);
        }
    );
});
app.post("/claim-patient", (req, res) => {

    const {
        claimCode,
        physicianUserId
    } = req.body;

    db.query(
        `SELECT *
         FROM users
         WHERE claim_code = ?`,
        [claimCode],

        (err, users) => {

            if (err) {
                return res.status(500)
                    .send("Database Error");
            }

            if (users.length === 0) {
                return res.status(404)
                    .send("Patient Not Found");
            }

            const patient =
                users[0];

            db.query(
                `SELECT *
                 FROM physicians
                 WHERE user_id = ?`,
                [physicianUserId],

                (err, physicians) => {

                    if (err) {
                        return res.status(500)
                            .send("Database Error");
                    }

                    const physician =
                        physicians[0];

                    db.query(
                        `INSERT INTO patient_physician
                        (
                            user_id,
                            physician_id
                        )
                        VALUES (?, ?)`,
                        [
                            patient.user_id,
                            physician.physician_id
                        ],

                        (err) => {

                            if (err) {
                                return res
                                    .status(500)
                                    .send(
                                        "Database Error"
                                    );
                            }

                            res.json(
                                patient
                            );
                        }
                    );
                }
            );
        }
    );
});
app.post("/my-physicians", (req, res) => {

    const { userId } = req.body;

    db.query(
        `SELECT *
         FROM patient_physician pp
         JOIN physicians p
         ON pp.physician_id = p.physician_id
         WHERE pp.user_id = ?`,
        [userId],

        (err, results) => {

            if (err) {
                return res.status(500)
                    .send("Database Error");
            }

            res.json(results);
        }
    );
});
app.post("/my-physicians", (req, res) => {
    const { userId } = req.body;

    db.query(
        `SELECT p.physician_id,
                p.phone,
                p.address,
                p.specialty,
                p.officeName,
                u.first_name,
                u.last_name,
                u.email
         FROM patient_physician pp
         JOIN physicians p ON pp.physician_id = p.physician_id
         JOIN users u ON p.user_id = u.user_id
         WHERE pp.user_id = ?`,
        [userId],
        (err, results) => {
            if (err) {
                console.log(err);
                return res.status(500).send("Database Error");
            }
            res.json(results);
        }
    );
});
app.listen(5000, () => {
    console.log("Server running on port 5000");
});