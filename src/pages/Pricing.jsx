// import React, { useState, useContext } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { AuthContext } from '../context/AuthContext';
// import '../styles/Pricing.css';

// const Pricing = () => {
//   const [isAnnual, setIsAnnual] = useState(false);
//   const [loadingPlan, setLoadingPlan] = useState(null);
//   const navigate = useNavigate();
//   const { currentUser } = useContext(AuthContext);

//   const plans = [
//     {
//       id: 'plan_starter',
//       name: 'Starter',
//       badge: 'Basic Workspace',
//       description: 'Ideal for small projects, freelancers, and solo engineers.',
//       priceMonthly: 19,
//       priceAnnual: 15,
//       priceIdMonthly: 'price_starter_monthly',
//       priceIdAnnual: 'price_starter_annual',
//       features: [
//         'Up to 3 Active Workspace Projects',
//         'Basic Analytics & Reporting',
//         'Standard Email Support',
//         '5 GB Cloud Storage',
//         'Standard API Access (1,000 req/day)',
//       ],
//       highlighted: false,
//       cta: 'Choose Starter',
//     },
//     {
//       id: 'plan_pro',
//       name: 'Pro Standard',
//       badge: 'Most Popular Choice',
//       description: 'Perfect for growing operational teams & fast-scaling startups.',
//       priceMonthly: 49,
//       priceAnnual: 39,
//       priceIdMonthly: 'price_pro_monthly',
//       priceIdAnnual: 'price_pro_annual',
//       features: [
//         'Unlimited Workspace Projects',
//         'Advanced Real-time Analytics',
//         'Priority 24/7 Support',
//         '100 GB Cloud Storage',
//         'Full API Access & Custom Webhooks',
//         'Custom Domain & Branding Integration',
//         'Team Member Role Management',
//       ],
//       highlighted: true, // Promoted Premium Card
//       cta: 'Upgrade to Pro',
//     },
//     {
//       id: 'plan_enterprise',
//       name: 'Enterprise',
//       badge: 'Custom Architecture',
//       description: 'Designed for high-scale organizations needing dedicated control.',
//       priceMonthly: 120,
//       priceAnnual: 99,
//       priceIdMonthly: 'price_ent_monthly',
//       priceIdAnnual: 'price_ent_annual',
//       features: [
//         'Everything in Pro Standard',
//         'Dedicated Technical Account Manager',
//         'Custom SLA & 99.99% Uptime Guarantee',
//         'Unlimited Storage & Data Backups',
//         'Enterprise Security & SAML SSO',
//         'Custom Onboarding & Team Training',
//       ],
//       highlighted: false,
//       cta: 'Get Enterprise',
//     },
//   ];

//   /* ─── 💳 PAYMENT GATEWAY HANDLER ─── */
//   const handleSelectPlan = async (plan) => {
//     const selectedPrice = isAnnual ? plan.priceAnnual : plan.priceMonthly;
//     const billingCycle = isAnnual ? 'annual' : 'monthly';

//     setLoadingPlan(plan.id);

//     try {
//       // Step A: Load Razorpay SDK on the fly (for Indian INR/International payments)
//       const isRazorpayLoaded = await loadScript('https://checkout.razorpay.com/v1/checkout.js');

//       if (!isRazorpayLoaded) {
//         alert('Payment gateway failed to load. Check your connection.');
//         setLoadingPlan(null);
//         return;
//       }

//       // Step B: Razorpay Payment Options
//       const options = {
//         key: 'YOUR_RAZORPAY_KEY_ID', // Replace with your actual key (e.g. rzp_test_xxxxx)
//         amount: selectedPrice * 80 * 100, // Amount in paise (approx USD to INR multiplier or direct local rate)
//         currency: 'INR',
//         name: 'Operational Workspace',
//         description: `${plan.name} Plan (${billingCycle.toUpperCase()})`,
//         image: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
//         handler: function (response) {
//           alert(`Payment Successful! Payment ID: ${response.razorpay_payment_id}`);
//           // Redirect to Dashboard after successful payment
//           navigate('/dashboard');
//         },
//         prefill: {
//           name: currentUser?.name || 'Valued Customer',
//           email: currentUser?.email || 'user@company.com',
//         },
//         theme: {
//           color: '#6366f1', // Matches primary indigo accent
//         },
//       };

//       const paymentObject = new window.Razorpay(options);
//       paymentObject.open();
//     } catch (err) {
//       console.error('Payment checkout failed:', err);
//       alert('Initialization error. Proceeding to dashboard fallback.');
//       navigate('/dashboard');
//     } finally {
//       setLoadingPlan(null);
//     }
//   };

//   // Helper function to dynamically load payment scripts
//   const loadScript = (src) => {
//     return new Promise((resolve) => {
//       if (document.querySelector(`script[src="${src}"]`)) {
//         resolve(true);
//         return;
//       }
//       const script = document.createElement('script');
//       script.src = src;
//       script.onload = () => resolve(true);
//       script.onerror = () => resolve(false);
//       document.body.appendChild(script);
//     });
//   };

//   return (
//     <div className="premium-pricing-container">
//       {/* Background Ambient Glow */}
//       <div className="glow-sphere sphere-1"></div>
//       <div className="glow-sphere sphere-2"></div>

//       {/* Header Section */}
//       <div className="pricing-header">
//         <span className="premium-tag">Flexible Membership</span>
//         <h2>Choose the Right Plan for Your Scale</h2>
//         <p>Unlock the complete potential of your operational pipeline. Cancel or upgrade anytime.</p>

//         {/* Toggle Switch */}
//         <div className="billing-toggle-wrapper">
//           <span className={!isAnnual ? 'toggle-label active' : 'toggle-label'}>Billed Monthly</span>
//           <button 
//             className={`billing-switch ${isAnnual ? 'active' : ''}`}
//             onClick={() => setIsAnnual(!isAnnual)}
//             aria-label="Toggle Billing Cycle"
//           >
//             <div className="switch-knob"></div>
//           </button>
//           <span className={isAnnual ? 'toggle-label active' : 'toggle-label'}>
//             Billed Annually <span className="discount-chip">Save 20%</span>
//           </span>
//         </div>
//       </div>

//       {/* Cards Grid */}
//       <div className="pricing-cards-grid">
//         {plans.map((plan) => {
//           const displayPrice = isAnnual ? plan.priceAnnual : plan.priceMonthly;

//           return (
//             <div 
//               key={plan.id} 
//               className={`plan-card ${plan.highlighted ? 'highlighted-card' : ''}`}
//             >
//               {plan.highlighted && (
//                 <div className="featured-badge">
//                   <span>⚡ {plan.badge}</span>
//                 </div>
//               )}

//               <div className="card-top">
//                 <h3 className="plan-title">{plan.name}</h3>
//                 <p className="plan-description">{plan.description}</p>
//               </div>

//               <div className="card-price-block">
//                 <div className="price-display">
//                   <span className="currency-symbol">$</span>
//                   <span className="price-number">{displayPrice}</span>
//                   <span className="price-cadence">/ mo</span>
//                 </div>
//                 {isAnnual && <p className="annual-note">Billed annually (${displayPrice * 12}/yr)</p>}
//               </div>

//               <div className="features-block">
//                 <p className="features-heading">What's included:</p>
//                 <ul className="features-list">
//                   {plan.features.map((feat, idx) => (
//                     <li key={idx}>
//                       <svg className="check-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
//                       </svg>
//                       <span>{feat}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>

//               <div className="card-cta-wrapper">
//                 <button 
//                   className={`plan-button ${plan.highlighted ? 'btn-glow' : 'btn-glass'}`}
//                   onClick={() => handleSelectPlan(plan)}
//                   disabled={loadingPlan === plan.id}
//                 >
//                   {loadingPlan === plan.id ? 'Connecting Gateway...' : plan.cta}
//                 </button>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* Trust Badges Footer */}
//       <div className="pricing-trust-footer">
//         <div>🔒 256-bit SSL Encrypted Payment</div>
//         <div>💳 Accepts Visa, Mastercard, UPI & Stripe</div>
//         <div>⚡ Instant Workspace Activation</div>
//       </div>
//     </div>
//   );
// };

// export default Pricing;








import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Pricing.css';

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(false);
  const [loadingPlan, setLoadingPlan] = useState(null);
  const navigate = useNavigate();

  // 🛠️ FIX 1: Jab bhi screen load ho ya unmount ho, body ka scroll restore karo
  useEffect(() => {
    // Enable scroll back
    document.body.style.overflow = 'unset';
    document.body.style.position = 'static';

    return () => {
      // Cleanup on component leave
      document.body.style.overflow = 'unset';
      document.body.style.position = 'static';
    };
  }, []);

  /* ─── SAFE REDIRECT HANDLER ─── */
  const handleSelectPlan = (plan) => {
    setLoadingPlan(plan.id);

    // 🛠️ FIX 2: Explicitly restore body scroll before navigating
    document.body.style.overflow = 'unset';
    document.body.style.position = 'static';

    // Store context in LocalStorage if needed
    localStorage.setItem('selected_plan', plan.name);

    // Scroll window smoothly to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Redirect to Login Page
    setTimeout(() => {
      setLoadingPlan(null);
      navigate('/login');
    }, 250);
  };

  const plans = [
    {
      id: 'plan_starter',
      name: 'Starter',
      badge: 'Basic Workspace',
      description: 'Ideal for small projects, freelancers, and solo engineers.',
      priceMonthly: 19,
      priceAnnual: 15,
      features: [
        'Up to 3 Active Workspace Projects',
        'Basic Analytics & Reporting',
        'Standard Email Support',
        '5 GB Cloud Storage',
        'Standard API Access (1,000 req/day)',
      ],
      highlighted: false,
      cta: 'Choose Starter',
    },
    {
      id: 'plan_pro',
      name: 'Pro Standard',
      badge: 'Most Popular Choice',
      description: 'Perfect for growing operational teams & fast-scaling startups.',
      priceMonthly: 49,
      priceAnnual: 39,
      features: [
        'Unlimited Workspace Projects',
        'Advanced Real-time Analytics',
        'Priority 24/7 Support',
        '100 GB Cloud Storage',
        'Full API Access & Custom Webhooks',
        'Custom Domain & Branding Integration',
        'Team Member Role Management',
      ],
      highlighted: true,
      cta: 'Upgrade to Pro',
    },
    {
      id: 'plan_enterprise',
      name: 'Enterprise',
      badge: 'Custom Architecture',
      description: 'Designed for high-scale organizations needing dedicated control.',
      priceMonthly: 120,
      priceAnnual: 99,
      features: [
        'Everything in Pro Standard',
        'Dedicated Technical Account Manager',
        'Custom SLA & 99.99% Uptime Guarantee',
        'Unlimited Storage & Data Backups',
        'Enterprise Security & SAML SSO',
        'Custom Onboarding & Team Training',
      ],
      highlighted: false,
      cta: 'Get Enterprise',
    },
  ];

  return (
    <div className="premium-pricing-container">
      {/* Background Ambient Glow */}
      <div className="glow-sphere sphere-1"></div>
      <div className="glow-sphere sphere-2"></div>

      {/* Header Section */}
      <div className="pricing-header">
        <span className="premium-tag">Flexible Membership</span>
        <h2>Choose the Right Plan for Your Scale</h2>
        <p>Unlock the complete potential of your operational pipeline. Cancel or upgrade anytime.</p>

        {/* Toggle Switch */}
        <div className="billing-toggle-wrapper">
          <span className={!isAnnual ? 'toggle-label active' : 'toggle-label'}>Billed Monthly</span>
          <button 
            className={`billing-switch ${isAnnual ? 'active' : ''}`}
            onClick={() => setIsAnnual(!isAnnual)}
            aria-label="Toggle Billing Cycle"
          >
            <div className="switch-knob"></div>
          </button>
          <span className={isAnnual ? 'toggle-label active' : 'toggle-label'}>
            Billed Annually <span className="discount-chip">Save 20%</span>
          </span>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="pricing-cards-grid">
        {plans.map((plan) => {
          const displayPrice = isAnnual ? plan.priceAnnual : plan.priceMonthly;

          return (
            <div 
              key={plan.id} 
              className={`plan-card ${plan.highlighted ? 'highlighted-card' : ''}`}
            >
              {plan.highlighted && (
                <div className="featured-badge">
                  <span>⚡ {plan.badge}</span>
                </div>
              )}

              <div className="card-top">
                <h3 className="plan-title">{plan.name}</h3>
                <p className="plan-description">{plan.description}</p>
              </div>

              <div className="card-price-block">
                <div className="price-display">
                  <span className="currency-symbol">$</span>
                  <span className="price-number">{displayPrice}</span>
                  <span className="price-cadence">/ mo</span>
                </div>
                {isAnnual && <p className="annual-note">Billed annually (${displayPrice * 12}/yr)</p>}
              </div>

              <div className="features-block">
                <p className="features-heading">What's included:</p>
                <ul className="features-list">
                  {plan.features.map((feat, idx) => (
                    <li key={idx}>
                      <svg className="check-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-cta-wrapper">
                <button 
                  className={`plan-button ${plan.highlighted ? 'btn-glow' : 'btn-glass'}`}
                  onClick={() => handleSelectPlan(plan)}
                  disabled={loadingPlan === plan.id}
                >
                  {loadingPlan === plan.id ? 'Redirecting...' : plan.cta}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Trust Badges Footer */}
      <div className="pricing-trust-footer">
        <div>🔒 256-bit SSL Encrypted Payment</div>
        <div>💳 Accepts Visa, Mastercard, UPI & Stripe</div>
        <div>⚡ Instant Workspace Activation</div>
      </div>
    </div>
  );
};

export default Pricing;