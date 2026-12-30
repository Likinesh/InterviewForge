import { useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../auth/hooks/useAuth";
import { Spotlight } from "../../../components/ui/Spotlight";
import { CardSpotlight } from "../../../components/ui/CardSpotlight";
import { HoverBorderGradient } from "../../../components/ui/HoverBorderGradient";
import "../style/landing.scss";
import SEO from "../../../components/SEO";

const Landing = () => {

  const navigate = useNavigate();
  const { user } = useAuth();
  const observerRef = useRef(null);

  // If already logged in, redirect to dashboard
  useEffect(() => {
    if (user) {
      navigate("/dashboard");
    }
  }, [user, navigate]);

  // Intersection Observer for scroll animations
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 },
    );

    document.querySelectorAll(".animate-on-scroll").forEach((el) => {
      observerRef.current.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <div className="landing">
      <SEO 
        title="Ace Your Next Interview" 
        description="The ultimate AI-powered interview preparation platform. Analyze your resume, get personalized questions, and master your career goals."
      />
      {/* Navbar */}

      <nav className="landing-nav">
        <div className="landing-nav__logo">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ff2d78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/></svg>
          <span>InterviewForge</span>
        </div>
        <div className="landing-nav__actions">
          <button className="nav-btn nav-btn--ghost" onClick={() => navigate("/login")}>
            Log In
          </button>
          <button className="nav-btn nav-btn--primary" onClick={() => navigate("/register")}>
            Get Started Free
          </button>
        </div>
      </nav>

      {/* Hero with Aceternity Spotlight */}
      <section className="hero">
        <Spotlight className="acet-spotlight--hero" fill="#ff2d78" />
        <div className="acet-grid-backdrop" aria-hidden="true" />
        <div className="hero__glow" />
        <div className="hero__content">
          <div className="hero__badge">🚀 AI-Powered Interview Preparation</div>
          <h1>
            Ace Your Next Interview
            <br />
            with <span className="hero__highlight">AI Precision</span>
          </h1>
          <p className="hero__subtitle">
            Upload your resume, paste the job description, and let our AI generate
            a personalized interview strategy — complete with tailored questions,
            skill gap analysis, and a day-by-day preparation plan.
          </p>
          <div className="hero__cta">
            <HoverBorderGradient onClick={() => navigate("/register")}>
              Start Free — No Credit Card
            </HoverBorderGradient>
            <button className="cta-btn cta-btn--ghost" onClick={() => document.getElementById("features").scrollIntoView({ behavior: "smooth" })}>
              See How It Works ↓
            </button>
          </div>
          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-value">10,000+</span>
              <span className="hero__stat-label">Strategies Generated</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-value">85%</span>
              <span className="hero__stat-label">Avg Match Improvement</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-value">30s</span>
              <span className="hero__stat-label">Generation Time</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features─ */}
      <section id="features" className="features">
        <h2 className="section-title animate-on-scroll">
          Everything You Need to <span className="text-accent">Land the Job</span>
        </h2>
        <div className="features-grid">
          <FeatureCard
            icon="🎯"
            title="AI Match Score"
            description="Get an instant, honest score of how well your profile fits the target role — no sugarcoating."
          />
          <FeatureCard
            icon="💡"
            title="Tailored Questions"
            description="Receive technical and behavioral questions custom-built for your exact job description and experience level."
          />
          <FeatureCard
            icon="📋"
            title="Preparation Plan"
            description="A day-by-day action plan that tells you exactly what to study, practice, and build before interview day."
          />
          <FeatureCard
            icon="📝"
            title="Resume Fixer AI"
            description="Our AI rewrites your resume to maximize ATS compatibility and highlight the skills that matter most."
          />
          <FeatureCard
            icon="🔖"
            title="Bookmark & Track"
            description="Save your toughest questions and track your progress across multiple applications."
          />
          <FeatureCard
            icon="📊"
            title="Progress Dashboard"
            description="Visualize your improvement over time with match score trends and interview readiness metrics."
          />
        </div>
      </section>

      {/* How It Works─ */}
      <section className="how-it-works">
        <h2 className="section-title animate-on-scroll">
          Three Steps to <span className="text-accent">Interview Ready</span>
        </h2>
        <div className="steps">
          <Step number="1" title="Paste the Job Description" description="Copy the full job posting into InterviewForge. Our AI parses every requirement." />
          <div className="step-connector" />
          <Step number="2" title="Upload Your Resume" description="Upload your PDF resume or write a quick self-description. We handle both." />
          <div className="step-connector" />
          <Step number="3" title="Get Your Strategy" description="In ~30 seconds, receive your personalized report with questions, gaps, and a prep plan." />
        </div>
      </section>

      {/* Pricing */}
      <section className="pricing">
        <h2 className="section-title animate-on-scroll">
          Simple, <span className="text-accent">Transparent</span> Pricing
        </h2>
        <div className="pricing-grid">
          <div className="pricing-card animate-on-scroll">
            <h3>Free</h3>
            <div className="pricing-card__price">
              $0 <span>/month</span>
            </div>
            <ul className="pricing-card__features">
              <li>✅ 10 AI reports per month</li>
              <li>✅ Resume analysis</li>
              <li>✅ Question bookmarking</li>
              <li>✅ Progress dashboard</li>
              <li>❌ Resume Fixer AI</li>
              <li>❌ Priority generation</li>
            </ul>
            <button className="cta-btn cta-btn--ghost" onClick={() => navigate("/register")}>
              Get Started
            </button>
          </div>
          <div className="pricing-card pricing-card--featured animate-on-scroll">
            <div className="pricing-card__badge">Coming Soon</div>
            <h3>Pro</h3>
            <div className="pricing-card__price">
              $9 <span>/month</span>
            </div>
            <ul className="pricing-card__features">
              <li>✅ Unlimited AI reports</li>
              <li>✅ Resume analysis</li>
              <li>✅ Question bookmarking</li>
              <li>✅ Progress dashboard</li>
              <li>✅ Resume Fixer AI</li>
              <li>✅ Priority generation</li>
            </ul>
            <button className="cta-btn cta-btn--primary" disabled>
              Coming Soon
            </button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="final-cta animate-on-scroll">
        <h2>Ready to Ace Your Interview?</h2>
        <p>Join thousands of job seekers who landed their dream roles with InterviewForge.</p>
        <button className="cta-btn cta-btn--primary cta-btn--lg" onClick={() => navigate("/register")}>
          Start Free Today
        </button>
      </section>

      {/* Footer─ */}
      <footer className="landing-footer">
        <div className="landing-footer__brand">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ff2d78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/></svg>
          <span>InterviewForge</span>
        </div>
        <p>© {new Date().getFullYear()} InterviewForge. Built for ambitious job seekers.</p>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }) => (
  <CardSpotlight className="feature-card animate-on-scroll">
    <span className="feature-card__icon">{icon}</span>
    <h3>{title}</h3>
    <p>{description}</p>
  </CardSpotlight>
);

const Step = ({ number, title, description }) => (
  <div className="step animate-on-scroll">
    <div className="step__number">{number}</div>
    <h3>{title}</h3>
    <p>{description}</p>
  </div>
);

export default Landing;
