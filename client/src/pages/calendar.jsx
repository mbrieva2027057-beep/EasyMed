import { useState, useEffect } from "react";
import ReactCalendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./Calendar.css";
 
function Calendar({ setPage }) {
    const [date, setDate] = useState(new Date());
    const [appointmentDate, setAppointmentDate] = useState("");
    const [selectedAppointments, setSelectedAppointments] = useState([]);
    const [notes, setNotes] = useState("");
    const [appointments, setAppointments] = useState([]);
     
    const loadAppointments = () => {
            fetch("http://localhost:5000/appointments")
            .then((response) => response.json())
            .then((data) => setAppointments(data))
            .catch((error) => console.log(error));
    };
     
    useEffect(() => {
        loadAppointments();
        
    }, []);
     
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
         
        loadAppointments();
         
        setAppointmentDate("");
        setNotes("");
    };
     
    return (
    <div className="calendar-page">
    <h1>Appointments</h1>
     
<ReactCalendar
    onChange={(selectedDate) => {
         
        setDate(selectedDate);
        console.log("Selected Date");
        console.log(selectedDate);
         
        console.log("Appointments");
        console.log(appointments);
        const dayAppointments = appointments.filter(
        (appointment) => {
             
            const appointmentDay =
            new Date(appointment.appointment_date)
            .toISOString()
            .split("T")[0];
             
            const selectedDay =
            selectedDate
            .toISOString()
            .split("T")[0];
             
            return appointmentDay === selectedDay;
        }
        );
          
        setSelectedAppointments(dayAppointments);
    }}
     
    value={date}
     
    tileContent={({ date }) => {
     
    const hasAppointment = appointments.some(
    (appointment) =>
    appointment.appointment_date &&
    new Date(appointment.appointment_date)
    .toDateString() === date.toDateString()
    );
     
    return hasAppointment ? (
    <div className="appointment-dot"></div>
    ) : null;
    }}
/>
             
            <br />
             
        <div className="form-container">
        <input
            type="date"
            value={appointmentDate}
            onChange={(e) =>
                setAppointmentDate(e.target.value)
            }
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
         
        <button onClick={() => setPage("home")}>
            Back
        </button>
        </div>
         
        <div className="appointments-list">
     
            <h2>
                Appointments For Selected Day
            </h2>
             
            {selectedAppointments.length === 0 ? (
                <p>No appointments for this day.</p>
            ) : (
                selectedAppointments.map((appointment) => (
                    <div
                    key={appointment.appointment_id}
                    className="appointment-item"
                    >
                    <p>
                    <strong>Date:</strong>{" "}
                    {new Date(
                        appointment.appointment_date
                    ).toLocaleDateString()}
                    </p>

                    <p>
                    <strong>Notes:</strong>{" "}
                    {appointment.notes}
                    </p>
                </div>
            ))
)}
 
</div>
        </div>
    );
}
 
export default Calendar;