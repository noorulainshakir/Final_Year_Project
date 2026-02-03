import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Shield, Utensils, Users, ArrowRight, 
  Zap, Smartphone, ChevronRight, CheckCircle 
} from 'lucide-react';
import { motion } from 'framer-motion';

// --- STEP 1: IMPORT YOUR LOCAL IMAGE ---
import heroPic from '../assets/hero-image.jpg'; 

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white min-vh-100" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      
      {/* --- HERO SECTION --- */}
      <header className="py-5 bg-light position-relative overflow-hidden border-bottom">
        <div className="container py-5 text-center position-relative" style={{ zIndex: 2 }}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2 mb-4 fw-bold">🚀 Smart Campus Management</span>
                <h1 className="display-2 fw-bolder text-dark mb-4" style={{ letterSpacing: '-3px', lineHeight: '1' }}>
                    Effortless Management <br />
                    <span className="text-primary text-gradient">Elevated Living.</span>
                </h1>
                <p className="lead text-muted mx-auto mb-5" style={{ maxWidth: '650px' }}>
                    A unified digital space for students and staff. Manage your hostel life, meals, and requests all in one place with our next-gen portal.
                </p>
                <div className="d-flex justify-content-center gap-3">
                    <button onClick={() => navigate('/login')} className="btn btn-primary btn-lg px-5 py-3 rounded-pill shadow-lg fw-bold d-flex align-items-center transition-all hover-translate">
                        Enter Portal <ArrowRight className="ms-2" size={20} />
                    </button>
                    <button onClick={() => navigate('/about')} className="btn btn-outline-dark btn-lg px-5 py-3 rounded-pill fw-bold">
                        Learn More
                    </button>
                </div>
            </motion.div>
        </div>
        <div className="position-absolute top-0 start-0 translate-middle bg-primary opacity-10 rounded-circle" style={{ width: '400px', height: '400px', filter: 'blur(80px)' }}></div>
      </header>

      {/* --- FEATURE GRID --- */}
      <section className="py-5" style={{ marginTop: '-60px' }}>
        <div className="container px-4 px-lg-0">
          <div className="row g-4">
            {[
              { icon: <Shield size={30} />, title: "Secure Data", desc: "Enterprise-grade encryption for student logs and financial records.", color: "#4F46E5" },
              { icon: <Utensils size={30} />, title: "Mess Control", desc: "Manage daily menus and broadcast updates to residents instantly.", color: "#10B981" },
              { icon: <Users size={30} />, title: "Student Hub", color: "#F59E0B", desc: "Automated attendance tracking and instant complaint portal." },
              { icon: <Smartphone size={30} />, title: "Cloud Sync", color: "#EC4899", desc: "Access your management portal from any device, anywhere." }
            ].map((f, i) => (
              <div className="col-lg-3 col-md-6" key={i}>
                <motion.div 
                   whileHover={{ y: -10 }}
                   className="card border-0 shadow-lg p-4 rounded-4 bg-white h-100 transition-all border-bottom border-4"
                   style={{ borderBottomColor: f.color }}
                >
                  <div className="mb-4 rounded-4 d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px', backgroundColor: `${f.color}15`, color: f.color }}>
                    {f.icon}
                  </div>
                  <h5 className="fw-bold text-dark">{f.title}</h5>
                  <p className="text-muted small lh-lg mb-0">{f.desc}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- WORKFLOW / INFO SECTION --- */}
      <section className="py-5 my-5">
        <div className="container">
            <div className="row align-items-center g-5">
                <div className="col-lg-6">
                    <h6 className="text-primary fw-bold text-uppercase mb-3">How It Works</h6>
                    <h2 className="display-5 fw-bold mb-4" style={{ letterSpacing: '-1.5px' }}>Optimized Operations for Modern Hostels</h2>
                    <div className="d-grid gap-4 mt-5">
                        {[
                            { title: "Smart Onboarding", desc: "Quickly register residents and assign roles with secure access." },
                            { title: "Daily Automation", desc: "Automate meal schedules, attendance tracking, and fee notifications." },
                            { title: "Real-time Resolution", desc: "Streamline student requests and resolve complaints with status updates." }
                        ].map((item, i) => (
                            <div className="d-flex gap-3" key={i}>
                                <div className="text-primary"><CheckCircle size={24} /></div>
                                <div>
                                    <h5 className="fw-bold mb-1">{item.title}</h5>
                                    <p className="text-muted small">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="col-lg-6">
                    <div className="p-3 bg-white rounded-5 shadow-2xl border overflow-hidden">
                        {/* --- STEP 2: USE THE IMPORTED IMAGE HERE --- */}
                        <img 
                          src={heroPic} 
                          alt="Dormitory Visual" 
                          className="img-fluid rounded-4"
                        />
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="container mb-5 pb-5">
        <div className="bg-primary p-5 rounded-5 text-center text-white shadow-lg position-relative overflow-hidden">
            <div className="position-relative" style={{ zIndex: 2 }}>
                <h2 className="display-6 fw-bold mb-3">Ready to transform your hostel experience?</h2>
                <p className="opacity-75 mb-5 mx-auto" style={{ maxWidth: '500px' }}>Join dozens of institutions already providing a smarter living standard to their students.</p>
                <button onClick={() => navigate('/login')} className="btn btn-light btn-lg px-5 rounded-pill fw-bold text-primary shadow">
                    Get Started Today <ChevronRight size={20} className="ms-1" />
                </button>
            </div>
            <div className="position-absolute bottom-0 end-0 bg-white opacity-10 rounded-circle translate-middle-y" style={{ width: '300px', height: '300px', marginRight: '-100px' }}></div>
        </div>
      </section>

      <style>{`
        .text-gradient { 
            background: linear-gradient(90deg, #4F46E5, #06B6D4); 
            -webkit-background-clip: text; 
            -webkit-text-fill-color: transparent; 
        }
        .hover-translate:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 25px -5px rgba(79, 70, 229, 0.4);
        }
      `}</style>
    </div>
  );
};

export default Home;