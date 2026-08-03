import React, { useState } from "react";
import { useTeam } from "../context/TeamContext";
import "../styles/attendance.css";
import { ArrowLeftRight, Clock, MapPin, Search } from "lucide-react";

export default function Attendance() {
  const { teamMembers } = useTeam();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredMembers = teamMembers?.filter((member) =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-wrapper attendance-page">
      <header className="page-header">
        <div className="header-lhs">
          <h1>Attendance Management</h1>
          <p>Real-time clock-in/out logs and geofencing.</p>
        </div>
        <div className="header-actions">
          <button className="primary-btn">
            <MapPin size={18} /> Geofence Settings
          </button>
        </div>
      </header>

      <div className="attendance-grid">
        <div className="attendance-main-card">
          <div className="card-header">
            <h3>Today's Summary</h3>
            <div className="search-bar-wrapper">
              <Search size={18} className="search-icon" />
              <input
                type="text"
                placeholder="Search team..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="members-scroll-area">
            {filteredMembers?.length === 0 && (
              <p className="no-results">No team members found.</p>
            )}
            {filteredMembers?.map((member) => (
              <div key={member.id} className="member-log-item">
                <div className="member-info">
                  <div className="avatar-small">
                    {member.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <span className="member-name">{member.name}</span>
                    <span className="member-role">{member.role}</span>
                  </div>
                </div>
                <div className="log-times">
                  <div className="log-time-block">
                    <Clock size={16} />
                    <div>
                      <span className="label">Clock In</span>
                      <span className="value">09:02 AM</span>
                    </div>
                  </div>
                  <ArrowLeftRight size={16} className="divider-icon" />
                  <div className="log-time-block">
                    <Clock size={16} />
                    <div>
                      <span className="label">Clock Out</span>
                      <span className="value Pending">--:-- --</span>
                    </div>
                  </div>
                </div>
                <div className="status-badge On-Time">On-Time</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}