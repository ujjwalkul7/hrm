import React from 'react';

export default function NDAFree({ data }) {
  const company = data?.companyName || "LaunchOS Corporation";
  const partyTwo = data?.fullName || "[Participant Name]";
  const effectiveDate = data?.startDate || "[Effective Date]";

  return (
    <div style={{ background: '#ffffff', padding: '30px', fontFamily: 'Courier New, monospace', color: '#1e293b', lineHeight: '1.5', fontSize: '13px' }}>
      <div style={{ textAlign: 'center', marginBottom: '25px', fontWeight: 'bold' }}>
        NON-DISCLOSURE AGREEMENT (STANDARD FREE TIER)
      </div>
      <p>DATE: {effectiveDate}</p>
      <p>PARTIES:<br/>
      1. {company} (Discloser)<br/>
      2. {partyTwo} (Receiver)</p>
      <hr style={{ border: 'none', borderTop: '1px dashed #cbd5e1', margin: '20px 0' }} />
      <p>The receiver agrees to keep all information, software parameters, and designs received from the discloser strictly private. This data cannot be shared with external users or third-party pipelines without consent.</p>
      <p>This configuration remains valid for 2 years from the execution timestamp.</p>
      <div style={{ marginTop: '50px', display: 'flex', justifyContent: 'space-between' }}>
        <div>Sign 1: _____________________</div>
        <div>Sign 2: _____________________</div>
      </div>
    </div>
  );
}