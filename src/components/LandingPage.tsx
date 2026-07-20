import React, { useState, useEffect, useRef } from "react";
import {
  Zap,
  Layers,
  BarChart3,
  Palette,
  RefreshCw,
  Fingerprint,
  Hourglass,
  ArrowRight,
  Play,
  CheckCircle,
  Menu,
  X,
  Mail,
  MapPin,
  Phone,
  User,
  Shield,
  Star,
  ChevronLeft,
  ChevronRight,
  Send,
  ArrowUp,
  Moon,
  Sun,
  Loader2
} from "lucide-react";

export default function LandingPage() {
  // Theme State
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  // Sticky Navbar state
  const [scrolled, setScrolled] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Active navigation section state
  const [activeSection, setActiveSection] = useState("home");

  // Mobile Menu State
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Typing Effect
  const [typedText, setTypedText] = useState("");
  const phrases = ["SaaS Pipelines.", "Dynamic Interfaces.", "Agile Workspaces.", "High Performance."];

  // Stats Counters
  const [experience, setExperience] = useState(0);
  const [projects, setProjects] = useState(0);
  const [clients, setClients] = useState(0);
  const [countersTriggered, setCountersTriggered] = useState(false);

  // Testimonial Carousel
  const [currentSlide, setCurrentSlide] = useState(0);
  const testimonials = [
    {
      text: "Chrono Landing completely revolutionized how we showcase our internal tools. The glassmorphism aesthetics and performance have been a game-changer for our pitch presentations.",
      name: "Alexander Miller",
      role: "DevOps Engineer, CloudSync",
      initials: "AM",
      gradient: "from-sky-400 to-indigo-500"
    },
    {
      text: "The responsive fixed navbar and fast-loading SVG diagrams are absolutely brilliant. It looks incredibly professional and clean, fitting our brand identity seamlessly.",
      name: "Sophia Laurent",
      role: "Product Manager, ApexDesign",
      initials: "SL",
      gradient: "from-indigo-500 to-cyan-400"
    },
    {
      text: "We saw a noticeable jump in user engagement after adopting Chrono's design framework. The attention to spacing, colors, and microscopic transitions is top tier.",
      name: "Jason Kincaid",
      role: "Lead Architect, QuantOS",
      initials: "JK",
      gradient: "from-cyan-400 to-sky-400"
    }
  ];

  // Contact Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Refs for tracking sections for intersection observer
  const statsContainerRef = useRef<HTMLDivElement | null>(null);

  // 1. Scroll Position Observer
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      
      setScrolled(scrollY > 50);
      setShowBackToTop(scrollY > 400);

      if (totalHeight > 0) {
        setScrollPercent((scrollY / totalHeight) * 100);
      } else {
        setScrollPercent(0);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 2. Active Section Tracker (IntersectionObserver)
  useEffect(() => {
    const sections = ["home", "features", "about", "services", "testimonials", "contact"];
    const observers = sections.map((id) => {
      const element = document.getElementById(id);
      if (!element) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { threshold: 0.3 }
      );

      observer.observe(element);
      return { observer, element };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.element);
      });
    };
  }, []);

  // 3. Typewriter Subtitle Loop
  useEffect(() => {
    let phraseIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let speed = 100;
    let timer: NodeJS.Timeout;

    const runType = () => {
      const currentPhrase = phrases[phraseIdx];
      
      if (deleting) {
        setTypedText(currentPhrase.substring(0, charIdx - 1));
        charIdx--;
        speed = 50;
      } else {
        setTypedText(currentPhrase.substring(0, charIdx + 1));
        charIdx++;
        speed = 120;
      }

      if (!deleting && charIdx === currentPhrase.length) {
        speed = 2000;
        deleting = true;
      } else if (deleting && charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        speed = 500;
      }

      timer = setTimeout(runType, speed);
    };

    runType();
    return () => clearTimeout(timer);
  }, []);

  // 4. Stats Counter Trigger
  useEffect(() => {
    if (countersTriggered) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCountersTriggered(true);
          
          // Experience Counter (12)
          let exp = 0;
          const expInterval = setInterval(() => {
            exp += 1;
            if (exp >= 12) {
              setExperience(12);
              clearInterval(expInterval);
            } else {
              setExperience(exp);
            }
          }, 80);

          // Projects Counter (450)
          let proj = 0;
          const projInterval = setInterval(() => {
            proj += Math.ceil((450 - proj) / 8 + 3);
            if (proj >= 450) {
              setProjects(450);
              clearInterval(projInterval);
            } else {
              setProjects(proj);
            }
          }, 40);

          // Clients Counter (99)
          let cli = 0;
          const cliInterval = setInterval(() => {
            cli += 3;
            if (cli >= 99) {
              setClients(99);
              clearInterval(cliInterval);
            } else {
              setClients(cli);
            }
          }, 35);
        }
      },
      { threshold: 0.5 }
    );

    if (statsContainerRef.current) {
      observer.observe(statsContainerRef.current);
    }

    return () => observer.disconnect();
  }, [countersTriggered]);

  // 5. Toggle Body Theme Class
  const handleThemeToggle = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    if (nextTheme === "light") {
      document.body.classList.add("light");
    } else {
      document.body.classList.remove("light");
    }
  };

  // 6. Testimonial slide navigator
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // 7. Form Verification
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!name.trim()) newErrors.name = "Please enter your full name.";
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!subject.trim()) newErrors.subject = "Please specify a subject.";

    if (message.trim().length < 15) {
      newErrors.message = "Your message must be at least 15 characters long.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    }, 1200);
  };

  // Smooth Anchoring click handler
  const scrollToAnchor = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = element.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({
        top: offset,
        behavior: "smooth"
      });
    }
  };

  // Feature Data
  const features = [
    {
      icon: <Zap className="w-6 h-6 text-sky-400" />,
      title: "Lightning Execution",
      desc: "Perform multi-threaded background actions with speeds exceeding typical hosting containers by over 300%."
    },
    {
      icon: <Layers className="w-6 h-6 text-indigo-400" />,
      title: "Glassmorphic Panel",
      desc: "Beautiful, eye-safe frosted interface layers that align naturally on any device screen size or dynamic display."
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-cyan-400" />,
      title: "Live Telemetry",
      desc: "View detailed visual statistics, process queues, and workspace health via direct local analytics integrations."
    },
    {
      icon: <Palette className="w-6 h-6 text-sky-400" />,
      title: "Theme Adaptive",
      desc: "Switch between light and dark themes smoothly. Colors and contrast values adapt dynamically to your eye health."
    },
    {
      icon: <RefreshCw className="w-6 h-6 text-indigo-400" />,
      title: "Automated Sync",
      desc: "Synchronize your pipeline files, operational configurations, and custom data states instantaneously."
    },
    {
      icon: <Fingerprint className="w-6 h-6 text-cyan-400" />,
      title: "Security Vault",
      desc: "Secure workspace entries and connection keys with advanced modern client-side cryptographic structures."
    }
  ];

  return (
    <div className={`relative transition-colors duration-500 font-sans ${theme === "light" ? "text-slate-800" : "text-slate-200"}`}>
      
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-[4px] bg-gradient-to-r from-[#38BDF8] via-[#22D3EE] to-[#6366F1] z-[1001] transition-all duration-75"
        style={{ width: `${scrollPercent}%` }}
      />

      {/* Floating Blobs */}
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-[#6366F1] opacity-20 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] bg-[#38BDF8] opacity-15 rounded-full blur-[100px] pointer-events-none animate-pulse-slow" style={{ animationDelay: "-3s" }} />
      <div className="absolute top-[40%] left-[60%] w-[300px] h-[300px] bg-[#22D3EE] opacity-10 rounded-full blur-[80px] pointer-events-none animate-pulse-slow" style={{ animationDelay: "-6s" }} />

      {/* Sticky Fixed Header */}
      <header 
        className={`fixed top-0 left-0 w-full h-[75px] flex items-center z-[1000] transition-all duration-300 ${
          scrolled 
            ? "bg-[#050816]/70 light:bg-slate-50/70 border-b border-white/10 light:border-slate-800/10 backdrop-blur-md shadow-lg" 
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="w-full max-w-6xl mx-auto px-6 flex justify-between items-center">
          
          {/* Logo */}
          <button onClick={() => scrollToAnchor("home")} className="flex items-center gap-2.5 group cursor-pointer text-left">
            <div className="w-8 h-8 bg-gradient-to-br from-[#38BDF8] to-[#6366F1] rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Hourglass className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-800 dark:text-white light:text-slate-800">
              Chrono<span className="bg-gradient-to-r from-[#38BDF8] to-[#22D3EE] bg-clip-text text-transparent">Landing</span>
            </span>
          </button>

          {/* Desktop Navigation links */}
          <nav className="hidden md:block">
            <ul className="flex items-center gap-8">
              {["home", "features", "about", "services", "testimonials", "contact"].map((sec) => (
                <li key={sec}>
                  <button
                    onClick={() => scrollToAnchor(sec)}
                    className={`text-sm font-semibold capitalize relative py-1 transition cursor-pointer ${
                      activeSection === sec
                        ? "text-[#38BDF8] font-bold"
                        : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    <span>{sec}</span>
                    {activeSection === sec && (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#38BDF8] to-[#22D3EE] rounded-full" />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Nav Utilities */}
          <div className="flex items-center gap-4">
            <button
              onClick={handleThemeToggle}
              className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/5 text-slate-700 dark:text-slate-300 transition active:scale-95 cursor-pointer"
              title="Toggle Light/Dark Theme"
            >
              {theme === "dark" ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-indigo-600" />}
            </button>
            <button
              onClick={() => scrollToAnchor("contact")}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-[18px] text-xs font-semibold text-white bg-gradient-to-r from-[#38BDF8] to-[#6366F1] hover:shadow-lg hover:shadow-blue-500/20 active:scale-98 transition duration-200 cursor-pointer"
            >
              Get Started
            </button>
            
            {/* Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-10 h-10 rounded-xl flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/5 text-slate-700 dark:text-slate-300 transition active:scale-95 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <div 
        className={`fixed top-[75px] left-0 w-full bg-[#050816]/95 dark:bg-[#050816]/95 light:bg-slate-50/95 backdrop-blur-xl border-b border-white/5 z-[999] transition-all duration-300 overflow-hidden md:hidden ${
          mobileMenuOpen ? "max-h-[360px] py-6 opacity-100" : "max-h-0 py-0 opacity-0 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col items-center gap-5">
          {["home", "features", "about", "services", "testimonials", "contact"].map((sec) => (
            <li key={sec}>
              <button
                onClick={() => scrollToAnchor(sec)}
                className={`text-base capitalize font-semibold tracking-wide ${
                  activeSection === sec
                    ? "text-[#38BDF8]"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                {sec}
              </button>
            </li>
          ))}
          <li className="w-full px-12 pt-2">
            <button
              onClick={() => scrollToAnchor("contact")}
              className="w-full text-center py-2.5 rounded-[18px] text-sm font-semibold text-white bg-gradient-to-r from-[#38BDF8] to-[#6366F1]"
            >
              Get Started
            </button>
          </li>
        </ul>
      </div>

      {/* Hero Section */}
      <section id="home" className="pt-28 pb-20 min-h-screen flex items-center justify-center">
        <div className="w-full max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider text-[#38BDF8] bg-[#38BDF8]/5 border border-[#38BDF8]/20 mb-6 uppercase">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE] animate-pulse shadow-md shadow-[#22D3EE]" />
              SkillCraft Technology Task 1
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-tighter leading-[1.1] text-slate-900 dark:text-white light:text-slate-900">
              Optimize Your <br />
              <span className="bg-gradient-to-r from-[#38BDF8] via-[#22D3EE] to-[#6366F1] bg-clip-text text-transparent font-extrabold">SaaS Operations with </span> <br />
              <span className="text-[#38BDF8] relative typing-cursor font-extrabold">{typedText}</span>
            </h1>

            <p className="mt-6 text-slate-500 dark:text-slate-400 light:text-slate-600 text-sm sm:text-base max-w-xl leading-relaxed">
              Empower your team with a high-performance productivity workspace. Streamline workflows, analyze real-time execution speeds, and manage timeline resources inside a stunning glassmorphism hub.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button
                onClick={() => scrollToAnchor("contact")}
                className="px-8 py-4 bg-white text-[#050816] dark:bg-white dark:text-[#050816] light:bg-slate-900 light:text-white rounded-[18px] font-bold text-sm sm:text-base hover:bg-slate-200 dark:hover:bg-slate-200 light:hover:bg-slate-800 hover:scale-105 active:scale-98 transition-all duration-200 shadow-xl flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollToAnchor("features")}
                className="px-8 py-4 border border-white/10 dark:border-white/10 light:border-slate-800/10 backdrop-blur-lg bg-white/5 dark:bg-white/5 light:bg-black/5 rounded-[18px] text-slate-800 dark:text-slate-200 font-bold text-sm sm:text-base hover:bg-white/10 dark:hover:bg-white/10 light:hover:bg-black/10 hover:scale-105 active:scale-98 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Play className="w-4 h-4 text-[#6366F1] fill-[#6366F1]" />
                <span>Explore Features</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[450px] animate-float">
              
              {/* Premium HTML Mockup based on Clean Minimalism Design */}
              <div className="w-full aspect-video backdrop-blur-xl bg-white/5 border border-white/10 rounded-[24px] p-6 shadow-2xl relative overflow-hidden select-none">
                <div className="flex items-center justify-between mb-6">
                  <div className="space-y-1.5 text-left">
                    <div className="w-24 h-2 bg-white/20 rounded"></div>
                    <div className="w-16 h-2 bg-white/10 rounded"></div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#38BDF8] to-[#6366F1] shadow-lg shadow-indigo-500/30 flex items-center justify-center text-white">
                    <Hourglass className="w-4 h-4 text-white" />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-20 rounded-xl bg-white/5 border border-white/10 flex flex-col p-3 justify-between text-left">
                    <div className="w-6 h-6 rounded bg-cyan-500/20 flex items-center justify-center text-[#22D3EE]">
                      <Zap className="w-3.5 h-3.5" />
                    </div>
                    <div className="h-1.5 w-10 bg-white/40 rounded"></div>
                  </div>
                  <div className="h-20 rounded-xl bg-white/5 border border-white/10 flex flex-col p-3 justify-between text-left">
                    <div className="w-6 h-6 rounded bg-indigo-500/20 flex items-center justify-center text-[#6366F1]">
                      <Shield className="w-3.5 h-3.5" />
                    </div>
                    <div className="h-1.5 w-10 bg-white/40 rounded"></div>
                  </div>
                  <div className="h-24 col-span-2 rounded-xl bg-gradient-to-br from-white/10 to-transparent border border-white/10 p-3">
                    <div className="flex items-end gap-1.5 h-full">
                      <div className="w-full h-[40%] bg-[#38BDF8] rounded-t-sm"></div>
                      <div className="w-full h-[60%] bg-[#38BDF8] rounded-t-sm opacity-80"></div>
                      <div className="w-full h-[30%] bg-[#38BDF8] rounded-t-sm opacity-60"></div>
                      <div className="w-full h-[80%] bg-[#38BDF8] rounded-t-sm"></div>
                      <div className="w-full h-[50%] bg-[#38BDF8] rounded-t-sm opacity-80"></div>
                      <div className="w-full h-[90%] bg-[#6366F1] rounded-t-sm shadow-[0_0_15px_rgba(99,102,241,0.5)]"></div>
                      <div className="w-full h-[45%] bg-[#38BDF8] rounded-t-sm opacity-70"></div>
                    </div>
                  </div>
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -right-4 top-1/4 w-28 h-12 backdrop-blur-2xl bg-white/10 border border-white/20 rounded-xl flex items-center justify-center p-2 gap-2">
                  <div className="w-6 h-6 bg-green-400 rounded-full flex items-center justify-center text-[8px] font-bold text-white shadow-lg shadow-green-400/25">+84%</div>
                  <div className="h-1.5 w-8 bg-white/20 rounded"></div>
                </div>
              </div>

              {/* Float Widget 1 */}
              <div className="absolute top-[15%] -left-10 bg-[#0d132e]/90 light:bg-white/95 border border-white/10 dark:border-white/10 light:border-slate-800/10 rounded-xl p-3 flex items-center gap-3 shadow-xl max-w-[170px]">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-sky-400 to-indigo-500 flex items-center justify-center text-white shadow shadow-sky-400/20">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-[11px] font-bold text-slate-800 dark:text-white">Analytics</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">99.8% Speedup</p>
                </div>
              </div>

              {/* Float Widget 2 */}
              <div className="absolute bottom-[15%] -right-8 bg-[#0d132e]/90 light:bg-white/95 border border-white/10 dark:border-white/10 light:border-slate-800/10 rounded-xl p-3 flex items-center gap-3 shadow-xl max-w-[170px]">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center text-white shadow shadow-indigo-400/20">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-[11px] font-bold text-slate-800 dark:text-white">Secure Guard</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">SSL Secure</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section id="features" className="py-24 bg-black/5 dark:bg-[#030612]/30">
        <div className="w-full max-w-6xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-[#38BDF8] uppercase bg-[#38BDF8]/5 px-3 py-1 rounded-full border border-[#38BDF8]/10">Core Features</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white light:text-slate-900 mt-4">Engineered for High Performance</h2>
            <p className="text-slate-500 dark:text-slate-400 light:text-slate-600 mt-3 text-sm">Unlock robust capabilities built on modular layouts, low execution latencies, and modern micro-animations.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, index) => (
              <div 
                key={index} 
                className="backdrop-blur-xl bg-white/5 p-8 rounded-[18px] border border-white/10 hover:border-[#38BDF8]/30 hover:-translate-y-1.5 transition-all duration-300 group shadow-lg text-left"
              >
                <div className="w-12 h-12 rounded-[14px] bg-white/[0.03] border border-white/5 flex items-center justify-center group-hover:bg-gradient-to-tr group-hover:from-[#38BDF8] group-hover:to-[#6366F1] group-hover:text-white group-hover:shadow-lg group-hover:shadow-blue-500/20 transition-all duration-300">
                  {feat.icon}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mt-6 mb-3">{feat.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 light:text-slate-600 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24">
        <div className="w-full max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="flex flex-col text-left">
            <span className="text-xs font-bold tracking-widest text-[#38BDF8] uppercase bg-[#38BDF8]/5 px-3 py-1 rounded-full border border-[#38BDF8]/10 self-start">About Chrono</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white light:text-slate-900 mt-4 mb-6 leading-tight">Redefining Workspaces</h2>
            
            <p className="text-[#38BDF8] text-base font-medium mb-4">
              Chrono Landing represents the next evolution of visual design in business operations software. We build elegant and lightning-fast developer components.
            </p>
            <p className="text-slate-500 dark:text-slate-400 light:text-slate-600 text-sm leading-relaxed mb-8">
              Designed with micro-interactions, clean glassmorphic panels, and robust dark layouts, Chrono allows organizations to enjoy state-of-the-art dashboards while eliminating standard clutter.
            </p>

            {/* Stat Counters Row */}
            <div ref={statsContainerRef} className="grid grid-cols-3 gap-6 border-t border-black/5 dark:border-white/5 pt-6">
              <div>
                <div className="text-3xl font-extrabold bg-gradient-to-r from-[#38BDF8] to-[#6366F1] bg-clip-text text-transparent">{experience}</div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-extrabold bg-gradient-to-r from-[#38BDF8] to-[#6366F1] bg-clip-text text-transparent">{projects}+</div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">Projects Completed</div>
              </div>
              <div>
                <div className="text-3xl font-extrabold bg-gradient-to-r from-[#38BDF8] to-[#6366F1] bg-clip-text text-transparent">{clients}%</div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">Happy Clients %</div>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="backdrop-blur-xl bg-white/5 p-4 rounded-[24px] shadow-2xl max-w-[380px] w-full border border-white/10">
              <svg className="w-full h-auto bg-[#090d1f]/30 rounded-xl" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
                <rect x="10" y="10" width="380" height="380" rx="18" fill="rgba(10, 15, 30, 0.4)" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                <g stroke="rgba(255,255,255,0.015)" strokeWidth="1">
                  <line x1="50" y1="10" x2="50" y2="390" /><line x1="100" y1="10" x2="100" y2="390" /><line x1="150" y1="10" x2="150" y2="390" /><line x1="200" y1="10" x2="200" y2="390" /><line x1="250" y1="10" x2="250" y2="390" /><line x1="300" y1="10" x2="300" y2="390" /><line x1="350" y1="10" x2="350" y2="390" />
                  <line x1="10" y1="50" x2="390" y2="50" /><line x1="10" y1="100" x2="390" y2="100" /><line x1="10" y1="150" x2="390" y2="150" /><line x1="10" y1="200" x2="390" y2="200" /><line x1="10" y1="250" x2="390" y2="250" /><line x1="10" y1="300" x2="390" y2="300" /><line x1="10" y1="350" x2="390" y2="350" />
                </g>
                <circle cx="200" cy="200" r="90" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                <circle cx="200" cy="200" r="130" fill="none" stroke="rgba(56, 189, 248, 0.1)" strokeWidth="1.5" strokeDasharray="8 12" />
                <polygon points="200,140 250,170 240,240 160,240 150,170" fill="rgba(99, 102, 241, 0.1)" stroke="#6366F1" strokeWidth="1.5" />
                <circle cx="200" cy="140" r="4.5" fill="#38BDF8" /><circle cx="250" cy="170" r="4.5" fill="#38BDF8" /><circle cx="240" cy="240" r="4.5" fill="#22D3EE" /><circle cx="160" cy="240" r="4.5" fill="#22D3EE" /><circle cx="150" cy="170" r="4.5" fill="#6366F1" />
                <g transform="translate(40, 290)">
                  <rect width="130" height="60" rx="8" fill="rgba(15, 23, 42, 0.9)" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                  <text x="15" y="22" fontFamily="Poppins" fontSize="10" fill="rgba(255,255,255,0.5)" fontWeight="600">Growth Index</text>
                  <text x="15" y="44" fontFamily="Poppins" fontSize="15" fill="#38BDF8" fontWeight="700">+148%</text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-black/5 dark:bg-[#030612]/30">
        <div className="w-full max-w-6xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-[#38BDF8] uppercase bg-[#38BDF8]/5 px-3 py-1 rounded-full border border-[#38BDF8]/10">Premium Services</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white light:text-slate-900 mt-4">Tailored SaaS Services</h2>
            <p className="text-slate-500 dark:text-slate-400 light:text-slate-600 mt-3 text-sm">We supply continuous enterprise engineering solutions built with next-gen responsiveness and modular structures.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Service 1 */}
            <div className="backdrop-blur-xl bg-white/5 p-8 rounded-[18px] border border-white/10 flex flex-col hover:border-[#6366F1]/30 hover:-translate-y-1.5 transition-all duration-300 shadow-lg text-left">
              <div className="w-12 h-12 rounded-[14px] bg-gradient-to-tr from-[#6366F1] to-[#38BDF8] flex items-center justify-center text-white shadow-md shadow-indigo-500/25 mb-6">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Cloud Deployment</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 light:text-slate-600 leading-relaxed mb-6">
                Direct hosting on redundant Edge containers. Instant global scale, full routing flexibility, and automated load balancing.
              </p>
              <ul className="text-xs font-medium text-slate-600 dark:text-slate-300 space-y-2 mt-auto">
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                  <span>Edge API Routing</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                  <span>Redundant Databases</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                  <span>99.99% Guaranteed SLA</span>
                </li>
              </ul>
            </div>

            {/* Service 2 */}
            <div className="backdrop-blur-xl bg-white/5 p-8 rounded-[18px] border border-white/10 flex flex-col hover:border-[#38BDF8]/30 hover:-translate-y-1.5 transition-all duration-300 shadow-lg text-left">
              <div className="w-12 h-12 rounded-[14px] bg-gradient-to-tr from-[#38BDF8] to-[#22D3EE] flex items-center justify-center text-white shadow-md shadow-sky-500/25 mb-6">
                <BarChart3 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Operation Analytics</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 light:text-slate-600 leading-relaxed mb-6">
                Analyze pipeline speeds, query latencies, workspace capacities, and visual charts directly within our centralized suite.
              </p>
              <ul className="text-xs font-medium text-slate-600 dark:text-slate-300 space-y-2 mt-auto">
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                  <span>Live Stream Queues</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                  <span>Custom Dashboards</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                  <span>Telemetry Logs Export</span>
                </li>
              </ul>
            </div>

            {/* Service 3 */}
            <div className="backdrop-blur-xl bg-white/5 p-8 rounded-[18px] border border-white/10 flex flex-col hover:border-[#22D3EE]/30 hover:-translate-y-1.5 transition-all duration-300 shadow-lg text-left">
              <div className="w-12 h-12 rounded-[14px] bg-gradient-to-tr from-[#22D3EE] to-[#6366F1] flex items-center justify-center text-white shadow-md shadow-cyan-500/25 mb-6">
                <Fingerprint className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Custom Engineering</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 light:text-slate-600 leading-relaxed mb-6">
                Integrate our secure core system into your preexisting operational tools with standard web API connection protocols.
              </p>
              <ul className="text-xs font-medium text-slate-600 dark:text-slate-300 space-y-2 mt-auto">
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                  <span>SDK Code Toolkits</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                  <span>Dedicated Tech Support</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                  <span>Custom Schema Configs</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24">
        <div className="w-full max-w-4xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-[#38BDF8] uppercase bg-[#38BDF8]/5 px-3 py-1 rounded-full border border-[#38BDF8]/10">Client Reviews</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white light:text-slate-900 mt-4">Trusted globally by creators</h2>
            <p className="text-slate-500 dark:text-slate-400 light:text-slate-600 mt-3 text-sm">Read what verified system administrators, SaaS engineers, and project leads have to say about the Chrono Landing.</p>
          </div>

          <div className="relative backdrop-blur-xl bg-white/5 rounded-[24px] p-8 sm:p-12 overflow-hidden shadow-2xl border border-white/10 text-left">
            
            {/* Testimonials Slides Tracker */}
            <div className="relative min-h-[160px] sm:min-h-[120px]">
              {testimonials.map((test, index) => (
                <div 
                  key={index}
                  className={`transition-all duration-500 absolute top-0 left-0 w-full ${
                    index === currentSlide ? "opacity-100 translate-x-0 relative" : "opacity-0 translate-x-8 pointer-events-none absolute"
                  }`}
                >
                  <div className="flex gap-1 text-[#38BDF8] mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4.5 h-4.5 fill-[#38BDF8] text-[#38BDF8]" />
                    ))}
                  </div>
                  <blockquote className="text-base sm:text-lg italic font-medium text-slate-800 dark:text-slate-200 light:text-slate-800 leading-relaxed mb-8">
                    "{test.text}"
                  </blockquote>
                  
                  <div className="flex items-center gap-3.5">
                    <div className={`w-11 h-11 rounded-full bg-gradient-to-tr ${test.gradient} flex items-center justify-center font-bold text-white text-xs`}>
                      {test.initials}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">{test.name}</h4>
                      <span className="text-[11px] text-slate-400 font-medium">{test.role}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Testimonial Controls */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-black/5 dark:border-white/5">
              <div className="flex gap-1">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === currentSlide ? "w-6 bg-[#38BDF8]" : "w-1.5 bg-slate-300 dark:bg-slate-700 hover:bg-[#38BDF8]/40"
                    }`}
                  />
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={prevSlide}
                  className="w-9 h-9 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center text-slate-500 hover:text-[#38BDF8] hover:border-[#38BDF8] transition cursor-pointer"
                >
                  <ChevronLeft className="w-4.5 h-4.5" />
                </button>
                <button
                  onClick={nextSlide}
                  className="w-9 h-9 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center text-slate-500 hover:text-[#38BDF8] hover:border-[#38BDF8] transition cursor-pointer"
                >
                  <ChevronRight className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-black/5 dark:bg-[#030612]/30">
        <div className="w-full max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="flex flex-col text-left">
            <span className="text-xs font-bold tracking-widest text-[#38BDF8] uppercase bg-[#38BDF8]/5 px-3 py-1 rounded-full border border-[#38BDF8]/10 self-start">Get in Touch</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white light:text-slate-900 mt-4 mb-4">Ready to get started?</h2>
            <p className="text-slate-500 dark:text-slate-400 light:text-slate-600 text-sm leading-relaxed mb-10 max-w-lg">
              Have an inquiry or want to integrate Chrono with your current workspace stack? Fill out the contact form, and our tech support representatives will reach out in under 24 hours.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-[14px] bg-white/[0.03] border border-white/10 flex items-center justify-center text-[#38BDF8] shadow shadow-sky-400/5">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider block">Email Us</span>
                  <p className="text-sm font-semibold text-slate-800 dark:text-white">support@chronolanding.io</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-[14px] bg-white/[0.03] border border-white/10 flex items-center justify-center text-[#38BDF8] shadow shadow-sky-400/5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider block">Headquarters</span>
                  <p className="text-sm font-semibold text-slate-800 dark:text-white">San Francisco, Tech District, Suite 104</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-[14px] bg-white/[0.03] border border-white/10 flex items-center justify-center text-[#38BDF8] shadow shadow-sky-400/5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider block">Direct Support</span>
                  <p className="text-sm font-semibold text-slate-800 dark:text-white">+1 (800) 555-CHRONO</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="backdrop-blur-xl bg-white/5 rounded-[24px] p-8 sm:p-10 shadow-2xl border border-white/10 relative overflow-hidden text-left">
              
              <form onSubmit={handleContactSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors(prev => ({ ...prev, name: "" }));
                      }}
                      placeholder="John Doe"
                      className={`w-full text-xs bg-white/[0.02] border rounded-[14px] py-3 pl-11 pr-4 text-slate-800 dark:text-white outline-none transition-all ${
                        errors.name ? "border-red-500" : "border-white/10 dark:border-white/10 light:border-slate-800/10 focus:border-[#38BDF8] focus:shadow-[0_0_10px_rgba(56,189,248,0.15)]"
                      }`}
                    />
                  </div>
                  {errors.name && <p className="text-[10px] text-red-500 mt-1 font-medium">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors(prev => ({ ...prev, email: "" }));
                      }}
                      placeholder="john@example.com"
                      className={`w-full text-xs bg-white/[0.02] border rounded-[14px] py-3 pl-11 pr-4 text-slate-800 dark:text-white outline-none transition-all ${
                        errors.email ? "border-red-500" : "border-white/10 dark:border-white/10 light:border-slate-800/10 focus:border-[#38BDF8] focus:shadow-[0_0_10px_rgba(56,189,248,0.15)]"
                      }`}
                    />
                  </div>
                  {errors.email && <p className="text-[10px] text-red-500 mt-1 font-medium">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Subject</label>
                  <div className="relative">
                    <Send className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => {
                        setSubject(e.target.value);
                        if (errors.subject) setErrors(prev => ({ ...prev, subject: "" }));
                      }}
                      placeholder="Interpreting Internship Task 1"
                      className={`w-full text-xs bg-white/[0.02] border rounded-[14px] py-3 pl-11 pr-4 text-slate-800 dark:text-white outline-none transition-all ${
                        errors.subject ? "border-red-500" : "border-white/10 dark:border-white/10 light:border-slate-800/10 focus:border-[#38BDF8] focus:shadow-[0_0_10px_rgba(56,189,248,0.15)]"
                      }`}
                    />
                  </div>
                  {errors.subject && <p className="text-[10px] text-red-500 mt-1 font-medium">{errors.subject}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Message</label>
                  <textarea
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors(prev => ({ ...prev, message: "" }));
                    }}
                    rows={4}
                    placeholder="Hi Chrono Team, I would like to know..."
                    className={`w-full text-xs bg-white/[0.02] border rounded-[14px] p-3.5 text-slate-800 dark:text-white outline-none resize-none transition-all ${
                      errors.message ? "border-red-500" : "border-white/10 dark:border-white/10 light:border-slate-800/10 focus:border-[#38BDF8] focus:shadow-[0_0_10px_rgba(56,189,248,0.15)]"
                    }`}
                  />
                  {errors.message && <p className="text-[10px] text-red-500 mt-1 font-medium">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-[18px] bg-gradient-to-r from-[#38BDF8] to-[#6366F1] hover:shadow-lg hover:shadow-indigo-500/20 hover:scale-[1.02] active:scale-98 text-white text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-80"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>

              {/* Form Success Overlay */}
              <div 
                className={`absolute top-0 left-0 w-full h-full bg-[#050816]/98 light:bg-slate-50/98 flex flex-col items-center justify-center p-8 text-center transition-all duration-300 rounded-[24px] z-20 ${
                  submitSuccess ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                }`}
              >
                <CheckCircle className="w-16 h-16 text-emerald-400 mb-4 animate-bounce" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Message Sent Successfully!</h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs mt-2 mb-6">
                  Thank you for reaching out. A Chrono representative will contact you shortly.
                </p>
                <button
                  onClick={() => setSubmitSuccess(false)}
                  className="px-5 py-2.5 rounded-[14px] text-slate-300 dark:text-slate-200 bg-white/5 border border-white/10 text-xs font-semibold hover:bg-white/10 cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/20 border-t border-white/5 pt-16 pb-12">
        <div className="w-full max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          
          <div className="md:col-span-6 text-left">
            <div className="flex items-center gap-2 text-slate-900 dark:text-white">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#38BDF8] to-[#6366F1] flex items-center justify-center text-white font-bold text-sm">
                <Hourglass className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-lg tracking-tight">Chrono<span className="bg-gradient-to-r from-[#38BDF8] to-[#22D3EE] bg-clip-text text-transparent">Landing</span></span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-4 leading-relaxed max-w-md">
              Creating highly responsive, glassmorphic environments designed to enhance operational agility and SaaS performance metric visibility.
            </p>
          </div>

          <div className="md:col-span-3 text-left">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Sitemap Links</h4>
            <ul className="space-y-2.5">
              {["home", "features", "about", "services", "testimonials", "contact"].map((sec) => (
                <li key={sec}>
                  <button
                    onClick={() => scrollToAnchor(sec)}
                    className="text-xs text-slate-500 dark:text-slate-400 hover:text-[#38BDF8] transition cursor-pointer"
                  >
                    {sec}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 text-left">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Task Info</h4>
            <ul className="space-y-2.5 text-xs text-slate-500 dark:text-slate-400">
              <li><strong>Internship:</strong> SkillCraft Technology</li>
              <li><strong>Task ID:</strong> Task 1 Web Dev</li>
              <li><strong>Focus:</strong> Interactive Landing Page</li>
              <li className="pt-2">
                <button onClick={() => scrollToAnchor("code-hub")} className="text-[#38BDF8] font-semibold underline hover:text-[#22D3EE]">
                  Inspect Vanilla Code
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="w-full max-w-6xl mx-auto px-6 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-slate-500 text-center sm:text-left">
            &copy; 2026 Chrono Landing. Built for SkillCraft Tech Task 1. All rights reserved.
          </p>
          
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className={`w-9 h-9 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center text-slate-500 hover:text-[#38BDF8] hover:border-[#38BDF8] transition cursor-pointer ${
              showBackToTop ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
            title="Scroll to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </div>
  );
}
