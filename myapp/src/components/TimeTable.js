import React from "react";

function TimeTable() {
  const timetable = {
    Monday: ["Math", "English", "Science"],
    Tuesday: ["Physics", "Chemistry", "Games"],
    Wednesday: ["Math", "Computer", "Biology"],
    Thursday: ["History", "English", "Art"],
    Friday: ["Math", "Physics", "Sports"],
  };

  const timings = ["9:00 AM", "10:00 AM", "11:00 AM"];

  return (
    <div className="timetable-container">
      <h1>📚 Weekly Time Table</h1>
      <table className="timetable">
        <thead>
          <tr>
            <th>Day</th>
            {timings.map((time, index) => (
              <th key={index}>{time}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Object.entries(timetable).map(([day, subjects]) => (
            <tr key={day}>
              <td>{day}</td>
              {subjects.map((sub, index) => (
                <td key={index}>{sub}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TimeTable;
