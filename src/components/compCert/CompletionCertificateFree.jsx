import React from 'react';

export default function CompletionCertificateFree({ data, hideWatermark }) {
  return (
    <div style={{ background: '#fff', padding: '50px', minHeight: '842px', position: 'relative', fontFamily: 'system-ui, sans-serif', color: '#1e293b', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      {!hideWatermark && (
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%) rotate(-30deg)', fontSize: '45px', color: '#f1f5f9', fontWeight: '900', pointerEvents: 'none', zIndex: 0, whiteSpace: 'nowrap' }}>
          LAUNCHOS STANDARD
        </div>
      )}
      <div style={{ textAlign: 'center', zIndex: 1 }}>
        <h1 style={{ color: '#4338ca', fontSize: '32px', marginBottom: '5px' }}>{data.companyName || 'LaunchOS Tech Pvt. Ltd.'}</h1>
        <p style={{ color: '#64748b', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1.5px', margin: 0 }}>Certificate of Completion</p>
        
        <div style={{ margin: '60px 0' }}>
          <p style={{ fontStyle: 'italic', color: '#475569' }}>This is proudly presented to</p>
          <h2 style={{ fontSize: '28px', color: '#0f172a', margin: '15px 0', borderBottom: '1px solid #e2e8f0', display: 'inline-block', paddingBottom: '5px', minWidth: '250px' }}>
            {data.fullName || 'Candidate Name'}
          </h2>
          <p style={{ maxWidth: '520px', margin: '20px auto', lineHeight: '1.6', color: '#334155', fontSize: '14px' }}>
            For successfully completing their technical tenure requirements as a <strong>{data.designation || 'Intern'}</strong>. The project delivery timelines were met with professional discipline.
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', zIndex: 1, borderTop: '1px solid #f1f5f9', paddingTop: '20px' }}>
        <div>
          <p style={{ margin: 0, fontSize: '13px', color: '#475569' }}><strong>Date:</strong> {data.startDate || '06-07-2026'}</p>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: '120px', borderBottom: '1px solid #94a3b8', marginBottom: '5px' }}></div>
          <p style={{ margin: 0, fontSize: '12px', color: '#64748b' }}>{data.signatoryAuthority || 'Authorized Signatory'}</p>
        </div>
      </div>
    </div>
  );
}