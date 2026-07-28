import {
  FileText,
  Award,
  BadgeCheck,
  Shield,
  TrendingUp,
  LogOut,
} from "lucide-react";

import "../styles/card-fix.css";

// Icon mapping
const iconMap = {
  "Offer letter": <FileText size={20} />,
  "Completion certificate": <Award size={20} />,
  "Letter of recommendation": <BadgeCheck size={20} />,
  "NDA agreement": <Shield size={20} />,
  "Appraisal letter": <TrendingUp size={20} />,
  "Relieving letter": <LogOut size={20} />,
};

// Color mapping
const colorMap = {
  "Offer letter": "blue",
  "Completion certificate": "green",
  "Letter of recommendation": "pink",
  "NDA agreement": "orange",
  "Appraisal letter": "blue",
  "Relieving letter": "green",
};

export default function TemplateCard({ title, desc, btn }) {
  return (
    <div className="card">
      
      {/* ICON */}
      <div className={`icon ${colorMap[title]}`}>
        {iconMap[title]}
      </div>

      {/* TEXT */}
      <h3>{title}</h3>
      <p>{desc}</p>

      {/* BUTTON */}
      <button className="btn">
        {btn} <span style={{ marginLeft: "4px" }}>↗</span>
      </button>
      
    </div>
  );
}