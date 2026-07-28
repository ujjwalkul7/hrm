import React from 'react';

export default function RelievingPro({ data }) {
  const company = data?.companyName || "LaunchOS Corporation";
  const name = data?.fullName || "[Employee Name]";
  const role = data?.designation || "[Designation]";
  const end = data?.endDate || "[Last Working Date]";

  return (
    <div style={{ background: '#ffffff', padding: '50px 45px', minHeight: '850px', border: '1px solid #e2e8f0', borderRadius: '8px', fontFamily: 'system-ui, sans-serif', color: '#334155', position: 'relative' }}>
      <div style={{ height: '6px', background: '#e11d48', position: 'absolute', top: 0, left: 0, right: 0, borderRadius: '8px 8px 0 0' }}></div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #e2e8f0', paddingBottom: '20px', marginBottom: '30px' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '22px', color: '#0f172a', fontWeight: '700' }}>{company}</h2>
          <span style={{ fontSize: '11px', color: '#e11d48', fontWeight: '600', letterSpacing: '0.5px' }}>OFFICIAL RELIEVING RESOLUTION</span>
        </div>
        <div style={{ textAlign: 'right', fontSize: '12px', color: '#64748b' }}>
          <div>Ref: PRO-REL/{Math.floor(1000 + Math.random()*9000)}</div>
          <div>Date: {end}</div>
        </div>
      </div>

      <div style={{ fontSize: '14.5px', lineHeight: '1.7', color: '#475569' }}>
        <p>Dear <strong>{name}</strong>,</p>
        <p>This letter acts as official confirmation that you have been relieved from your active duties as a <strong>{role}</strong> at <strong>{company}</strong>. Your separation protocol was finalized at the close of operational hours on <strong>{end}</strong>.</p>
        <p>We confirm that all system assets, data keys, and operational dependencies assigned to your workflow node have been securely transferred and signed off by the core architecture group.</p>
        <p>We thank you for your commitment and wish you success in your future engineering and software deployments.</p>
      </div>

      <div style={{ marginTop: '100px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div style={{ fontSize: '11px', color: '#94a3b8' }}>Status: Archive Closed</div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ borderBottom: '1px solid #cbd5e1', width: '180px', height: '30px' }}></div>
          <p style={{ fontSize: '12px', fontWeight: '600', margin: '4px 0 0', color: '#1e293b' }}>Authorized Operations Desk</p>
        </div>
      </div>
    </div>
  );
}