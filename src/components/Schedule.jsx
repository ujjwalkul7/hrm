import React, { useContext, useState } from "react";
import { TeamContext } from "../context/TeamContext";

const Schedule = () => {
  const { members } = useContext(TeamContext);

  const [selectedParticipants, setSelectedParticipants] = useState([]);

  const handleSelect = (e) => {
    const selectedEmail = e.target.value;

    const selectedMember = members.find(
      (m) => m.email === selectedEmail
    );

    // avoid duplicates
    if (
      selectedMember &&
      !selectedParticipants.some((p) => p.email === selectedEmail)
    ) {
      setSelectedParticipants([...selectedParticipants, selectedMember]);
    }
  };

  const removeParticipant = (email) => {
    setSelectedParticipants(
      selectedParticipants.filter((p) => p.email !== email)
    );
  };

  return (
    <div className="schedule-box">
      <h3>Schedule Huddle</h3>

      {/* Dropdown */}
      <select onChange={handleSelect} defaultValue="">
        <option value="" disabled>
          Add participants
        </option>

        {members.map((m) => (
          <option key={m.id} value={m.email}>
            {m.name} ({m.role}) - {m.email}
          </option>
        ))}
      </select>

      {/* Selected Participants */}
      <div className="participants-list">
        {selectedParticipants.map((p) => (
          <div key={p.id} className="participant-item">
            <span>
              {p.name} ({p.role})
            </span>

            <span className="email">{p.email}</span>

            <button
              className="remove-btn"
              onClick={() => removeParticipant(p.email)}
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Schedule;