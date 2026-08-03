// import React from "react";
// import { MapPin, Heart, Sparkles } from "lucide-react";
// import "../styles/about.css";

// const About = () => {
  
//   // 💡 JAB BHI PHOTO ADD KARNI HO: Bas niche null hata kar apni image ka link ya path string daal dena!
//   const ctoImage = null; 

//   return (
//     /* 💡 padding-top control handle karne ke liye class extend ki hai */
//     <div className="about-container-v3 about-page-wrapper">
      
//       {/* ─── GEOMETRIC HERO BANNER WITH GRADIENTS + BLENDED IMAGES ─── */}
//       <header className="about-hero-banner">
//         <div className="about-hero-left">
//           <div className="location-badge">
//             <MapPin size={14} fill="currentColor" /> Greater Noida, India
//           </div>
//           <h1>
//             Wanna align your <br />
//             team according to you?
//           </h1>
//           <p>
//             We are building the structural foundation for transparent pipelines, 
//             eliminating friction, and making syncs native.
//           </p>
//         </div>

//         {/* Triple Colorful Slanted Panels Layer WITH Integrated Architecture Assets */}
//         <div className="about-hero-right-slanted">
          
//           {/* Panel 1: Indigo Gradient Blend */}
//           <div className="slanted-panel panel-1">
//             <div 
//               className="slanted-image-core"
//               style={{ backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80')` }}
//             ></div>
//           </div>

//           {/* Panel 2: Violet/Purple Gradient Blend */}
//           <div className="slanted-panel panel-2">
//             <div 
//               className="slanted-image-core"
//               style={{ backgroundImage: `url('https://images.unsplash.com/photo-1512403754473-2785561399cf?auto=format&fit=crop&w=600&q=80')` }}
//             ></div>
//           </div>

//           {/* Panel 3: Emerald/Green Gradient Blend */}
//           <div className="slanted-panel panel-3">
//             <div 
//               className="slanted-image-core"
//               style={{ backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80')` }}
//             ></div>
//           </div>

//         </div>
//       </header>

//       {/* ─── CLEAN VISUALLY APPEALING TWO-TOPIC SECTION ─── */}
//       <main className="about-content-section">
        
//         <div className="dual-topic-mesh-grid">
          
//           {/* Block 1: About Us Section */}
//           <div className="simplified-topic-card topic-indigo-glow">
//             <div className="topic-badge-wrapper accent-blue">
//               <Heart size={16} /> <span>About Us</span>
//             </div>
//             <h2>Who We Are</h2>
//             <p className="topic-paragraph">
//               We are a passionate team dedicated to redefining collaboration dynamics. We believe that managing work shouldn't feel like work itself. Our core goal is to build an ecosystem where tracking items, managing custom workflows, and deploying active projects happens natively and beautifully inside a single dashboard hub.
//             </p>
//           </div>

//           {/* Block 2: How TeamFlow Started Section */}
//           <div className="simplified-topic-card topic-purple-glow">
//             <div className="topic-badge-wrapper accent-magenta">
//               <Sparkles size={16} /> <span>How TeamFlow Started</span>
//             </div>
//             <h2>Our Genesis Story</h2>
//             <p className="topic-paragraph">
//               TeamFlow began out of pure operational friction. We grew incredibly tired of scattering our focus across hundreds of chaotic group chats, fragmented task boards, and endlessly long status-alignment video calls. We decided to stop searching for the perfect management application and built a seamless tool ourselves—engineered to remove overhead and instantly scale team velocity.
//             </p>
//           </div>

//         </div>

//       </main>

//       {/* ─── DYNAMIC CENTERED EXECUTIVE CTO FRAME ─── */}
//       <section className="leader-profile-card-centered">
//         <div className="cto-layout-wrapper">
          
//           {/* Left Side: Intelligent Frame */}
//           <div className="cto-image-frame">
//             {ctoImage ? (
//               <div 
//                 className="cto-profile-pic filled-frame-state"
//                 style={{ backgroundImage: `url(${ctoImage})` }}
//               ></div>
//             ) : (
//               <div className="cto-profile-pic empty-frame-state">
//                 <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="placeholder-avatar">
//                   <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
//                   <circle cx="12" cy="7" r="4"/>
//                 </svg>
//                 <span className="upload-spec-text">IMG_ASSET</span>
//               </div>
//             )}
//             <div className="frame-accent-line"></div>
//           </div>

//           {/* Right Side: Expanded Corporate Bio Block */}
//           <div className="cto-bio-text">
//             <h3>UJWAL KULSHRESTHA</h3>
//             <div className="designation">Chief Technology Officer / System Architect</div>
            
//             <p className="bio-lead">
//               Engineering high-performance software systems and optimizing distributed team alignment frameworks.
//             </p>
            
//             <p className="bio-body">
//               Ujwal leads the architectural direction and system telemetry modules at TeamFlow. With a profound focus on high-velocity state machine patterns, fine-grained cross-dependency data loops, and modular user interface engineering, he ensures the platform processes millions of active task nodes with sub-millisecond response latency. 
//             </p>
            
//             <p className="bio-body">
//               Driven by the core engineering philosophy that structural infrastructure should operate flawlessly under massive scaling vectors, he is committed to designing clean, beautiful, and intuitive consoles that streamline collaboration for modern technical squads worldwide.
//             </p>
//           </div>

//         </div>
//       </section>

//     </div>
//   );
// };

// export default About;





import React from "react";
import { MapPin, Heart, Sparkles } from "lucide-react";
import "../styles/about.css";

const About = () => {
  // 💡 JAB BHI PHOTO ADD KARNI HO: Bas niche null hata kar apni image ka link ya path string daal dena!
  const ctoImage = null; 

  return (
    <div className="about-container-v3 about-page-wrapper">
      
      {/* ─── GEOMETRIC HERO BANNER WITH GRADIENTS + BLENDED IMAGES ─── */}
      <header className="about-hero-banner">
        <div className="about-hero-left">
          <div className="location-badge">
            <span className="live-pulse-dot"></span>
            <MapPin size={14} fill="currentColor" /> Greater Noida, India
          </div>
          <h1>
            Wanna align your <br />
            <span className="hero-gradient-text">team according to you?</span>
          </h1>
          <p>
            We are building the structural foundation for transparent pipelines, 
            eliminating friction, and making syncs native.
          </p>
        </div>

        {/* Triple Colorful Slanted Panels Layer WITH Integrated Architecture Assets */}
        <div className="about-hero-right-slanted">
          
          {/* Panel 1: Indigo Gradient Blend */}
          <div className="slanted-panel panel-1">
            <div 
              className="slanted-image-core"
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80')` }}
            ></div>
          </div>

          {/* Panel 2: Violet/Purple Gradient Blend */}
          <div className="slanted-panel panel-2">
            <div 
              className="slanted-image-core"
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1512403754473-2785561399cf?auto=format&fit=crop&w=600&q=80')` }}
            ></div>
          </div>

          {/* Panel 3: Emerald/Green Gradient Blend */}
          <div className="slanted-panel panel-3">
            <div 
              className="slanted-image-core"
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80')` }}
            ></div>
          </div>

        </div>
      </header>

      {/* ─── CLEAN VISUALLY APPEALING TWO-TOPIC SECTION ─── */}
      <main className="about-content-section">
        
        <div className="dual-topic-mesh-grid">
          
          {/* Block 1: About Us Section */}
          <div className="simplified-topic-card topic-indigo-glow">
            <div className="topic-badge-wrapper accent-blue">
              <Heart size={16} /> <span>About Us</span>
            </div>
            <h2>Who We Are</h2>
            <p className="topic-paragraph">
              We are a passionate team dedicated to redefining collaboration dynamics. We believe that managing work shouldn't feel like work itself. Our core goal is to build an ecosystem where tracking items, managing custom workflows, and deploying active projects happens natively and beautifully inside a single dashboard hub.
            </p>
          </div>

          {/* Block 2: How TeamFlow Started Section */}
          <div className="simplified-topic-card topic-purple-glow">
            <div className="topic-badge-wrapper accent-magenta">
              <Sparkles size={16} /> <span>How TeamFlow Started</span>
            </div>
            <h2>Our Genesis Story</h2>
            <p className="topic-paragraph">
              TeamFlow began out of pure operational friction. We grew incredibly tired of scattering our focus across hundreds of chaotic group chats, fragmented task boards, and endlessly long status-alignment video calls. We decided to stop searching for the perfect management application and built a seamless tool ourselves—engineered to remove overhead and instantly scale team velocity.
            </p>
          </div>

        </div>

      </main>

      {/* ─── DYNAMIC CENTERED EXECUTIVE CTO FRAME ─── */}
      <section className="leader-profile-card-centered">
        <div className="cto-layout-wrapper">
          
          {/* Left Side: Intelligent Frame */}
          <div className="cto-image-frame">
            {ctoImage ? (
              <div 
                className="cto-profile-pic filled-frame-state"
                style={{ backgroundImage: `url(${ctoImage})` }}
              ></div>
            ) : (
              <div className="cto-profile-pic empty-frame-state">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="placeholder-avatar">
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
                <span className="upload-spec-text">IMG_ASSET</span>
              </div>
            )}
            <div className="frame-accent-line"></div>
          </div>

          {/* Right Side: Expanded Corporate Bio Block */}
          <div className="cto-bio-text">
            <h3>UJWAL KULSHRESTHA</h3>
            <div className="designation">Chief Technology Officer / System Architect</div>
            
            <p className="bio-lead">
              Engineering high-performance software systems and optimizing distributed team alignment frameworks.
            </p>
            
            <p className="bio-body">
              Ujwal leads the architectural direction and system telemetry modules at TeamFlow. With a profound focus on high-velocity state machine patterns, fine-grained cross-dependency data loops, and modular user interface engineering, he ensures the platform processes millions of active task nodes with sub-millisecond response latency. 
            </p>
            
            <p className="bio-body">
              Driven by the core engineering philosophy that structural infrastructure should operate flawlessly under massive scaling vectors, he is committed to designing clean, beautiful, and intuitive consoles that streamline collaboration for modern technical squads worldwide.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
};

export default About;
