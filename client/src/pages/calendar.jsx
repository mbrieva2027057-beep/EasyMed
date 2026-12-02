import { useState, useEffect } from "react";
import ReactCalendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
 
function Calendar({ setPage }) {
const [appointmentDate, setAppointmentDate] = useState("");
const [notes, setNotes] = useState("");
const [appointments, setAppointments] = useState([]);
const [date, setDate] = useState(new Date());
 
const handleAppointment = async () => {
const appointmentData = {
appointmentDate,
notes,
};
 
const response = await fetch(
"http://localhost:5000/appointments",
{
method: "POST",
headers: {
"Content-Type": "application/json",
},
body: JSON.stringify(appointmentData),
}
);
 
const result = await response.text();
console.log(result);
};
 
useEffect(() => {
fetch("http://localhost:5000/appointments")
.then((response) => response.json())
.then((data) => setAppointments(data));
}, []);
 
return (
<div>
<h1>Appointments</h1>
 
<ReactCalendar
onChange={setDate}
value={date}
/>
 
<br />
 
<input
type="date"
value={appointmentDate}
onChange={(e) => setAppointmentDate(e.target.value)}
/>
 
<br />
<br />
 
<input
type="text"
placeholder="Appointment Notes"
value={notes}
onChange={(e) => setNotes(e.target.value)}
/>
 
<br />
<br />
 
<button onClick={handleAppointment}>
Add Appointment
</button>
 
<br />
<br />
 
<button onClick={() => setPage("home")}>
Back
</button>
 
<h2>Your Appointments</h2>
 
{appointments.map((appointment) => (
<div key={appointment.appointment_id}>
<p>Date: {appointment.appointment_date}</p>
<p>Notes: {appointment.notes}</p>
<hr />
</div>
))}
</div>
);
}
 
export default Calendar;