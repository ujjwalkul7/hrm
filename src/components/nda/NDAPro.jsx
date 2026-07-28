import React from 'react';

export default function NDAPro({ data }) {
  const company = data?.companyName || "LaunchOS Corporation";
  const partyTwo = data?.fullName || "[Disclosing Party Name]";
  const effectiveDate = data?.startDate || "[Effective Date]";
  const jurisdiction = data?.jurisdiction || "State Commercial Court Jurisdiction";

  return (
    <div style={{ background: '#ffffff', padding: '50px 45px', minHeight: '850px', border: '1px solid #e2e8f0', borderRadius: '8px', fontFamily: 'system-ui, sans-serif', color: '#334155', position: 'relative', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
      <div style={{ height: '6px', background: '#d97706', position: 'absolute', top: 0, left: 0, right: 0, borderRadius: '8px 8px 0 0' }}></div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #e2e8f0', paddingBottom: '20px', marginBottom: '30px' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '22px', color: '#0f172a', fontWeight: '700' }}>{company}</h2>
          <span style={{ fontSize: '11px', color: '#b45309', fontWeight: '600', letterSpacing: '1px' }}>MUTUAL NON-DISCLOSURE AGREEMENT</span>
        </div>
        <div style={{ textAlign: 'right', fontSize: '12px', color: '#64748b' }}>
          <div>Ref: PRO-NDA/{new Date().getFullYear()}</div>
          <div>Date: {effectiveDate}</div>
        </div>
      </div>

      <div style={{ fontSize: '14.5px', lineHeight: '1.7', textAlign: 'justify' }}>
        <p>This Mutual Non-Disclosure Agreement ("Agreement") is executed on <strong>{effectiveDate}</strong> by and between <strong>{company}</strong> and <strong>{partyTwo}</strong>.</p>
        <p>The parties intend to engage in discussions concerning potential business alignments. In connection with such evaluations, both nodes may expose confidential technical architectures, business logics, or core system pipelines.</p>
        <p><strong>Obligations of Confidentiality:</strong> The receiving party agrees to hold all proprietary matter in absolute security and shall not copy, extract, or reverse-engineer any data blocks without direct authorization.</p>
        
        <div style={{ background: '#fffbeb', borderLeft: '4px solid #d97706', padding: '16px', margin: '25px 0', borderRadius: '4px', fontSize: '13.5px', color: '#78350f' }}>
          <strong>Jurisdiction Metrics:</strong> This contractual relationship is governed completely under the regulations of <strong>{jurisdiction}</strong>. Any breaches will trigger immediate injunctive recovery procedures.
        </div>
      </div>

      <div style={{ marginTop: '70px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
        <div>
          <div style={{ borderBottom: '1px solid #cbd5e1', height: '40px' }}></div>
          <p style={{ fontSize: '12px', fontWeight: '600', margin: '6px 0 0' }}>Authorized Signatory ({company})</p>
        </div>
        <div>
          <div style={{ borderBottom: '1px solid #cbd5e1', height: '40px' }}></div>
          <p style={{ fontSize: '12px', fontWeight: '600', margin: '6px 0 0' }}>Receiving Party Sign-off</p>
        </div>
      </div>
    </div>
  );
}