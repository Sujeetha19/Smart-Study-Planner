import { useState, useEffect, useRef } from "react";
import "./App.css";
import Login from "./Login";
import Register from "./Register";

const API = "http://localhost:5000/api";

function App() {
  const [user, setUser] = useState(() => {
  const savedUser = localStorage.getItem("studyPlannerUser");
  return savedUser ? JSON.parse(savedUser) : null;
});

  const [showRegister, setShowRegister] = useState(false);

  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [date, setDate] = useState("");
  const [duration, setDuration] = useState("");
  const [reminder, setReminder] = useState("");
  const [sessions, setSessions] = useState([]);
  const notifiedSessions = useRef(new Set());


  useEffect(() => {
  const interval = setInterval(() => {
    const now = new Date();

    sessions.forEach((session) => {
      const sessionDate = new Date(session.studyDate);
      const [hours, minutes] = session.reminderTime.split(":");

      sessionDate.setHours(Number(hours), Number(minutes), 0, 0);

      const reminderKey = `${session._id}-${session.reminderTime}`;

if (
  session.status === "Pending" &&
  now.getTime() >= sessionDate.getTime() &&
  now.getTime() < sessionDate.getTime() + 60000 &&
  !notifiedSessions.current.has(reminderKey)
) {
  notifiedSessions.current.add(reminderKey);

  alert(`Reminder: Time to study ${session.subject} - ${session.topic}`);
}
    });
  }, 30000);

  return () => clearInterval(interval);
}, [sessions]);

  function handleLogin(userData) {
  localStorage.setItem(
    "studyPlannerUser",
    JSON.stringify(userData)
  );

  setUser(userData);
}


  // Load sessions from MongoDB
  async function loadSessions() {
    if (!user) return;

    try {
      const response = await fetch(
        `${API}/sessions/all/${user.id}`
      );

      const data = await response.json();

      if (response.ok) {
        setSessions(data);
      } else {
        alert(data.message || "Unable to load sessions");
      }
    } catch (error) {
      alert("Unable to connect to server");
    }
  }

  useEffect(() => {
    if (user) {
      loadSessions();
    }
  }, [user]);

  // Add Study Session
  async function addSession(e) {
    e.preventDefault();

    if (!subject || !topic || !date || !duration || !reminder) {
      alert("Please fill all fields!");
      return;
    }

    try {
      const response = await fetch(`${API}/sessions/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          subject,
          topic,
          studyDate: date,
          duration: Number(duration),
          reminderTime: reminder,
          userId: user.id
        })
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Unable to add session");
        return;
      }

      alert("Study Session Added Successfully!");

      setSubject("");
      setTopic("");
      setDate("");
      setDuration("");
      setReminder("");

      loadSessions();
    } catch (error) {
      alert("Server connection failed");
    }
  }

  // Edit Study Session
  async function editSession(session) {
    const newSubject = prompt("Enter Subject:", session.subject);
    if (newSubject === null) return;

    const newTopic = prompt("Enter Topic:", session.topic);
    if (newTopic === null) return;

    const newDate = prompt(
      "Enter Date (YYYY-MM-DD):",
      new Date(session.studyDate).toISOString().slice(0, 10)
    );
    if (newDate === null) return;

    const newDuration = prompt("Enter Duration:", session.duration);
    if (newDuration === null) return;

    const newReminder = prompt(
      "Enter Reminder (HH:MM):",
      session.reminderTime
    );
    if (newReminder === null) return;

    try {
      const response = await fetch(
        `${API}/sessions/update/${session._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            subject: newSubject,
            topic: newTopic,
            studyDate: newDate,
            duration: Number(newDuration),
            reminderTime: newReminder
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Update failed");
        return;
      }

      alert("Session Updated Successfully!");
      loadSessions();
    } catch (error) {
      alert("Unable to update session");
    }
  }

  // Change Status
  async function toggleStatus(session) {
    const newStatus =
      session.status === "Pending" ? "Completed" : "Pending";

    try {
      const response = await fetch(
        `${API}/sessions/update/${session._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            status: newStatus
          })
        }
      );

      if (!response.ok) {
        alert("Unable to update status");
        return;
      }

      loadSessions();
    } catch (error) {
      alert("Server connection failed");
    }
  }

  // Delete Session
  async function deleteSession(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this session?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `${API}/sessions/delete/${id}`,
        {
          method: "DELETE"
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Delete failed");
        return;
      }

      alert("Session Deleted Successfully!");
      loadSessions();
    } catch (error) {
      alert("Unable to delete session");
    }
  }

  // Login screen
  if (!user) {
    return showRegister ? (
      <Register onShowLogin={() => setShowRegister(false)} />
    ) : (
      <Login
        onLogin={handleLogin}
        onShowRegister={() => setShowRegister(true)}
      />
    );
  }

  const totalSessions = sessions.length;
  
  


  const completedSessions = sessions.filter(
    (s) => s.status === "Completed"
  ).length;
  const completionPercentage =
  totalSessions === 0
    ? 0
    : Math.round((completedSessions / totalSessions) * 100);


  const pendingSessions = sessions.filter(
    (s) => s.status === "Pending"
  ).length;

  const totalMinutes = sessions
    .filter((s) => s.status === "Completed")
    .reduce((total, s) => total + Number(s.duration), 0);

  const todayDate = new Date().toLocaleDateString("en-CA");

  const todaySessions = sessions.filter(
    (s) =>
      new Date(s.studyDate).toISOString().slice(0, 10) === todayDate
  );

  return (
    <div className="app">
      <h1>📚 Smart Study Planner</h1>
      <p>Plan your studies. Achieve your goals!</p>

      <h3>Welcome, {user.name}!</h3>
      <button
  onClick={() => {
    localStorage.removeItem("studyPlannerUser");
    setUser(null);
  }}
>
  Logout
</button>


      <div className="dashboard">
        <h2>📊 My Dashboard</h2>
        <p>Total Sessions: {totalSessions}</p>
        <p>Completed Sessions: {completedSessions}</p>
        <p>Pending Sessions: {pendingSessions}</p>
        <p>Total Study Minutes: {totalMinutes}</p>
        <p>Study Progress: {completionPercentage}%</p>

      </div>

      <div className="planner">
        <h2>Add Study Session</h2>

        <form onSubmit={addSession}>
          <input
            placeholder="Enter Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />

          <input
            placeholder="Enter Topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <input
            type="number"
            placeholder="Duration (minutes)"
            min="1"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          />

          <input
            type="time"
            value={reminder}
            onChange={(e) => setReminder(e.target.value)}
          />

          <button type="submit">Add Session</button>
        </form>

        <h2>📅 Today's Sessions</h2>

        {todaySessions.length === 0 ? (
          <p>No sessions planned for today.</p>
        ) : (
          todaySessions.map((session) => (
            <div className="session-card" key={session._id}>
              <h3>{session.subject}</h3>
              <p>Topic: {session.topic}</p>
              <p>Duration: {session.duration} minutes</p>
              <p>Reminder: {session.reminderTime}</p>
              <p>Status: {session.status}</p>
            </div>
          ))
        )}

        <h2>My Study Sessions</h2>

        {sessions.length === 0 ? (
          <p>No study sessions added yet.</p>
        ) : (
          sessions.map((session) => (
            <div className="session-card" key={session._id}>
              <h3>{session.subject}</h3>
              <p>Topic: {session.topic}</p>
              <p>
                Date: {new Date(session.studyDate).toISOString().slice(0, 10)}
              </p>
              <p>Duration: {session.duration} minutes</p>
              <p>Reminder: {session.reminderTime}</p>
              <p>Status: {session.status}</p>

              <button
                type="button"
                onClick={() => toggleStatus(session)}
              >
                {session.status === "Pending"
                  ? "Mark as Completed"
                  : "Mark as Pending"}
              </button>

              <button
                type="button"
                onClick={() => editSession(session)}
              >
                Edit
              </button>

              <button
                type="button"
                onClick={() => deleteSession(session._id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;


