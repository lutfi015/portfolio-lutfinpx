'use client';

import React, { useState } from 'react';
import { 
  Mail, 
  Briefcase, 
  GraduationCap, 
  X,
  ChevronLeft,
  ChevronRight,
  FileText,
  Camera,
  Sun,
  Moon
} from 'lucide-react';

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [expSlide, setExpSlide] = useState(0);

  // State untuk Light / Dark Mode (default: dark)
  const [darkMode, setDarkMode] = useState(true);

  const profile = {
    name: "Lutfi Farhan Prayoga",
    title: "Cloud & Infrastructure | Machine Learning & AI | Software Engineering",
    bio: "A Deep Learning & Computer Vision practitioner with a background in Information Systems. Skilled in building and optimizing image classification models, preprocessing techniques, and applying AI solutions to complex visual data.",
    location: "Surabaya, Indonesia",
    email: "LutfiFarhanPrayoga2@Gmail.com",
    linkedin: "https://www.linkedin.com/in/lutfifarhanprayoga/",
    cvPath: "/CV_Lutfi_Farhan_Prayoga.pdf",
    gpa: "3.14 / 4.00"
  };

  const totalBatikSlides = 19;
  const batikSlideImages = Array.from({ length: totalBatikSlides }, (_, i) => `/batikhub/slide-${i + 1}.jpg`);

  const totalThesisSlides = 9;
  const thesisSlideImages = Array.from({ length: totalThesisSlides }, (_, i) => `/thesis/${i + 1}.png`);

  const projects = [
    {
      id: "batikhub",
      isGallery: true,
      slides: batikSlideImages,
      category: "Cloud & Machine Learning • Bangkit Capstone (C241-PS409)",
      title: "BatikHub - Indonesian Batik Recognition",
      subtitle: "Scalable Cloud Backend & Real-time AI Batik Motif Recognition App",
      description: "Mobile application powered by AI to identify 15+ Indonesian batik motifs in real-time with cloud integration.",
      tags: ["Google Cloud Run", "Cloud SQL", "Express.js", "Prisma", "TensorFlow", "MobileNetV2", "Firebase", "Kotlin"]
    },
    {
      id: "skinnetx",
      isGallery: true,
      slides: thesisSlideImages,
      category: "Deep Learning & Medical AI",
      title: "SkinNetX - Skin Disease Classification",
      subtitle: "Hybrid Deep Learning Architecture (Thesis)",
      description: "Developed SkinNetX combining MobileNetV2 and Xception feature extractors with CLAHE preprocessing. Achieved 91.11% peak accuracy across evaluations.",
      details: "Medical skin lesion identification is often hindered by high visual similarity across conditions. SkinNetX combines MobileNetV2 and Xception feature extractors with CLAHE image enhancement to improve convergence and classification precision across K-Fold cross-validations.",
      tags: ["Python", "TensorFlow", "MobileNetV2", "Xception", "CLAHE", "Deep Learning"]
    },
    {
      id: "optima",
      isGallery: false,
      category: "Systems & Business Analysis",
      title: "Optima Consultant - IT Quality & Risk Analysis",
      subtitle: "ISO/IEC 25010 Audit & Bowtie Risk Tracking",
      description: "Identified and mitigated key operational risks using Bowtie methodology. Conducted IT quality audits following ISO/IEC 25010 standards across 5 key quality attributes.",
      details: "Executed comprehensive internal IT quality audits on Student Information Systems. Classified non-conformities and generated actionable recommendations for server scaling, zero-downtime deployments, UI refactoring, and MFA integration.",
      tags: ["ISO 25010", "Risk Management", "Bowtie Method", "System Audit", "QA"]
    },
    {
      id: "branding",
      isGallery: false,
      category: "Brand & Digital Strategy",
      title: "Kurangwaktu",
      subtitle: "Brand Management & Digital Product Strategy",
      description: "Formulated and executed digital brand strategies, reaching over 1.6M impressions. Led creative workflows and visual direction for e-commerce apparel.",
      details: "Spearheaded brand strategy, content creation pipelines, and digital campaigns for Kurangwaktu, strengthening market positioning through data-driven visual direction.",
      tags: ["Brand Strategy", "Creative Direction", "Digital Marketing", "Social Media"]
    }
  ];

  const experiences = [
    { 
      role: "Cloud Computing Path", 
      org: "Bangkit Academy led by Google, GoTo, Traveloka", 
      year: "2024",
      images: ["/assets/bangkit-team.png"]
    },
    { 
      role: "Brand Manager / Creative Lead", 
      org: "Kurangwaktu", 
      year: "2024",
      images: [
        "/assets/kurangwaktu-1.jpg",
        "/assets/kurangwaktu-2.jpg"
      ]
    },
    { 
      role: "Logistics & Operations Specialist", 
      org: "Dekan Cup FST Universitas Airlangga", 
      year: "2023",
      images: ["/assets/logistics-team.jpg"] 
    },
    { 
      role: "Design & Media Creative Lead", 
      org: "ISAC HIMSI Universitas Airlangga", 
      year: "2023",
      images: ["/assets/isac-team.jpg"] 
    },
    { 
      role: "Design & Media Creative Lead", 
      org: "POINTER HIMSI Universitas Airlangga", 
      year: "2022",
      images: ["/assets/pointer-team.jpg"] 
    },
    { 
      role: "Logistics & Operations Specialist", 
      org: "INFEST Universitas Airlangga", 
      year: "2022",
      images: ["/assets/infest-team.JPG"] 
    }
  ];

  return (
    <div className={`min-h-screen font-sans relative flex flex-col transition-colors duration-300 ${
      darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      
      {/* Header dengan Toggle Theme */}
      <header className={`border-b backdrop-blur sticky top-0 z-30 transition-colors duration-300 ${
        darkMode ? 'border-slate-800 bg-slate-900/60' : 'border-slate-200 bg-white/80'
      }`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className={`text-base font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
            {profile.name}
          </span>

          <div className="flex items-center gap-3">
            {/* Tombol Toggle Theme */}
            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg border transition cursor-pointer flex items-center justify-center ${
                darkMode 
                  ? 'bg-slate-900 border-slate-700 text-amber-400 hover:bg-slate-800' 
                  : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
              }`}
              title="Ganti Tema"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a 
              href={`mailto:${profile.email}`} 
              className="px-4 py-2 text-xs font-medium bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition"
            >
              Contact
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 flex justify-center order-first lg:order-last">
            <div className={`border p-2 rounded-2xl overflow-hidden shadow-xl w-[240px] h-[320px] flex items-center justify-center transition-colors duration-300 ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <img 
                src="/profile.png" 
                alt={profile.name} 
                className="w-full h-full object-cover rounded-xl" 
              />
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className={`inline-block px-3 py-1 border text-xs rounded-md font-mono transition-colors duration-300 ${
              darkMode ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-white border-slate-200 text-slate-600 shadow-sm'
            }`}>
              Available for Opportunities • {profile.location}
            </div>
            <h1 className={`text-4xl sm:text-5xl font-bold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {profile.name}
            </h1>
            <p className={`text-lg font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>{profile.title}</p>
            <p className={`leading-relaxed max-w-2xl text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{profile.bio}</p>
            
            <div className="flex flex-wrap gap-3 pt-2">
              <a 
                href={profile.cvPath} 
                target="_blank" 
                rel="noopener noreferrer"
                download
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg text-xs transition"
              >
                <FileText className="w-4 h-4" /> Download CV
              </a>

              <a 
                href={profile.linkedin} target="_blank" rel="noreferrer"
                className={`flex items-center gap-2 px-4 py-2 border rounded-lg text-xs transition ${
                  darkMode ? 'bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-300' : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-700 shadow-sm'
                }`}
              >
                LinkedIn
              </a>
              
              <a 
                href={`mailto:${profile.email}`}
                className={`flex items-center gap-2 px-4 py-2 border rounded-lg text-xs transition ${
                  darkMode ? 'bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-300' : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-700 shadow-sm'
                }`}
              >
                <Mail className="w-4 h-4 text-emerald-400" /> {profile.email}
              </a>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className={`max-w-6xl mx-auto px-6 py-12 border-t transition-colors duration-300 ${darkMode ? 'border-slate-900' : 'border-slate-200'}`}>
          <div className="mb-8">
            <h2 className={`text-xl font-bold flex items-center gap-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              <Briefcase className="w-5 h-5 text-emerald-500" /> Featured Projects
            </h2>
            <p className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Select any project card to view presentation slides or details.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((proj) => (
              <div 
                key={proj.id} 
                className={`border rounded-xl p-6 flex flex-col justify-between transition-colors duration-300 ${
                  darkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200 shadow-sm'
                }`}
              >
                <div>
                  <span className="text-xs font-mono text-emerald-500 uppercase tracking-wide block mb-2">{proj.category}</span>
                  <h3 className={`text-lg font-bold mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>{proj.title}</h3>
                  <p className={`text-xs mb-3 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{proj.subtitle}</p>
                  <p className={`text-xs leading-relaxed mb-6 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{proj.description}</p>
                </div>

                <div className={`space-y-4 pt-4 border-t ${darkMode ? 'border-slate-800/60' : 'border-slate-100'}`}>
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentSlide(0);
                      setSelectedProject(proj);
                    }}
                    className={`w-full py-2 px-4 border font-medium text-xs rounded-lg transition flex items-center justify-center gap-2 cursor-pointer ${
                      darkMode 
                        ? 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200' 
                        : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800'
                    }`}
                  >
                    <FileText className="w-4 h-4 text-emerald-500" /> Open Presentation / Details
                  </button>

                  <div className="flex flex-wrap gap-1.5">
                    {proj.tags.map((tag, tIdx) => (
                      <span 
                        key={tIdx} 
                        className={`text-xs px-2 py-0.5 rounded border font-mono ${
                          darkMode ? 'bg-slate-900 text-slate-400 border-slate-800' : 'bg-slate-100 text-slate-600 border-slate-200'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section className={`border-t py-16 transition-colors duration-300 ${
          darkMode ? 'border-slate-900 bg-slate-900/20' : 'border-slate-200 bg-slate-100/50'
        }`}>
          <div className="max-w-4xl mx-auto px-6">
            <h2 className={`text-xl font-bold mb-8 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              <GraduationCap className="w-5 h-5 text-purple-400" /> Experience & Organizational Roles
            </h2>
            <div className="space-y-3">
              {experiences.map((exp, idx) => (
                <div 
                  key={idx} 
                  className={`flex justify-between items-center border p-4 rounded-lg transition-colors duration-300 ${
                    darkMode ? 'bg-slate-900/60 border-slate-800/80' : 'bg-white border-slate-200 shadow-sm'
                  }`}
                >
                  <div>
                    <h3 className={`text-sm font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>{exp.role}</h3>
                    <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{exp.org}</p>
                    
                    {exp.images && exp.images.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setExpSlide(0);
                          setSelectedExperience(exp);
                        }}
                        className="mt-2 flex items-center gap-1.5 text-xs text-emerald-500 hover:text-emerald-400 font-medium cursor-pointer"
                      >
                        <Camera className="w-3.5 h-3.5" /> View Documentation ({exp.images.length} Photos)
                      </button>
                    )}
                  </div>
                  <span className={`text-xs font-mono px-2.5 py-1 rounded border ${
                    darkMode ? 'bg-slate-800 text-slate-300 border-slate-700' : 'bg-slate-100 text-slate-700 border-slate-200'
                  }`}>
                    {exp.year}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className={`border w-full max-w-4xl rounded-xl flex flex-col shadow-2xl overflow-hidden ${
            darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <div className={`px-6 py-4 border-b flex justify-between items-center ${darkMode ? 'border-slate-800' : 'border-slate-200 bg-slate-50'}`}>
              <div>
                <h3 className="text-sm font-bold">{selectedProject.title}</h3>
                <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{selectedProject.subtitle}</p>
              </div>
              <button 
                type="button" 
                onClick={() => setSelectedProject(null)} 
                className={`p-1.5 rounded-lg cursor-pointer ${darkMode ? 'text-slate-400 hover:text-white bg-slate-800' : 'text-slate-600 hover:text-black bg-slate-200'}`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className={`p-6 flex items-center justify-center min-h-[400px] ${darkMode ? 'bg-slate-950' : 'bg-slate-100'}`}>
              {selectedProject.isGallery && selectedProject.slides ? (
                <div className={`relative w-full h-[400px] flex items-center justify-center rounded-lg overflow-hidden border ${
                  darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
                }`}>
                  <img 
                    src={selectedProject.slides[currentSlide]} 
                    alt={`Slide ${currentSlide + 1}`} 
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              ) : (
                <div className="space-y-3 text-left w-full">
                  <span className="text-xs font-mono text-emerald-500 uppercase">{selectedProject.category}</span>
                  <h4 className="text-xl font-bold">{selectedProject.title}</h4>
                  <p className={`text-xs leading-relaxed p-4 rounded-lg border ${
                    darkMode ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-white border-slate-200 text-slate-700 shadow-sm'
                  }`}>
                    {selectedProject.details || selectedProject.description}
                  </p>
                </div>
              )}
            </div>

            <div className={`px-6 py-3 border-t flex justify-between items-center ${darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-slate-50'}`}>
              {selectedProject.isGallery && selectedProject.slides ? (
                <>
                  <div className="flex items-center gap-2">
                    <button 
                      type="button"
                      disabled={currentSlide === 0} 
                      onClick={() => setCurrentSlide(prev => Math.max(0, prev - 1))}
                      className={`p-1.5 disabled:opacity-30 rounded text-white cursor-pointer ${darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-300 hover:bg-slate-400 text-slate-900'}`}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-mono">
                      Slide {currentSlide + 1} / {selectedProject.slides.length}
                    </span>
                    <button 
                      type="button"
                      disabled={currentSlide === selectedProject.slides.length - 1} 
                      onClick={() => setCurrentSlide(prev => Math.min(selectedProject.slides.length - 1, prev + 1))}
                      className={`p-1.5 disabled:opacity-30 rounded text-white cursor-pointer ${darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-300 hover:bg-slate-400 text-slate-900'}`}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setSelectedProject(null)} 
                    className={`px-3 py-1.5 text-xs rounded cursor-pointer ${darkMode ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-slate-200 hover:bg-slate-300 text-slate-800'}`}
                  >
                    Close
                  </button>
                </>
              ) : (
                <button 
                  type="button"
                  onClick={() => setSelectedProject(null)} 
                  className={`px-3 py-1.5 text-xs rounded cursor-pointer ml-auto ${darkMode ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-slate-200 hover:bg-slate-300 text-slate-800'}`}
                >
                  Close
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Experience Modal */}
      {selectedExperience && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className={`border max-w-lg w-full rounded-xl overflow-hidden shadow-2xl flex flex-col ${
            darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <div className={`px-6 py-4 border-b flex justify-between items-center ${darkMode ? 'border-slate-800' : 'border-slate-200 bg-slate-50'}`}>
              <div>
                <span className="text-xs font-bold flex items-center gap-2">
                  <Camera className="text-emerald-500 w-4 h-4" /> {selectedExperience.org}
                </span>
                <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{selectedExperience.role}</p>
              </div>
              <button 
                type="button" 
                onClick={() => setSelectedExperience(null)} 
                className={`p-1.5 rounded cursor-pointer ${darkMode ? 'text-slate-400 hover:text-white bg-slate-800' : 'text-slate-600 hover:text-black bg-slate-200'}`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className={`p-4 flex items-center justify-center ${darkMode ? 'bg-slate-950' : 'bg-slate-100'}`}>
              <div className={`relative w-full h-[320px] flex items-center justify-center rounded-lg overflow-hidden border ${
                darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <img 
                  src={selectedExperience.images[expSlide]} 
                  alt="Documentation" 
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>

            <div className={`px-6 py-3 border-t flex justify-between items-center ${darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-slate-50'}`}>
              {selectedExperience.images.length > 1 ? (
                <div className="flex items-center gap-2">
                  <button 
                    type="button"
                    disabled={expSlide === 0} 
                    onClick={() => setExpSlide(prev => Math.max(0, prev - 1))}
                    className={`p-1.5 disabled:opacity-30 rounded text-white cursor-pointer ${darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-300 hover:bg-slate-400 text-slate-900'}`}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-mono">
                    Photo {expSlide + 1} / {selectedExperience.images.length}
                  </span>
                  <button 
                    type="button"
                    disabled={expSlide === selectedExperience.images.length - 1} 
                    onClick={() => setExpSlide(prev => Math.min(selectedExperience.images.length - 1, prev + 1))}
                    className={`p-1.5 disabled:opacity-30 rounded text-white cursor-pointer ${darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-300 hover:bg-slate-400 text-slate-900'}`}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <span className="text-xs font-mono opacity-60">1 Photo Available</span>
              )}

              <button 
                type="button"
                onClick={() => setSelectedExperience(null)} 
                className={`px-3 py-1.5 text-xs rounded cursor-pointer ${darkMode ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-slate-200 hover:bg-slate-300 text-slate-800'}`}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className={`border-t py-6 text-center text-xs transition-colors duration-300 ${
        darkMode ? 'border-slate-900 bg-slate-950 text-slate-500' : 'border-slate-200 bg-slate-100 text-slate-600'
      }`}>
        <p>© 2026 Lutfi Farhan Prayoga. All rights reserved.</p>
      </footer>
    </div>
  );
}