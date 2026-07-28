import React from 'react';

export default function AppraisalFree({ data }) {
  const company = data?.companyName || "LaunchOS Corporation";
  const name = data?.fullName || "[Employee Name]";
  const updatedCtc = data?.ctc || "[Revised CTC]";
  const effectiveDate = data?.startDate || "[Effective Date]";

  return (
    <div style={{ background: '#ffffff', padding: '30px', fontFamily: 'sans-serif', color: '#334155', fontSize: '14px', lineHeight: '1.5' }}>
      <h3 style={{ borderBottom: '1px solid #cbd5e1', paddingBottom: '8px', color: '#1e293b' }}>Salary Revision Letter</h3>
      <p>To: {name}</p>
      <p>We are writing to inform you that your compensation has been revised to <strong>{updatedCtc}</strong> per year.</p>
      <p>This increment is effective starting from <strong>{effectiveDate}</strong> based on performance parameters at {company}.</p>
      <p style={{ marginTop: '40px', color: '#64748b', fontSize: '12px' }}>Issued by Management Team</p>
    </div>
  );
}