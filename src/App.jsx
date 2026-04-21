import React, { useEffect } from 'react';
import { 
  Phone, 
  Workflow, 
  BarChart3, 
  Mic2, 
  MessageSquare, 
  Zap, 
  ShieldCheck, 
  ChevronRight,
  Sparkles,
  Bot,
  Layers,
  Settings
} from 'lucide-react';
import './index.css';

function App() {
  useEffect(() => {
    // Add intersection observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
      el.style.opacity = '0';
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <a href="#" className="nav-brand">
          <Phone className="text-gradient" size={24} />
          CALLME
        </a>
        <div className="nav-links">
          <a href="#" className="nav-link">Product</a>
          <a href="#" className="nav-link">Solutions</a>
          <a href="#" className="nav-link">Customers</a>
          <a href="#" className="nav-link">Company</a>
        </div>
        <div className="nav-actions flex gap-4">
          <a href="#" className="btn btn-secondary">Sign in</a>
          <a href="#" className="btn btn-primary">Talk to us</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <div className="badge animate-fade-in delay-100 opacity-0" style={{ opacity: 0 }}>
          <Sparkles size={14} />
          <span>CallMe launches Browser Voice Agent</span>
          <ChevronRight size={14} />
        </div>
        
        <h1 className="hero-title animate-fade-in delay-200" style={{ opacity: 0 }}>
          Solve your most <span className="highlight">complex</span> support issues with AI.
        </h1>
        
        <p className="hero-subtitle animate-fade-in delay-300" style={{ opacity: 0 }}>
          Enterprises choose CallMe for AI agents that manage complex workflows, deploy rapidly, and deliver human-like customer experiences at scale.
        </p>
        
        <div className="hero-actions animate-fade-in delay-400" style={{ opacity: 0 }}>
          <a href="#" className="btn btn-primary">Get a Personalized Demo</a>
          <a href="#" className="btn btn-secondary">Explore Platform</a>
        </div>

        {/* Dashboard Interface Preview (like Agent Canvas) */}
        <div className="dashboard-preview animate-fade-in" style={{ opacity: 0, animationDelay: '600ms' }}>
          <div className="dashboard-header">
            <div className="dot red"></div>
            <div className="dot yellow"></div>
            <div className="dot green"></div>
          </div>
          <div className="dashboard-body">
            <div className="sidebar">
              <div className="sidebar-item active">
                <Workflow size={18} /> Callflow Builder
              </div>
              <div className="sidebar-item">
                <Bot size={18} /> Agent Identities
              </div>
              <div className="sidebar-item">
                <Layers size={18} /> Integration
              </div>
              <div className="sidebar-item">
                <BarChart3 size={18} /> Insights
              </div>
              <div className="sidebar-item" style={{ marginTop: 'auto' }}>
                <Settings size={18} /> Settings
              </div>
            </div>
            <div className="dashboard-content">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontFamily: 'var(--font-display)' }}>Support Flow: Reservation Mod</h3>
                <div className="btn btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}>Publish Agent</div>
              </div>
              
              {/* Fake visual nodes */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '1rem' }}>
                <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', border: '1px solid rgba(109, 40, 217, 0.4)' }}>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Trigger</div>
                  <div style={{ fontWeight: '500' }}>Inbound Call</div>
                </div>
                <div style={{ height: '2px', width: '40px', background: 'rgba(109, 40, 217, 0.4)' }}></div>
                <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>AI Step</div>
                  <div style={{ fontWeight: '500' }}>Intent Recognition</div>
                </div>
                <div style={{ height: '2px', width: '40px', background: 'rgba(255,255,255,0.1)' }}></div>
                <div style={{ padding: '1rem', background: 'rgba(109, 40, 217, 0.1)', borderRadius: '8px', border: '1px dashed rgba(109, 40, 217, 0.6)' }}>
                  <div style={{ fontSize: '0.8rem', color: 'var(--accent-secondary)' }}>Action</div>
                  <div style={{ fontWeight: '500' }}>Fetch User Details</div>
                </div>
              </div>
              
              <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(0,0,0,0.3)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <h4 style={{ marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Live Voice Transcript Preview</h4>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(109, 40, 217, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Bot size={16} color="var(--accent-secondary)" />
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.75rem 1rem', borderRadius: '0 8px 8px 8px', fontSize: '0.9rem' }}>
                    Hi, I see you are calling about reservation #4092. Would you like to modify or cancel?
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem', flexDirection: 'row-reverse' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#fff' }}></div>
                  </div>
                  <div style={{ background: 'rgba(109, 40, 217, 0.2)', color: '#fff', padding: '0.75rem 1rem', borderRadius: '8px 0 8px 8px', fontSize: '0.9rem' }}>
                    Yeah, I need to push it back by two hours.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="section">
        <div className="section-header animate-on-scroll">
          <h2 className="section-title">Built to handle <span className="text-gradient">complexity</span></h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
            Ground agents in your brand standards, compliance rules, and workflows so every interaction is consistent and on-policy.
          </p>
        </div>

        <div className="feature-grid">
          <div className="feature-card animate-on-scroll">
            <div className="feature-icon">
              <Workflow size={24} />
            </div>
            <h3 className="feature-title">Agent Canvas</h3>
            <p className="feature-desc">
              The fastest way to build, govern, and scale enterprise AI agents. Drag and drop integrations, design complex logic trees, and test instantly.
            </p>
          </div>

          <div className="feature-card animate-on-scroll delay-100">
            <div className="feature-icon">
              <Mic2 size={24} />
            </div>
            <h3 className="feature-title">Natural Voice</h3>
            <p className="feature-desc">
              Emotionally-aware agents that understand tone, intent, and context. Fluidly handle accents, interruptions, and rapid turns of conversation.
            </p>
          </div>

          <div className="feature-card animate-on-scroll delay-200">
            <div className="feature-icon">
              <BarChart3 size={24} />
            </div>
            <h3 className="feature-title">Smart Insights</h3>
            <p className="feature-desc">
              Surfaces patterns, uncovers root causes, and quantifies impact across thousands of transcripts to recommend policy improvements.
            </p>
          </div>

          <div className="feature-card animate-on-scroll delay-300">
            <div className="feature-icon">
              <ShieldCheck size={24} />
            </div>
            <h3 className="feature-title">Enterprise Security</h3>
            <p className="feature-desc">
              Deploy with confidence. CallMe provides built-in PII redaction, granular access controls, and SOC2 compliant infrastructure.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta animate-on-scroll">
        <h2 className="section-title">Ready to see the CallMe agent in action?</h2>
        <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 2rem' }}>
          CallMe's AI agents handle complex workflows at scale, from live delivery issues to compliance decisions, maintaining over 90% resolution accuracy.
        </p>
        <a href="#" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
          Get a Personalized Demo
        </a>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Phone className="text-gradient" size={20} />
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: '700' }}>CALLME</span>
        </div>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          © 2026 CallMe AI, Inc.
        </div>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>Privacy</a>
          <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>Terms</a>
        </div>
      </footer>
    </>
  );
}

export default App;
