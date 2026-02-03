import React from 'react';
import { Target, Award, ShieldCheck, Users, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="bg-white min-vh-100" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      {/* --- HERO SECTION --- */}
      <section className="py-5 text-center bg-light border-bottom">
        <div className="container py-5">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="display-3 fw-bolder text-dark mb-3" style={{ letterSpacing: '-2px' }}>
              Our <span className="text-primary">Vision.</span>
            </h1>
            <p className="lead text-muted mx-auto" style={{ maxWidth: '700px' }}>
              We are on a mission to digitalize hostel management, making student life safer, more transparent, and exceptionally organized through technology.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- CORE CONTENT --- */}
      <div className="container py-5 mt-4">
        <div className="row g-5 align-items-center">
          <div className="col-lg-6">
            <div className="position-relative">
               <div className="bg-primary rounded-5 position-absolute top-0 start-0 w-100 h-100 opacity-10 rotate-3"></div>
               <img 
                src="https://img.freepik.com/free-vector/hostel-dorm-interior-empty-room-with-bunk-beds_107791-6401.jpg" 
                alt="Modern Dormitory" 
                className="img-fluid rounded-5 shadow-lg position-relative z-1 border"
              />
            </div>
          </div>
          <div className="col-lg-6">
            <div className="mb-5">
              <h2 className="fw-bold text-dark d-flex align-items-center gap-3 mb-3">
                <Target className="text-primary" size={32} /> Our Mission
              </h2>
              <p className="text-muted lh-lg">
                To empower educational institutions with a seamless digital ecosystem that simplifies daily operations—from attendance tracking to meal management—ensuring a stress-free environment for both staff and residents.
              </p>
            </div>
            <div>
              <h2 className="fw-bold text-dark d-flex align-items-center gap-3 mb-3">
                <Award className="text-primary" size={32} /> Our Excellence
              </h2>
              <p className="text-muted lh-lg">
                We believe in setting high standards for student housing. Our platform is built on the pillars of security, real-time data synchronization, and user-friendly interfaces.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* --- VALUES SECTION --- */}
      <section className="py-5 bg-light mt-5">
        <div className="container py-5 text-center">
          <h2 className="fw-bold mb-5" style={{ letterSpacing: '-1px' }}>Why HostelFlow?</h2>
          <div className="row g-4 text-start">
            {[
              { icon: <ShieldCheck size={32} />, title: "Unmatched Security", desc: "Encrypted data storage and verified access for every resident and staff member." },
              { icon: <Users size={32} />, title: "Community Driven", desc: "Designed to foster better communication between students and hostel wardens." },
              { icon: <Heart size={32} />, title: "Quality Living", desc: "Streamlining mess and hygiene reports to ensure a healthy living standard." }
            ].map((v, i) => (
              <div className="col-md-4" key={i}>
                <div className="p-4 bg-white rounded-4 shadow-sm h-100 border-0">
                  <div className="text-primary mb-3">{v.icon}</div>
                  <h5 className="fw-bold text-dark">{v.title}</h5>
                  <p className="text-muted small mb-0">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;