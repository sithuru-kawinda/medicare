import { useState, useEffect, useRef } from "react";
import { Icon } from "../common/Icon";
import { PATHS } from "../common/Icon";
import { Badge } from "../common/Badge";

export const HomePage = ({ onEnter }) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  // Refs for sections
  const heroRef = useRef(null);
  const featuresRef = useRef(null);
  const testimonialsRef = useRef(null);
  const techRef = useRef(null);
  const roadmapRef = useRef(null);

  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1024);
    };
    
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Detect active section for highlighting
      const sections = [
        { id: "hero", ref: heroRef },
        { id: "features", ref: featuresRef },
        { id: "testimonials", ref: testimonialsRef },
        { id: "tech", ref: techRef },
        { id: "roadmap", ref: roadmapRef }
      ];
      
      let current = "hero";
      for (const section of sections) {
        if (section.ref.current) {
          const rect = section.ref.current.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            current = section.id;
            break;
          }
        }
      }
      setActiveSection(current);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => {
      window.removeEventListener('resize', checkScreenSize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Smooth scroll to section with natural easing
  const scrollToSection = (sectionId) => {
    let element = null;
    switch(sectionId) {
      case "hero":
        element = heroRef.current;
        break;
      case "features":
        element = featuresRef.current;
        break;
      case "testimonials":
        element = testimonialsRef.current;
        break;
      case "tech":
        element = techRef.current;
        break;
      case "roadmap":
        element = roadmapRef.current;
        break;
      default:
        element = heroRef.current;
    }
    
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
    setMobileMenuOpen(false);
  };

  const features = [
    { icon: "fleet", title: "Fleet Dispatch", desc: "Real-time vehicle tracking and medical team deployment for home visits.", color: "#3b82f6", gradient: "linear-gradient(135deg, #3b82f6, #60a5fa)" },
    { icon: "mobile", title: "Staff Mobile PWA", desc: "Doctors manage visits, record diagnoses, and dispense medicines offline.", color: "#06b6d4", gradient: "linear-gradient(135deg, #06b6d4, #22d3ee)" },
    { icon: "invoice", title: "Smart Billing", desc: "Auto-calculated invoices with consultation, travel, and medicine costs.", color: "#f59e0b", gradient: "linear-gradient(135deg, #f59e0b, #fbbf24)" },
    { icon: "box", title: "Inventory Control", desc: "Track medicines across warehouses with expiry and low-stock alerts.", color: "#8b5cf6", gradient: "linear-gradient(135deg, #8b5cf6, #a78bfa)" },
    { icon: "opd", title: "OPD Management", desc: "Queue system, digital prescriptions, and same-day consultation billing.", color: "#ef4444", gradient: "linear-gradient(135deg, #ef4444, #f87171)" },
    { icon: "bell", title: "Smart Notifications", desc: "SMS and email alerts for appointments, invoices, and follow-ups.", color: "#10b981", gradient: "linear-gradient(135deg, #10b981, #34d399)" },
  ];
  
  const stats = [
    { number: "2,400+", label: "Patients Served", icon: "users", color: "#3b82f6" },
    { number: "98%", label: "On-Time Dispatch", icon: "time", color: "#10b981" },
    { number: "24/7", label: "Support Available", icon: "heart", color: "#f59e0b" },
    { number: "6", label: "Core Modules", icon: "check", color: "#8b5cf6" }
  ];
  
  const testimonials = [
    { name: "Dr. Sarah Mitchell", role: "Medical Director", text: "MediCare transformed how we manage home visits. The mobile app is a game-changer!", avatar: "SM", rating: 5 },
    { name: "Mr. Kamal Perera", role: "Operations Manager", text: "Fleet management and billing integration saved us hours of manual work daily.", avatar: "KP", rating: 5 },
    { name: "Nurse Priya Silva", role: "Senior Nurse", text: "Easy to use, even in remote areas. Offline mode works perfectly!", avatar: "PS", rating: 5 }
  ];
  
  // Medical & Healthcare Focused Tech Stack
  const medicalTechStack = [
    { 
      name: "Telemedicine API", 
      sub: "Video Consultation", 
      color: "#3b82f6", 
      icon: "video",
      description: "Secure HIPAA-compliant video calls"
    },
    { 
      name: "EMR System", 
      sub: "Electronic Medical Records", 
      color: "#10b981", 
      icon: "file-text",
      description: "Digital patient records management"
    },
    { 
      name: "GPS Tracking", 
      sub: "Real-time Location", 
      color: "#f59e0b", 
      icon: "map-pin",
      description: "Fleet and staff location tracking"
    },
    { 
      name: "SMS Gateway", 
      sub: "Appointment Reminders", 
      color: "#8b5cf6", 
      icon: "message-square",
      description: "Automated patient notifications"
    },
    { 
      name: "Payment Gateway", 
      sub: "Secure Transactions", 
      color: "#ef4444", 
      icon: "credit-card",
      description: "Online billing & payments"
    },
    { 
      name: "Analytics Engine", 
      sub: "Healthcare Insights", 
      color: "#06b6d4", 
      icon: "bar-chart",
      description: "Real-time operational metrics"
    }
  ];
  
  // Medical Compliance Features
  const complianceFeatures = [
    { name: "HIPAA Compliant", desc: "Patient data protection", icon: "shield", color: "#3b82f6" },
    { name: "GDPR Ready", desc: "Privacy standards", icon: "check-circle", color: "#10b981" },
    { name: "SSL Encryption", desc: "Secure data transfer", icon: "lock", color: "#f59e0b" },
    { name: "Audit Trail", desc: "Activity logging", icon: "clock", color: "#8b5cf6" }
  ];

  const navItems = [
    { id: "hero", label: "Home", icon: "home" },
    { id: "features", label: "Features", icon: "star" },
    { id: "testimonials", label: "Testimonials", icon: "heart" },
    { id: "tech", label: "Technology", icon: "box" },
    { id: "roadmap", label: "Roadmap", icon: "chart" }
  ];

  return (
    <div style={{ minHeight: "100vh", overflowX: "hidden", background: "#ffffff" }}>
      {/* Navigation Bar */}
      <nav style={{ 
        position: "fixed", 
        top: 0, 
        left: 0,
        right: 0,
        zIndex: 1000, 
        background: scrolled ? "rgba(255,255,255,0.98)" : "rgba(255,255,255,0.95)", 
        backdropFilter: "blur(12px)", 
        borderBottom: scrolled ? "1px solid #e2e8f0" : "1px solid transparent",
        padding: "0 clamp(16px, 5vw, 48px)", 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "space-between", 
        height: "clamp(64px, 10vh, 72px)",
        transition: "all 0.3s ease",
        boxShadow: scrolled ? "0 4px 20px rgba(0,0,0,0.05)" : "none"
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "clamp(8px, 2vw, 12px)", cursor: "pointer" }} onClick={() => scrollToSection("hero")}>
          <div style={{ 
            width: "clamp(36px, 6vw, 42px)", 
            height: "clamp(36px, 6vw, 42px)", 
            borderRadius: "clamp(10px, 2vw, 12px)", 
            background: "linear-gradient(135deg, #3b82f6, #60a5fa)", 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center", 
            boxShadow: "0 8px 20px rgba(59,130,246,0.25)"
          }}>
            <Icon path={PATHS.heart} size={20} color="white" />
          </div>
          <span style={{ 
            fontFamily: "var(--font-display)", 
            fontWeight: 800, 
            fontSize: "clamp(18px, 4vw, 22px)", 
            letterSpacing: "-0.02em", 
            background: "linear-gradient(135deg, #0f172a, #1e293b)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text"
          }}>
            Medi<span style={{ background: "linear-gradient(135deg, #3b82f6, #60a5fa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Care</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        {!isMobile && (
          <div style={{ 
            display: "flex", 
            gap: "clamp(4px, 1vw, 8px)", 
            background: "#f8fafc", 
            padding: "6px", 
            borderRadius: "60px", 
            border: "1px solid #e2e8f0"
          }}>
            {navItems.map(item => {
              const isActive = activeSection === item.id;
              return (
                <button 
                  key={item.id} 
                  onClick={() => scrollToSection(item.id)}
                  style={{ 
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    background: isActive ? "white" : "transparent", 
                    border: "none", 
                    color: isActive ? "#3b82f6" : "#475569", 
                    fontSize: "clamp(13px, 2vw, 14px)", 
                    cursor: "pointer", 
                    padding: "clamp(8px, 1.5vw, 10px) clamp(18px, 2.5vw, 24px)", 
                    borderRadius: "40px", 
                    fontFamily: "var(--font-body)", 
                    fontWeight: isActive ? 600 : 500, 
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                  }}
                  onMouseEnter={e => { 
                    if (!isActive) {
                      e.currentTarget.style.background = "rgba(255,255,255,0.8)"; 
                      e.currentTarget.style.color = "#3b82f6"; 
                    } 
                  }}
                  onMouseLeave={e => { 
                    if (!isActive) {
                      e.currentTarget.style.background = "transparent"; 
                      e.currentTarget.style.color = "#475569"; 
                    } 
                  }}>
                  <Icon path={PATHS[item.icon]} size={14} color="currentColor" />
                  <span>{item.label}</span>
                  {isActive && (
                    <div style={{
                      position: "absolute",
                      bottom: -6,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "24px",
                      height: "3px",
                      background: "linear-gradient(90deg, #3b82f6, #60a5fa)",
                      borderRadius: "3px"
                    }} />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Launch Button - Hide on Mobile */}
        {!isMobile && (
          <button 
            className="btn-primary" 
            onClick={onEnter} 
            style={{ 
              padding: "clamp(10px, 2vw, 12px) clamp(28px, 5vw, 36px)", 
              fontSize: "clamp(13px, 3vw, 14px)", 
              borderRadius: 40,
              whiteSpace: "nowrap",
              background: "linear-gradient(135deg, #3b82f6, #60a5fa)",
              boxShadow: "0 4px 14px rgba(59,130,246,0.3)"
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 25px rgba(59,130,246,0.4)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 14px rgba(59,130,246,0.3)"; }}>
            Get Started <Icon path={PATHS.arrow} size={14} color="white" />
          </button>
        )}

        {/* Mobile Menu Button */}
        {isMobile && (
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              background: "#f8fafc",
              border: "1px solid #e2e8f0",
              cursor: "pointer",
              padding: "10px",
              borderRadius: "12px",
              color: "#475569"
            }}
          >
            <Icon path={PATHS.menu} size={20} color="currentColor" />
          </button>
        )}
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobile && mobileMenuOpen && (
        <>
          <div 
            onClick={() => setMobileMenuOpen(false)}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(0,0,0,0.5)",
              zIndex: 999,
              animation: "fadeIn 0.3s ease"
            }}
          />
          <div style={{
            position: "fixed",
            top: "clamp(64px, 10vh, 72px)",
            left: 16,
            right: 16,
            background: "white",
            borderRadius: "24px",
            boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
            zIndex: 1000,
            padding: "16px",
            animation: "slideInFromLeft 0.3s ease",
            border: "1px solid #e2e8f0"
          }}>
            {navItems.map(item => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    textAlign: "left",
                    padding: "14px 16px",
                    background: isActive ? "#eff6ff" : "transparent",
                    border: "none",
                    fontSize: "15px",
                    fontWeight: isActive ? 600 : 500,
                    color: isActive ? "#3b82f6" : "#334155",
                    cursor: "pointer",
                    borderRadius: 12,
                    marginBottom: 4
                  }}
                >
                  <Icon path={PATHS[item.icon]} size={18} color={isActive ? "#3b82f6" : "#64748b"} />
                  <span>{item.label}</span>
                  {isActive && (
                    <div style={{ marginLeft: "auto", width: 6, height: 6, borderRadius: "50%", background: "#3b82f6" }} />
                  )}
                </button>
              );
            })}
            <div style={{ height: 1, background: "#e2e8f0", margin: "12px 0" }} />
            <button
              onClick={onEnter}
              style={{
                width: "100%",
                padding: "14px 16px",
                background: "linear-gradient(135deg, #3b82f6, #60a5fa)",
                border: "none",
                borderRadius: 12,
                fontSize: "15px",
                fontWeight: 600,
                color: "white",
                cursor: "pointer",
                marginTop: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8
              }}
            >
              Get Started <Icon path={PATHS.arrow} size={14} color="white" />
            </button>
          </div>
        </>
      )}

      {/* Hero Section */}
      <section ref={heroRef} id="hero" style={{ 
        position: "relative", 
        padding: "clamp(100px, 15vh, 140px) clamp(16px, 5vw, 48px) clamp(80px, 12vh, 120px)", 
        textAlign: "center", 
        overflow: "hidden",
        background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 50%, #eff6ff 100%)",
        scrollMarginTop: "80px"
      }}>
        <div style={{ position: "absolute", top: "20%", left: "10%", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)", animation: "float 20s infinite" }} />
        <div style={{ position: "absolute", bottom: "10%", right: "5%", width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle, rgba(96,165,250,0.08) 0%, transparent 70%)", animation: "float 25s infinite reverse" }} />
        
        <div style={{ position: "relative", maxWidth: "min(100%, 900px)", margin: "0 auto" }}>
          <div className="fade-up" style={{ 
            display: "inline-flex", 
            alignItems: "center", 
            gap: "clamp(8px, 2vw, 12px)", 
            background: "rgba(59,130,246,0.1)", 
            border: "1px solid rgba(59,130,246,0.2)", 
            borderRadius: 100, 
            padding: "clamp(6px, 1.5vw, 8px) clamp(16px, 4vw, 24px)", 
            marginBottom: "clamp(24px, 5vh, 40px)"
          }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#3b82f6", animation: "blink 1.5s infinite" }} />
            <span style={{ fontSize: "clamp(11px, 2.5vw, 13px)", fontWeight: 600, color: "#3b82f6" }}>
              🚀 Platform Live · Colombo, Sri Lanka
            </span>
          </div>
          
          <h1 className="fade-up fade-up-1" style={{ 
            fontFamily: "var(--font-display)", 
            fontSize: "clamp(36px, 8vw, 72px)", 
            fontWeight: 800, 
            lineHeight: 1.2, 
            letterSpacing: "-0.03em", 
            marginBottom: "clamp(20px, 4vh, 32px)", 
            background: "linear-gradient(135deg, #0f172a, #1e293b)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            Home Healthcare<br />
            <span style={{ 
              background: "linear-gradient(135deg, #3b82f6, #60a5fa, #8b5cf6)", 
              WebkitBackgroundClip: "text", 
              WebkitTextFillColor: "transparent"
            }}>
              Reimagined.
            </span>
          </h1>
          
          <p className="fade-up fade-up-2" style={{ 
            fontSize: "clamp(16px, 3vw, 20px)", 
            color: "#475569", 
            lineHeight: 1.6, 
            marginBottom: "clamp(32px, 6vh, 48px)", 
            maxWidth: "min(100%, 680px)", 
            margin: "0 auto"
          }}>
            Complete end-to-end platform for medical teams, home visits, fleet dispatch, billing, inventory, and OPD management.
          </p>
          
          <div className="fade-up fade-up-3" style={{ 
            display: "flex", 
            gap: "clamp(12px, 3vw, 20px)", 
            justifyContent: "center", 
            flexWrap: "wrap"
          }}>
            <button onClick={onEnter} style={{ 
              padding: "clamp(14px, 3vw, 16px) clamp(32px, 6vw, 48px)", 
              fontSize: "clamp(14px, 3vw, 16px)", 
              borderRadius: 60,
              background: "linear-gradient(135deg, #3b82f6, #60a5fa)",
              border: "none",
              color: "white",
              fontWeight: 600,
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              boxShadow: "0 8px 20px rgba(59,130,246,0.3)"
            }}>
              Start Free Trial <Icon path={PATHS.arrow} size={16} color="white" />
            </button>
            <button style={{ 
              padding: "clamp(14px, 3vw, 16px) clamp(28px, 5vw, 40px)", 
              fontSize: "clamp(14px, 3vw, 16px)", 
              borderRadius: 60,
              background: "white",
              border: "1px solid #e2e8f0",
              color: "#334155",
              fontWeight: 500,
              cursor: "pointer"
            }}>
              Watch Demo
            </button>
          </div>
          
          {/* Stats Grid */}
          <div className="fade-up fade-up-4" style={{ 
            marginTop: "clamp(48px, 8vh, 80px)", 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))", 
            gap: "clamp(16px, 3vw, 24px)",
            background: "rgba(255,255,255,0.8)",
            backdropFilter: "blur(10px)",
            borderRadius: "clamp(24px, 4vw, 32px)",
            padding: "clamp(24px, 4vw, 32px)",
            border: "1px solid rgba(226,232,240,0.6)"
          }}>
            {stats.map((stat, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ 
                  width: "clamp(48px, 8vw, 56px)", 
                  height: "clamp(48px, 8vw, 56px)", 
                  borderRadius: "clamp(16px, 2.5vw, 20px)", 
                  background: `linear-gradient(135deg, ${stat.color}10, ${stat.color}20)`, 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center", 
                  margin: "0 auto 16px"
                }}>
                  <Icon path={PATHS[stat.icon]} size={24} color={stat.color} />
                </div>
                <div style={{ 
                  fontFamily: "var(--font-display)", 
                  fontSize: "clamp(28px, 5vw, 36px)", 
                  fontWeight: 800, 
                  background: `linear-gradient(135deg, ${stat.color}, ${stat.color}80)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent"
                }}>
                  {stat.number}
                </div>
                <div style={{ fontSize: "clamp(13px, 3vw, 14px)", color: "#64748b", marginTop: 8 }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} id="features" style={{ 
        padding: "clamp(60px, 10vh, 100px) clamp(16px, 5vw, 48px)", 
        maxWidth: 1280, 
        margin: "0 auto",
        scrollMarginTop: "80px"
      }}>
        <div style={{ textAlign: "center", marginBottom: "clamp(48px, 8vh, 64px)" }}>
          <span style={{ 
            fontSize: "clamp(12px, 2.5vw, 13px)", 
            fontWeight: 700, 
            color: "#3b82f6", 
            textTransform: "uppercase", 
            letterSpacing: "0.1em",
            background: "#eff6ff",
            padding: "6px 16px",
            borderRadius: 100,
            display: "inline-block"
          }}>
            ⚡ Powerful Features
          </span>
          <h2 style={{ 
            fontFamily: "var(--font-display)", 
            fontSize: "clamp(28px, 6vw, 44px)", 
            fontWeight: 800, 
            marginTop: "clamp(16px, 3vh, 24px)", 
            color: "#0f172a" 
          }}>
            Everything you need to succeed
          </h2>
          <p style={{ fontSize: "clamp(15px, 3vw, 17px)", color: "#64748b", maxWidth: "min(100%, 600px)", margin: "clamp(12px, 3vh, 16px) auto 0" }}>
            Complete healthcare management platform with intelligent automation
          </p>
        </div>
        
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", 
          gap: "clamp(20px, 3vw, 28px)" 
        }}>
          {features.map((f, i) => (
            <div key={f.title} className="fade-up" style={{ 
              background: "white", 
              border: "1px solid #e2e8f0", 
              borderRadius: "clamp(20px, 3vw, 24px)", 
              padding: "clamp(24px, 4vw, 32px)", 
              transition: "all 0.3s"
            }}
              onMouseEnter={e => { 
                e.currentTarget.style.transform = "translateY(-8px)"; 
                e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.1)"; 
                e.currentTarget.style.borderColor = f.color;
              }}
              onMouseLeave={e => { 
                e.currentTarget.style.transform = "translateY(0)"; 
                e.currentTarget.style.boxShadow = "none"; 
                e.currentTarget.style.borderColor = "#e2e8f0"; 
              }}>
              <div style={{ 
                width: "clamp(56px, 8vw, 64px)", 
                height: "clamp(56px, 8vw, 64px)", 
                borderRadius: "clamp(16px, 2.5vw, 20px)", 
                background: `linear-gradient(135deg, ${f.color}15, ${f.color}25)`, 
                display: "flex", 
                alignItems: "center", 
                justifyContent: "center", 
                marginBottom: "clamp(20px, 3vh, 24px)" 
              }}>
                <Icon path={PATHS[f.icon]} size={28} color={f.color} />
              </div>
              <h3 style={{ 
                fontFamily: "var(--font-display)", 
                fontSize: "clamp(18px, 4vw, 20px)", 
                fontWeight: 700, 
                marginBottom: "clamp(12px, 2vh, 16px)", 
                color: "#0f172a" 
              }}>
                {f.title}
              </h3>
              <p style={{ fontSize: "clamp(14px, 3vw, 15px)", color: "#64748b", lineHeight: 1.6, margin: 0 }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section ref={testimonialsRef} id="testimonials" style={{ 
        padding: "clamp(60px, 10vh, 100px) clamp(16px, 5vw, 48px)", 
        background: "linear-gradient(135deg, #f8fafc, #ffffff)",
        borderTop: "1px solid #e2e8f0",
        borderBottom: "1px solid #e2e8f0",
        scrollMarginTop: "80px"
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
          <span style={{ 
            fontSize: "clamp(12px, 2.5vw, 13px)", 
            fontWeight: 700, 
            color: "#3b82f6", 
            textTransform: "uppercase", 
            letterSpacing: "0.1em",
            background: "#eff6ff",
            padding: "6px 16px",
            borderRadius: 100,
            display: "inline-block"
          }}>
            ❤️ Trusted by Healthcare Professionals
          </span>
          <h2 style={{ 
            fontFamily: "var(--font-display)", 
            fontSize: "clamp(28px, 6vw, 44px)", 
            fontWeight: 800, 
            marginTop: "clamp(16px, 3vh, 24px)", 
            color: "#0f172a" 
          }}>
            What our users say
          </h2>
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", 
            gap: "clamp(20px, 3vw, 28px)", 
            marginTop: "clamp(40px, 6vh, 56px)" 
          }}>
            {testimonials.map((t, i) => (
              <div key={i} style={{ 
                background: "white", 
                borderRadius: "clamp(20px, 3vw, 24px)", 
                padding: "clamp(24px, 4vw, 32px)", 
                border: "1px solid #e2e8f0",
                transition: "all 0.3s",
                textAlign: "left"
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.08)"; }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                  <div style={{ 
                    width: 48, height: 48, borderRadius: "50%", 
                    background: "linear-gradient(135deg, #3b82f6, #60a5fa)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "white", fontWeight: 700, fontSize: 16
                  }}>
                    {t.avatar}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, color: "#0f172a" }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: "#64748b" }}>{t.role}</div>
                  </div>
                </div>
                <p style={{ fontSize: "clamp(14px, 3vw, 15px)", color: "#475569", lineHeight: 1.6, margin: "0 0 12px" }}>"{t.text}"</p>
                <div style={{ color: "#f59e0b", fontSize: 14 }}>★★★★★</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Medical Technology Stack Section */}
      <section ref={techRef} id="tech" style={{ 
        padding: "clamp(60px, 10vh, 100px) clamp(16px, 5vw, 48px)", 
        maxWidth: 1200, 
        margin: "0 auto",
        scrollMarginTop: "80px"
      }}>
        <div style={{ textAlign: "center", marginBottom: "clamp(40px, 6vh, 56px)" }}>
          <span style={{ 
            fontSize: "clamp(12px, 2.5vw, 13px)", 
            fontWeight: 700, 
            color: "#3b82f6", 
            textTransform: "uppercase", 
            letterSpacing: "0.1em",
            background: "#eff6ff",
            padding: "6px 16px",
            borderRadius: 100,
            display: "inline-block"
          }}>
            🏥 Medical Technology Stack
          </span>
          <h2 style={{ 
            fontFamily: "var(--font-display)", 
            fontSize: "clamp(28px, 6vw, 40px)", 
            fontWeight: 800, 
            marginTop: "clamp(16px, 3vh, 24px)", 
            color: "#0f172a" 
          }}>
            Enterprise-grade healthcare infrastructure
          </h2>
          <p style={{ fontSize: "clamp(14px, 3vw, 16px)", color: "#64748b", maxWidth: "min(100%, 600px)", margin: "clamp(12px, 3vh, 16px) auto 0" }}>
            Built with medical industry standards and best practices
          </p>
        </div>

        {/* Main Tech Stack Grid */}
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", 
          gap: "clamp(20px, 3vw, 28px)", 
          marginBottom: "clamp(40px, 6vh, 56px)"
        }}>
          {medicalTechStack.map((tech, i) => (
            <div key={i} style={{ 
              background: "white", 
              border: `1px solid ${tech.color}20`, 
              borderRadius: "clamp(20px, 3vw, 24px)", 
              padding: "clamp(24px, 4vw, 32px)", 
              textAlign: "center",
              transition: "all 0.3s"
            }}
              onMouseEnter={e => { 
                e.currentTarget.style.transform = "translateY(-6px)"; 
                e.currentTarget.style.boxShadow = `0 20px 40px ${tech.color}15`;
                e.currentTarget.style.borderColor = tech.color;
              }}
              onMouseLeave={e => { 
                e.currentTarget.style.transform = "translateY(0)"; 
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.borderColor = `${tech.color}20`;
              }}>
              <div style={{ 
                width: "clamp(60px, 8vw, 70px)", 
                height: "clamp(60px, 8vw, 70px)", 
                borderRadius: "clamp(18px, 2.5vw, 22px)", 
                background: `linear-gradient(135deg, ${tech.color}10, ${tech.color}20)`, 
                display: "flex", 
                alignItems: "center", 
                justifyContent: "center", 
                margin: "0 auto 20px",
                border: `1px solid ${tech.color}30`
              }}>
                <Icon path={PATHS[tech.icon] || PATHS.box} size={32} color={tech.color} />
              </div>
              <div style={{ 
                fontSize: "clamp(18px, 4vw, 20px)", 
                fontWeight: 700, 
                color: tech.color, 
                marginBottom: 8 
              }}>
                {tech.name}
              </div>
              <div style={{ 
                fontSize: "clamp(13px, 3vw, 14px)", 
                color: "#64748b", 
                marginBottom: 12,
                fontWeight: 500
              }}>
                {tech.sub}
              </div>
              <p style={{ 
                fontSize: "clamp(12px, 2.5vw, 13px)", 
                color: "#94a3b8", 
                lineHeight: 1.5,
                margin: 0
              }}>
                {tech.description}
              </p>
            </div>
          ))}
        </div>

        {/* Compliance & Security Section */}
        <div style={{ 
          background: "linear-gradient(135deg, #f8fafc, #ffffff)",
          borderRadius: "clamp(24px, 4vw, 32px)",
          padding: "clamp(32px, 5vw, 48px)",
          border: "1px solid #e2e8f0",
          marginTop: "clamp(20px, 3vh, 32px)"
        }}>
          <div style={{ textAlign: "center", marginBottom: "clamp(24px, 4vh, 32px)" }}>
            <span style={{ 
              fontSize: "clamp(11px, 2.5vw, 12px)", 
              fontWeight: 700, 
              color: "#10b981", 
              textTransform: "uppercase",
              background: "#d1fae5",
              padding: "4px 12px",
              borderRadius: 20,
              display: "inline-block"
            }}>
              🔒 Security & Compliance
            </span>
            <h3 style={{ 
              fontSize: "clamp(20px, 5vw, 26px)", 
              fontWeight: 700, 
              marginTop: "clamp(12px, 2vh, 16px)", 
              color: "#0f172a" 
            }}>
              Healthcare-grade security standards
            </h3>
          </div>
          
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", 
            gap: "clamp(16px, 3vw, 24px)" 
          }}>
            {complianceFeatures.map((item, i) => (
              <div key={i} style={{ 
                display: "flex", 
                alignItems: "center", 
                gap: "clamp(12px, 2vw, 16px)",
                padding: "clamp(16px, 3vw, 20px)",
                background: "white",
                borderRadius: "clamp(16px, 2.5vw, 20px)",
                border: `1px solid ${item.color}20`
              }}>
                <div style={{ 
                  width: "clamp(40px, 6vw, 48px)", 
                  height: "clamp(40px, 6vw, 48px)", 
                  borderRadius: "clamp(12px, 2vw, 14px)", 
                  background: `${item.color}10`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0
                }}>
                  <Icon path={PATHS[item.icon]} size={24} color={item.color} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: "#0f172a", fontSize: "clamp(14px, 3vw, 16px)" }}>{item.name}</div>
                  <div style={{ fontSize: "clamp(12px, 2.5vw, 13px)", color: "#64748b" }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section ref={roadmapRef} id="roadmap" style={{ 
        padding: "clamp(60px, 10vh, 100px) clamp(16px, 5vw, 48px)", 
        background: "linear-gradient(135deg, #f8fafc, #ffffff)",
        borderTop: "1px solid #e2e8f0",
        scrollMarginTop: "80px"
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
          <span style={{ 
            fontSize: "clamp(12px, 2.5vw, 13px)", 
            fontWeight: 700, 
            color: "#3b82f6", 
            textTransform: "uppercase", 
            letterSpacing: "0.1em",
            background: "#eff6ff",
            padding: "6px 16px",
            borderRadius: 100,
            display: "inline-block"
          }}>
            🗺️ Product Roadmap
          </span>
          <h2 style={{ 
            fontFamily: "var(--font-display)", 
            fontSize: "clamp(28px, 6vw, 40px)", 
            fontWeight: 800, 
            marginTop: "clamp(16px, 3vh, 24px)", 
            color: "#0f172a" 
          }}>
            Our journey to excellence
          </h2>
          
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", 
            gap: "clamp(20px, 3vw, 28px)", 
            marginTop: "clamp(40px, 6vh, 56px)" 
          }}>
            {[
              { phase: "Phase 1", title: "Foundation", items: ["Admin & Fleet", "Mobile PWA", "Billing"], color: "#3b82f6", status: "Completed", icon: "check" },
              { phase: "Phase 2", title: "Expansion", items: ["Inventory", "Stock Alerts", "Vehicle Kits"], color: "#8b5cf6", status: "In Progress", icon: "time" },
              { phase: "Phase 3", title: "Integration", items: ["OPD Module", "Analytics", "API"], color: "#f59e0b", status: "Coming Soon", icon: "star" }
            ].map((m, i) => (
              <div key={i} style={{ 
                background: "white", 
                borderRadius: "clamp(20px, 3vw, 24px)", 
                padding: "clamp(24px, 4vw, 32px)", 
                border: `1px solid ${m.color}20`,
                transition: "all 0.3s"
              }}
                onMouseEnter={e => { 
                  e.currentTarget.style.transform = "translateY(-8px)"; 
                  e.currentTarget.style.borderColor = m.color; 
                  e.currentTarget.style.boxShadow = `0 20px 40px ${m.color}10`;
                }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                  <span style={{ 
                    fontSize: "clamp(12px, 2.5vw, 13px)", 
                    fontWeight: 700, 
                    color: m.color,
                    background: `${m.color}10`,
                    padding: "4px 12px",
                    borderRadius: 20
                  }}>
                    {m.phase}
                  </span>
                  <Badge color={m.status === "Completed" ? "green" : m.status === "In Progress" ? "blue" : "amber"}>{m.status}</Badge>
                </div>
                <h3 style={{ fontSize: "clamp(20px, 4vw, 24px)", fontWeight: 700, marginBottom: 16, color: "#0f172a" }}>{m.title}</h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {m.items.map(item => (
                    <span key={item} style={{ 
                      background: "#f8fafc", 
                      padding: "6px 14px", 
                      borderRadius: 20, 
                      fontSize: "clamp(12px, 2.5vw, 13px)", 
                      color: "#475569",
                      border: "1px solid #e2e8f0"
                    }}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ 
        padding: "clamp(60px, 10vh, 100px) clamp(16px, 5vw, 48px)", 
        textAlign: "center", 
        background: "linear-gradient(135deg, #0f172a, #1e293b)", 
        margin: "0 clamp(16px, 5vw, 48px) clamp(40px, 6vh, 60px)", 
        borderRadius: "clamp(32px, 5vw, 48px)"
      }}>
        <div style={{ maxWidth: "min(100%, 680px)", margin: "0 auto" }}>
          <h2 style={{ 
            fontSize: "clamp(28px, 6vw, 44px)", 
            fontWeight: 800, 
            marginBottom: "clamp(16px, 3vh, 24px)", 
            color: "white" 
          }}>
            Ready to transform your healthcare delivery?
          </h2>
          <p style={{ fontSize: "clamp(15px, 3vw, 17px)", color: "rgba(255,255,255,0.8)", marginBottom: "clamp(28px, 5vh, 36px)" }}>
            Join 100+ healthcare providers using MediCare to streamline operations and improve patient care.
          </p>
          <button 
            onClick={onEnter} 
            style={{ 
              background: "white", 
              color: "#0f172a", 
              border: "none", 
              padding: "clamp(14px, 2.5vw, 16px) clamp(32px, 6vw, 48px)", 
              fontSize: "clamp(14px, 3vw, 16px)", 
              fontWeight: 700, 
              borderRadius: 60, 
              cursor: "pointer",
              display: "inline-flex", 
              alignItems: "center", 
              gap: 10
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.05)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}>
            Get Started Free <Icon path={PATHS.arrow} size={16} color="#0f172a" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ 
        padding: "clamp(32px, 6vh, 48px) clamp(16px, 5vw, 48px)", 
        display: "flex", 
        flexDirection: isMobile ? "column" : "row",
        justifyContent: "space-between", 
        alignItems: "center", 
        gap: "clamp(20px, 4vw, 24px)", 
        background: "#ffffff", 
        borderTop: "1px solid #e2e8f0",
        textAlign: isMobile ? "center" : "left"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ 
            width: "clamp(36px, 6vw, 40px)", 
            height: "clamp(36px, 6vw, 40px)", 
            borderRadius: "clamp(10px, 1.5vw, 12px)", 
            background: "linear-gradient(135deg, #3b82f6, #60a5fa)", 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center" 
          }}>
            <Icon path={PATHS.heart} size={18} color="white" />
          </div>
          <span style={{ fontWeight: 700, fontSize: "clamp(14px, 3vw, 16px)", color: "#0f172a" }}>
            Medi<span style={{ color: "#3b82f6" }}>Care</span>
          </span>
        </div>
        
        <div style={{ display: "flex", gap: "clamp(20px, 4vw, 32px)", flexWrap: "wrap" }}>
          <span style={{ fontSize: "clamp(12px, 2.5vw, 13px)", color: "#64748b", cursor: "pointer" }}>About</span>
          <span style={{ fontSize: "clamp(12px, 2.5vw, 13px)", color: "#64748b", cursor: "pointer" }}>Privacy</span>
          <span style={{ fontSize: "clamp(12px, 2.5vw, 13px)", color: "#64748b", cursor: "pointer" }}>Terms</span>
          <span style={{ fontSize: "clamp(12px, 2.5vw, 13px)", color: "#64748b", cursor: "pointer" }}>Support</span>
        </div>
        
        <span style={{ fontSize: "clamp(11px, 2.5vw, 12px)", color: "#94a3b8" }}>
          © 2026 MediCare Health Systems
        </span>
      </footer>

      <style>{`
        @keyframes slideInFromLeft {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-20px) translateX(10px); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        .fade-up {
          animation: fadeUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) both;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-up-1 { animation-delay: 0.1s; }
        .fade-up-2 { animation-delay: 0.2s; }
        .fade-up-3 { animation-delay: 0.3s; }
        .fade-up-4 { animation-delay: 0.4s; }
      `}</style>
    </div>
  );
};