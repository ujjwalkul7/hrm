import React from 'react';

export default function RelievingFree({ data }) {
  const company = data?.companyName || "LaunchOS Corporation";
  const name = data?.fullName || "[Employee Name]";
  const end = data?.endDate || "[Last Working Date]";

  return (
    <div style={{ background: '#ffffff', padding: '30px', fontFamily: 'sans-serif', color: '#475569', fontSize: '14px', lineHeight: '1.4' }}>
      <h3 style={{ color: '#1e293b', borderBottom: '1px solid #e2e8f0', paddingBottom: '6px' }}>Relieving Letter</h3>
      <p>This is to certify that <strong>{name}</strong> has been relieved from their employment contract at {company} on <strong>{end}</strong>.</p>
      <p>All internal dues and company data properties have been fully settled and cleared.</p>
      <p style={{ marginTop: '50px' }}>Regards,<br/>HR & Operations Cell</p>
    </div>
  );
}