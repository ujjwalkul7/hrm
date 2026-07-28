import React from 'react';
import '../styles/services.css'; 

const Services = () => {
  const serviceData = [
    {
      id: 1,
      icon: '👥', 
      title: 'Employee Hub',
      description: 'Centralized directory for profiles, dynamic org charts, and instant updates.'
    },
    {
      id: 2,
      icon: '⚡',
      title: 'Automated Workflows',
      description: 'Trigger instant updates for offboarding, system roles, and status shifts.'
    },
    {
      id: 3,
      icon: '📅',
      title: 'Huddle & Async Updates',
      description: 'Sync team calendars, log huddle notes, and push real-time sprint logs.'
    },
    {
      id: 4,
      icon: '📋',
      title: 'Task Orchestration',
      description: 'Assign tasks, set priority pipelines, and track cross-team dependencies.'
    },
    {
      id: 5,
      icon: '🎯',
      title: 'Pipeline Hiring',
      description: 'Manage interview states, template offers, and streamline onboarding pipelines.'
    },
    {
      id: 6,
      icon: '🗂️',
      title: 'Smart Templates',
      description: 'Deploy ready-to-use review structures, policy docs, and system logs.'
    }
  ];

  return (
    <section className="services-section">
      <div className="services-container">
        
        {/* 🌟 NEW: Dark Premium Hero Box for Header with Slants */}
        <div className="services-hero-card">
          {/* Decorative Colorful Slants & Gradients inside the box */}
          <div className="slant slant-one"></div>
          <div className="slant slant-two"></div>
          <div className="hero-glow-spot"></div>

          <div className="services-header">
            <span className="sub-heading">Platform Capabilities</span>
            <h2>Engineered for Modern HR Management</h2>
            <p>Everything you need to keep your organization synced, compliant, and operating at peak velocity.</p>
          </div>
        </div>

        {/* Services Grid (Remains clean and light just like your screenshot) */}
        <div className="services-grid">
          {serviceData.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon-box">
                <span className="service-icon">{service.icon}</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;