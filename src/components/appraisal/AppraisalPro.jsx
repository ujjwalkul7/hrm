import React from 'react';

export default function AppraisalPro({ data }) {
  const company = data?.companyName || "LaunchOS Corporation";
  const name = data?.fullName || "[Employee Name]";
  const role = data?.designation || "[Designation]";
  const updatedCtc = data?.ctc || "[Revised CTC]";
  const effectiveDate = data?.startDate || "[Effective Date]";

  return (
    <div style={{ background: '#ffffff', padding: '50px 45px', minHeight: '850px', border: '1px solid #e2e8f0', borderRadius: '8px', fontFamily: 'system-ui, sans-serif', color: '#334155', position: 'relative' }}>
      <div style={{ height: '6px', background: '#0f766e', position: 'absolute', top: 0, left: 0, right: 0, borderRadius: '8px 8px 0 0' }}></div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #e2e8f0', paddingBottom: '20px', marginBottom: '30px' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '22px', color: '#0f172a', fontWeight: '700' }}>{company}</h2>
          <span style={{ fontSize: '11px', color: '#0f766e', fontWeight: '600', letterSpacing: '0.5px' }}>PERFORMANCE COMPENSATION REVISION</span>
        </div>
        <div style={{ textAlign: 'right', fontSize: '12px', color: '#64748b' }}>
          <div>Cycle: {new Date().getFullYear()}</div>
          <div>Effective: {effectiveDate}</div>
        </div>
      </div>

      <div style={{ fontSize: '14.5px', lineHeight: '1.7', color: '#475569' }}>
        <p>Dear <strong>{name}</strong>,</p>
        <p>Following our recent annual engineering review cycle, we are pleased to confirm an official modification to your compensation framework. Your continuous execution metrics as a <strong>{role}</strong> have added high structural value to our system infrastructure.</p>
        <p>Consequent to this evaluation, your annual Cost to Company (CTC) has been updated to <strong>{updatedCtc}</strong> effective from <strong>{effectiveDate}</strong>.</p>
        <p>All other corporate structures, benefits schedules, and standard compliance agreements remain active as per your core employment mapping contract.</p>
      </div>

      <div style={{ marginTop: '80px', borderTop: '1px dashed #e2e8f0', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '12px', color: '#94a3b8' }}>Verified by Talent Operations Ledger</span>
        <div style={{ textAlign: 'right' }}>
          <div style={{ borderBottom: '1px solid #cbd5e1', width: '180px', height: '30px' }}></div>
          <p style={{ fontSize: '12px', fontWeight: '600', margin: '4px 0 0', color: '#0f172a' }}>Human Resources Desk</p>
        </div>
      </div>
    </div>
  );
}