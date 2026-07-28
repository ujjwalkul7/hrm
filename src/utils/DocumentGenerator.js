/**
 * 🚀 DYNAMIC WHITE-LABEL PRINT UTILITY
 * Generates highly polished corporate templates (Offer Letters, LORs, NDAs) 
 * by automatically loading the client company's custom branding properties.
 */
export const generateBrandedDocument = (docType, recipientName, specificDetails = "") => {
  
  // 📥 Extract active company configurations straight from local state layers
  const companyLogo = localStorage.getItem("tenant_logo") || "https://via.placeholder.com/150?text=Corporate+Seal";
  const companyTitle = localStorage.getItem("tenant_title") || "Enterprise Workspace Client";
  const companyTagline = localStorage.getItem("tenant_tagline") || "All Operations Synced";

  return `
    <div style="padding: 50px; font-family: 'Arial', sans-serif; line-height: 1.6; color: #1e293b; max-width: 800px; margin: 0 auto; border: 1px solid #e2e8f0; background: #ffffff; box-shadow: 0 4px 6px rgba(0,0,0,0.02);">
      
      <!-- 👑 DYNAMIC WHITE-LABEL HEADER AUTOMATION BLOCK -->
      <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #3b82f6; padding-bottom: 25px; margin-bottom: 35px;">
        <div>
          <h1 style="font-size: 26px; text-transform: uppercase; letter-spacing: 1px; color: #0f172a; margin: 0;">${docType}</h1>
          <p style="font-size: 13px; color: #64748b; margin: 5px 0 0 0;">System Registry: Secured Transaction</p>
        </div>
        <!-- AUTOMATIC BRAND LOGO IMPORT AT THE TOP -->
        <div style="text-align: right;">
          <img src="${companyLogo}" alt="Company Branding Logo" style="max-height: 60px; max-width: 180px; object-fit: contain; margin-bottom: 5px;" />
          <div style="font-size: 11px; color: #94a3b8; font-weight: bold; font-style: italic;">"${companyTagline}"</div>
        </div>
      </div>

      <!-- DOCUMENT RUNTIME BODY BODY SECTION -->
      <div style="font-size: 15px; color: #334155;">
        <p style="text-align: right; font-weight: 500;"><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
        
        <p><strong>To,</strong></p>
        <p style="font-size: 16px; font-weight: bold; color: #0f172a; margin-top: 5px;">${recipientName}</p>
        
        <div style="margin-top: 30px; text-align: justify;">
          <p>We are exceptionally proud to issue this official document execution mandate on behalf of <strong>${companyTitle}</strong> management operations group.</p>
          
          <p style="margin-top: 15px;">
            ${specificDetails || `This structural contract serves to formalize professional alignments within our framework. All corporate rights and structural performance pipelines follow the execution principles established under corporate parameters.`}
          </p>
          
          <p style="margin-top: 15px;">Our workflow culture remains strictly dedicated to maintaining the baseline of our corporate standard statement, which values operational resilience across fields.</p>
        </div>

        <!-- RECOGNITION AND SIGN-OFF SEALS -->
        <div style="margin-top: 60px; display: flex; justify-content: space-between; align-items: flex-end;">
          <div>
            <div style="width: 180px; border-bottom: 1px solid #94a3b8; margin-bottom: 5px;"></div>
            <p style="font-size: 12px; color: #64748b; margin: 0;">Authorized HR Signature Desk</p>
            <p style="font-size: 11px; color: #cbd5e1; margin: 2px 0 0 0;">${companyTitle} Operations</p>
          </div>
          
          <div style="border: 2px dashed #e2e8f0; padding: 10px 15px; border-radius: 8px; font-size: 11px; color: #94a3b8; text-align: center; text-transform: uppercase;">
            Verified Electronically<br/>
            <b>Asset Sync Active</b>
          </div>
        </div>

      </div>
    </div>
  `;
};