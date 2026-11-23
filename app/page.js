'use client';

import React, { useState, useEffect } from 'react';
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
  Moon,
  ArrowUpRight,
  Terminal
} from 'lucide-react';

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [expSlide, setExpSlide] = useState(0);
  const [activeFilter, setActiveFilter] = useState('all');
  const [darkMode, setDarkMode] = useState(true);

  const profile = {
    name: "Lutfi Farhan Prayoga",
    title: "Data Analytics, Computer Vision & Enterprise Systems",
    bio: "Information Systems graduate (Universitas Airlangga) and Bangkit Cloud Computing alumnus. I build PostgreSQL-backed web apps, train CNN classifiers (91.11% peak accuracy on 1,429 clinical images), audit enterprise systems against ISO/IEC 25010, and track channel performance for Kurangwaktu—an apparel brand with 1.6M+ organic impressions.",
    location: "Surabaya, Indonesia (UTC+7)",
    email: "LutfiFarhanPrayoga2@Gmail.com",
    linkedin: "https://www.linkedin.com/in/lutfifarhanprayoga/",
    cvPath: "/CV_Lutfi_Farhan_Prayoga.pdf",
    gpa: "3.14 / 4.00"
  };

  const totalBatikSlides = 19;
  const batikSlideImages = Array.from({ length: totalBatikSlides }, (_, i) => `/batikhub/slide-${i + 1}.jpg`);

  const totalThesisSlides = 9;
  const thesisSlideImages = Array.from({ length: totalThesisSlides }, (_, i) => `/thesis/${i + 1}.png`);

  const hrisSlideImages = [
    "/HRIS/01-dashboard-karyawan.png",
    "/HRIS/02-modal-ajukan-cuti.png",
    "/HRIS/03-inbox-persetujuan-manager.png",
    "/HRIS/04-modal-detail-approval.png",
    "/HRIS/05-pengaturan-hr-admin.png"
  ];

  const projects = [
    {
      id: "batikhub",
      filterKey: "cloud",
      isGallery: true,
      slides: batikSlideImages,
      metric: "15+ Classes • Cloud Run Auto-Scale",
      category: "Cloud Infrastructure & Applied ML • Bangkit Capstone (C241-PS409)",
      title: "BatikHub — Indonesian Batik Recognition",
      subtitle: "Stateless REST API & Motif Classification Backend",
      description: "Built the cloud backend for a mobile app that classifies 15+ Indonesian batik motifs. Deployed a stateless REST API on Google Cloud Run connected to Cloud SQL (PostgreSQL) and Firebase Auth.",
      details: "Separated user authentication, scan history, and motif metadata (Express.js, Prisma ORM, Cloud SQL) from the MobileNetV2 inference service. Containerized the API on Google Cloud Run so instance count scales with incoming HTTP requests and drops to zero when idle.",
      tags: ["Google Cloud Run", "Cloud SQL", "Express.js", "Prisma", "TensorFlow", "MobileNetV2", "Firebase"]
    },
    {
      id: "skinnetx",
      filterKey: "ai",
      isGallery: true,
      slides: thesisSlideImages,
      metric: "91.11% Peak Acc • 5-Fold CV",
      category: "Computer Vision & Medical AI • Undergraduate Thesis",
      title: "SkinNetX — Skin Disease Image Classification",
      subtitle: "Hybrid MobileNetV2 + Xception Architecture with CLAHE Preprocessing",
      description: "Compiled 1,429 clinical skin images across four classes and trained a hybrid MobileNetV2–Xception feature-fusion classifier with CLAHE contrast preprocessing, reaching 91.11% peak accuracy under 5-fold cross-validation.",
      details: "Preprocessed input images with Contrast Limited Adaptive Histogram Equalization (CLAHE) to sharpen local lesion boundaries before concatenating feature maps from MobileNetV2 and Xception. Evaluated generalization via 5-Fold Stratified Shuffle Split CV against standalone MobileNetV2 and Xception baselines.",
      tags: ["Python", "TensorFlow", "MobileNetV2", "Xception", "CLAHE", "5-Fold CV"]
    },
    {
      id: "hris",
      filterKey: "systems",
      isGallery: true,
      slides: hrisSlideImages,
      metric: "2-Tier Approval • Holiday Exclusion",
      category: "Enterprise Information Systems & Full-Stack Web",
      title: "HRIS — Leave Management & Approval Workflow",
      subtitle: "Two-Tier Approval Chain, Working-Day Calculator & Role Switcher",
      description: "Developed a web-based leave management system that calculates net working days by excluding weekends and national holidays, routes requests through a two-tier approval chain (Manager to HR Admin), and exports leave recaps to CSV.",
      details: "Implemented distinct views and permissions for Employee, Manager, and HR Admin roles alongside an in-app role switcher to test approval states without re-authenticating. Built quota deduction checks against Annual (12d), Sick (10d), and Important (5d) leave balances, an active team leave board, and a configurable national holiday table.",
      tags: ["Next.js", "PostgreSQL", "Prisma", "RBAC", "Workflow Engine", "Tailwind CSS"]
    },
    {
      id: "optima",
      filterKey: "systems",
      isGallery: false,
      metric: "5 ISO 25010 Attributes • Bowtie Risk",
      category: "Enterprise Systems & Risk Governance",
      title: "Optima Consultant — IT Quality & Risk Audit",
      subtitle: "ISO/IEC 25010 Evaluation & Bowtie Risk Analysis",
      description: "Audited a live University Student Information System across 5 ISO/IEC 25010 quality characteristics and modeled failure scenarios using Bowtie risk diagrams to specify technical controls.",
      details: "Assessed reliability, maintainability, usability, performance efficiency, and security during peak course-registration traffic. Mapped root causes and preventive/mitigative controls into four concrete deliverables: horizontal server scaling, zero-downtime deployment pipelines, UI refactoring, and multi-factor authentication (MFA).",
      tags: ["ISO/IEC 25010", "Bowtie Risk Analysis", "System Audit", "IT Governance", "QA"]
    },
    {
      id: "branding",
      filterKey: "systems",
      isGallery: false,
      metric: "1.6M+ Organic Impressions",
      category: "Brand Operations & E-Commerce",
      title: "Kurangwaktu",
      subtitle: "Independent Apparel Brand Operations & Digital Distribution",
      description: "Founded and operate an independent music-inspired apparel brand in Surabaya, generating 1.6M+ organic impressions across social channels while managing garment production, vendor budgets, and multi-platform storefronts.",
      details: "Handled garment pattern specifications, vendor sampling, production costing, and drop schedules. Tracked post reach and conversion metrics across social and marketplace channels to adjust visual direction and release timing.",
      tags: ["Brand Operations", "Product Lifecycle", "Social Analytics", "E-Commerce"]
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
      role: "Founder / Creative Lead", 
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

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedProject) {
        if (e.key === 'Escape') setSelectedProject(null);
        if (selectedProject.isGallery && selectedProject.slides) {
          if (e.key === 'ArrowRight') {
            setCurrentSlide((prev) => Math.min(selectedProject.slides.length - 1, prev + 1));
          }
          if (e.key === 'ArrowLeft') {
            setCurrentSlide((prev) => Math.max(0, prev - 1));
          }
        }
      }
      if (selectedExperience) {
        if (e.key === 'Escape') setSelectedExperience(null);
        if (selectedExperience.images && selectedExperience.images.length > 1) {
          if (e.key === 'ArrowRight') {
            setExpSlide((prev) => Math.min(selectedExperience.images.length - 1, prev + 1));
          }
          if (e.key === 'ArrowLeft') {
            setExpSlide((prev) => Math.max(0, prev - 1));
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, selectedExperience]);

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter((p) => p.filterKey === activeFilter);

  const filterTabs = [
    { key: 'all', label: 'All Work (05)' },
    { key: 'ai', label: 'AI & Vision' },
    { key: 'cloud', label: 'Cloud & Backend' },
    { key: 'systems', label: 'Systems & Brand' }
  ];

  return (
    <div className={`min-h-screen font-sans relative flex flex-col transition-colors duration-300 selection:bg-indigo-500 selection:text-white ${
      darkMode 
        ? 'bg-[#131417] text-[#F1F3F5]' 
        : 'bg-[#F4F3EF] text-[#18181B]'
    }`}>
      
      {/* Header */}
      <header className={`border-b backdrop-blur-md sticky top-0 z-30 transition-colors duration-300 ${
        darkMode 
          ? 'border-[#2A2D34] bg-[#131417]/90' 
          : 'border-[#E2E0D8] bg-[#F4F3EF]/90'
      }`}>
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
            <span className={`text-sm font-semibold tracking-tight ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
              {profile.name}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg border transition cursor-pointer flex items-center justify-center ${
                darkMode 
                  ? 'bg-[#1C1E24] border-[#2E323B] text-amber-300 hover:bg-[#252830]' 
                  : 'bg-white border-[#DCDAD1] text-zinc-700 hover:bg-zinc-100'
              }`}
              title="Toggle Theme"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a 
              href={`mailto:${profile.email}`} 
              className="px-3.5 py-2 text-xs font-medium rounded-lg transition flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm"
            >
              Get in Touch <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-5xl mx-auto px-6 py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 flex justify-center lg:justify-end order-first lg:order-last">
            <div className={`border p-2 rounded-2xl overflow-hidden w-[235px] h-[305px] flex items-center justify-center transition-colors duration-300 shadow-lg ${
              darkMode 
                ? 'bg-[#1B1D23] border-[#2E323B]' 
                : 'bg-white border-[#DCDAD1]'
            }`}>
              <img 
                src="/profile.png" 
                alt={profile.name} 
                className="w-full h-full object-cover rounded-xl" 
              />
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 border text-[11px] rounded-md font-mono tracking-tight transition-colors duration-300 ${
              darkMode 
                ? 'bg-[#1B1D23] border-[#2E323B] text-zinc-300' 
                : 'bg-white border-[#DCDAD1] text-zinc-700 shadow-sm'
            }`}>
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              OPEN TO AI / CLOUD / DATA ROLES • {profile.location}
            </div>

            <div className="space-y-3">
              <h1 className={`text-4xl sm:text-5xl font-bold tracking-tight ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
                {profile.name}
              </h1>
              <p className={`text-base sm:text-lg font-medium leading-snug ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                {profile.title}
              </p>
            </div>

            <p className={`leading-relaxed max-w-2xl text-sm ${darkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>
              {profile.bio}
            </p>
            
            <div className="flex flex-wrap gap-2.5 pt-2">
              <a 
                href={profile.cvPath} 
                target="_blank" 
                rel="noopener noreferrer"
                download
                className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg text-xs transition shadow-sm"
              >
                <FileText className="w-3.5 h-3.5" /> Download CV
              </a>

              <a 
                href={profile.linkedin} 
                target="_blank" 
                rel="noreferrer"
                className={`flex items-center gap-1.5 px-4 py-2.5 border rounded-lg text-xs font-medium transition ${
                  darkMode 
                    ? 'bg-[#1B1D23] hover:bg-[#242730] border-[#2E323B] text-zinc-200' 
                    : 'bg-white hover:bg-zinc-50 border-[#DCDAD1] text-zinc-800 shadow-sm'
                }`}
              >
                LinkedIn <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
              </a>
              
              <a 
                href={`mailto:${profile.email}`}
                className={`flex items-center gap-2 px-4 py-2.5 border rounded-lg text-xs font-mono transition ${
                  darkMode 
                    ? 'bg-[#1B1D23] hover:bg-[#242730] border-[#2E323B] text-zinc-200' 
                    : 'bg-white hover:bg-zinc-50 border-[#DCDAD1] text-zinc-700 shadow-sm'
                }`}
              >
                <Mail className="w-3.5 h-3.5 text-teal-400" /> {profile.email}
              </a>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className={`max-w-5xl mx-auto px-6 py-14 border-t transition-colors duration-300 ${
          darkMode ? 'border-[#262930]' : 'border-[#E2E0D8]'
        }`}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className={`text-lg font-bold tracking-tight flex items-center gap-2 ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
                <Terminal className="w-4 h-4 text-indigo-400" /> Selected Engineering & Product Work
              </h2>
              <p className={`text-xs mt-1 ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                Architecture notes, validation benchmarks, and presentation decks.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-1.5">
              {filterTabs.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveFilter(tab.key)}
                  className={`px-3 py-1.5 text-xs font-mono rounded-lg border transition cursor-pointer ${
                    activeFilter === tab.key
                      ? 'bg-indigo-600 text-white border-indigo-500 font-semibold shadow-sm'
                      : darkMode
                        ? 'bg-[#1B1D23] text-zinc-300 border-[#2E323B] hover:bg-[#242730]'
                        : 'bg-white text-zinc-600 border-[#DCDAD1] hover:text-zinc-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredProjects.map((proj) => (
              <div 
                key={proj.id} 
                className={`border rounded-xl p-6 flex flex-col justify-between transition-all duration-200 ${
                  darkMode 
                    ? 'bg-[#1B1D23] border-[#2E323B] hover:border-[#3F4552]' 
                    : 'bg-white border-[#DCDAD1] hover:border-zinc-400 shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`text-[11px] font-mono uppercase tracking-wider ${darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>
                      {proj.category.split('•')[0].trim()}
                    </span>
                    <span className={`text-[11px] font-mono px-2.5 py-0.5 rounded-md border ${
                      darkMode 
                        ? 'bg-teal-950/60 text-teal-300 border-teal-800/70' 
                        : 'bg-teal-50 text-teal-800 border-teal-200'
                    }`}>
                      {proj.metric}
                    </span>
                  </div>

                  <h3 className={`text-base font-bold mb-1 ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
                    {proj.title}
                  </h3>
                  <p className={`text-xs font-medium mb-3 ${darkMode ? 'text-indigo-300/90' : 'text-indigo-600'}`}>
                    {proj.subtitle}
                  </p>
                  <p className={`text-xs leading-relaxed mb-6 ${darkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>
                    {proj.description}
                  </p>
                </div>

                <div className={`space-y-4 pt-4 border-t ${darkMode ? 'border-[#2A2E37]' : 'border-zinc-100'}`}>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tags.map((tag, tIdx) => (
                      <span 
                        key={tIdx} 
                        className={`text-[11px] px-2 py-0.5 rounded-md border font-mono ${
                          darkMode 
                            ? 'bg-[#131417] text-zinc-300 border-[#2A2E37]' 
                            : 'bg-[#F4F3EF] text-zinc-700 border-[#DCDAD1]'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setCurrentSlide(0);
                      setSelectedProject(proj);
                    }}
                    className={`w-full py-2.5 px-4 border font-medium text-xs rounded-lg transition flex items-center justify-center gap-2 cursor-pointer ${
                      darkMode 
                        ? 'bg-[#242730] hover:bg-[#2E323D] border-[#353A47] text-white' 
                        : 'bg-[#F4F3EF] hover:bg-[#EAE8E1] border-[#DCDAD1] text-zinc-900'
                    }`}
                  >
                    <Briefcase className="w-3.5 h-3.5 text-indigo-400" />
                    {proj.isGallery ? `Inspect Architecture & Deck (${proj.slides.length} Slides)` : 'Read Technical Case Study'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section className={`border-t py-14 transition-colors duration-300 ${
          darkMode ? 'border-[#262930] bg-[#16181D]' : 'border-[#E2E0D8] bg-[#ECEAE3]/60'
        }`}>
          <div className="max-w-5xl mx-auto px-6">
            <h2 className={`text-lg font-bold tracking-tight mb-6 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
              <GraduationCap className="w-4 h-4 text-indigo-400" /> Experience & Leadership
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {experiences.map((exp, idx) => (
                <div 
                  key={idx} 
                  className={`flex justify-between items-start border p-4 rounded-xl transition-colors duration-300 ${
                    darkMode 
                      ? 'bg-[#1B1D23] border-[#2E323B]' 
                      : 'bg-white border-[#DCDAD1] shadow-sm'
                  }`}
                >
                  <div className="space-y-1">
                    <h3 className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-zinc-900'}`}>{exp.role}</h3>
                    <p className={`text-xs ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>{exp.org}</p>
                    
                    {exp.images && exp.images.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setExpSlide(0);
                          setSelectedExperience(exp);
                        }}
                        className={`pt-1.5 inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer ${
                          darkMode ? 'text-teal-400 hover:text-teal-300' : 'text-indigo-600 hover:text-indigo-500'
                        }`}
                      >
                        <Camera className="w-3.5 h-3.5" /> View Documentation ({exp.images.length})
                      </button>
                    )}
                  </div>
                  <span className={`text-[11px] font-mono px-2.5 py-0.5 rounded-md border shrink-0 ${
                    darkMode 
                      ? 'bg-[#131417] text-zinc-300 border-[#2A2E37]' 
                      : 'bg-[#F4F3EF] text-zinc-700 border-[#DCDAD1]'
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
        <div 
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className={`border w-full max-w-4xl rounded-xl flex flex-col shadow-2xl overflow-hidden ${
              darkMode ? 'bg-[#1B1D23] border-[#2E323B] text-white' : 'bg-white border-[#DCDAD1] text-zinc-900'
            }`}
          >
            <div className={`px-6 py-4 border-b flex justify-between items-center ${
              darkMode ? 'border-[#2A2E37] bg-[#16181D]' : 'border-[#E2E0D8] bg-[#F4F3EF]'
            }`}>
              <div>
                <h3 className="text-sm font-bold">{selectedProject.title}</h3>
                <p className={`text-xs ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>{selectedProject.subtitle}</p>
              </div>
              <button 
                type="button" 
                onClick={() => setSelectedProject(null)} 
                className={`p-1.5 rounded-lg cursor-pointer ${
                  darkMode ? 'text-zinc-300 hover:text-white bg-[#242730]' : 'text-zinc-600 hover:text-black bg-zinc-200'
                }`}
                title="Close (Esc)"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className={`p-6 flex flex-col gap-4 justify-center min-h-[380px] ${
              darkMode ? 'bg-[#131417]' : 'bg-[#F4F3EF]'
            }`}>
              {selectedProject.details && (
                <div className={`p-4 rounded-lg border text-xs leading-relaxed ${
                  darkMode ? 'bg-[#1B1D23] border-[#2E323B] text-zinc-200' : 'bg-white border-[#DCDAD1] text-zinc-700'
                }`}>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-teal-400 block mb-1">
                    Architecture & Validation Notes
                  </span>
                  {selectedProject.details}
                </div>
              )}

              {selectedProject.isGallery && selectedProject.slides && (
                <div className={`relative w-full h-[360px] flex items-center justify-center rounded-lg overflow-hidden border ${
                  darkMode ? 'bg-[#1B1D23] border-[#2E323B]' : 'bg-white border-[#DCDAD1]'
                }`}>
                  <img 
                    src={selectedProject.slides[currentSlide]} 
                    alt={`Slide ${currentSlide + 1}`} 
                    loading="lazy"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              )}
            </div>

            <div className={`px-6 py-3 border-t flex justify-between items-center ${
              darkMode ? 'border-[#2A2E37] bg-[#16181D]' : 'border-[#E2E0D8] bg-[#F4F3EF]'
            }`}>
              {selectedProject.isGallery && selectedProject.slides ? (
                <>
                  <div className="flex items-center gap-2">
                    <button 
                      type="button"
                      disabled={currentSlide === 0} 
                      onClick={() => setCurrentSlide(prev => Math.max(0, prev - 1))}
                      className={`p-1.5 disabled:opacity-30 rounded-md cursor-pointer ${
                        darkMode ? 'bg-[#242730] hover:bg-[#2E323D] text-white' : 'bg-zinc-200 hover:bg-zinc-300 text-zinc-900'
                      }`}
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
                      className={`p-1.5 disabled:opacity-30 rounded-md cursor-pointer ${
                        darkMode ? 'bg-[#242730] hover:bg-[#2E323D] text-white' : 'bg-zinc-200 hover:bg-zinc-300 text-zinc-900'
                      }`}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <span className={`hidden sm:inline text-[11px] font-mono ml-2 ${darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>
                      Use ← → keys
                    </span>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setSelectedProject(null)} 
                    className={`px-3 py-1.5 text-xs rounded-md cursor-pointer ${
                      darkMode ? 'bg-[#242730] hover:bg-[#2E323D] text-white' : 'bg-zinc-200 hover:bg-zinc-300 text-zinc-800'
                    }`}
                  >
                    Close
                  </button>
                </>
              ) : (
                <button 
                  type="button"
                  onClick={() => setSelectedProject(null)} 
                  className={`px-3 py-1.5 text-xs rounded-md cursor-pointer ml-auto ${
                    darkMode ? 'bg-[#242730] hover:bg-[#2E323D] text-white' : 'bg-zinc-200 hover:bg-zinc-300 text-zinc-800'
                  }`}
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
        <div 
          onClick={() => setSelectedExperience(null)}
          className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className={`border max-w-lg w-full rounded-xl overflow-hidden shadow-2xl flex flex-col ${
              darkMode ? 'bg-[#1B1D23] border-[#2E323B] text-white' : 'bg-white border-[#DCDAD1] text-zinc-900'
            }`}
          >
            <div className={`px-6 py-4 border-b flex justify-between items-center ${
              darkMode ? 'border-[#2A2E37] bg-[#16181D]' : 'border-[#E2E0D8] bg-[#F4F3EF]'
            }`}>
              <div>
                <span className="text-xs font-bold flex items-center gap-2">
                  <Camera className="text-teal-400 w-4 h-4" /> {selectedExperience.org}
                </span>
                <p className={`text-xs ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>{selectedExperience.role}</p>
              </div>
              <button 
                type="button" 
                onClick={() => setSelectedExperience(null)} 
                className={`p-1.5 rounded-md cursor-pointer ${
                  darkMode ? 'text-zinc-300 hover:text-white bg-[#242730]' : 'text-zinc-600 hover:text-black bg-zinc-200'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className={`p-4 flex items-center justify-center ${darkMode ? 'bg-[#131417]' : 'bg-[#F4F3EF]'}`}>
              <div className={`relative w-full h-[320px] flex items-center justify-center rounded-lg overflow-hidden border ${
                darkMode ? 'bg-[#1B1D23] border-[#2E323B]' : 'bg-white border-[#DCDAD1]'
              }`}>
                <img 
                  src={selectedExperience.images[expSlide]} 
                  alt="Documentation" 
                  loading="lazy"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>

            <div className={`px-6 py-3 border-t flex justify-between items-center ${
              darkMode ? 'border-[#2A2E37] bg-[#16181D]' : 'border-[#E2E0D8] bg-[#F4F3EF]'
            }`}>
              {selectedExperience.images.length > 1 ? (
                <div className="flex items-center gap-2">
                  <button 
                    type="button"
                    disabled={expSlide === 0} 
                    onClick={() => setExpSlide(prev => Math.max(0, prev - 1))}
                    className={`p-1.5 disabled:opacity-30 rounded-md cursor-pointer ${
                      darkMode ? 'bg-[#242730] hover:bg-[#2E323D] text-white' : 'bg-zinc-200 hover:bg-zinc-300 text-zinc-900'
                    }`}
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
                    className={`p-1.5 disabled:opacity-30 rounded-md cursor-pointer ${
                      darkMode ? 'bg-[#242730] hover:bg-[#2E323D] text-white' : 'bg-zinc-200 hover:bg-zinc-300 text-zinc-900'
                    }`}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <span className="text-xs font-mono opacity-70">1 Photo Available</span>
              )}

              <button 
                type="button"
                onClick={() => setSelectedExperience(null)} 
                className={`px-3 py-1.5 text-xs rounded-md cursor-pointer ${
                  darkMode ? 'bg-[#242730] hover:bg-[#2E323D] text-white' : 'bg-zinc-200 hover:bg-zinc-300 text-zinc-800'
                }`}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className={`border-t py-6 text-center text-xs transition-colors duration-300 ${
        darkMode ? 'border-[#262930] bg-[#131417] text-zinc-400' : 'border-[#E2E0D8] bg-[#F4F3EF] text-zinc-600'
      }`}>
        <p>© 2026 Lutfi Farhan Prayoga. Built with Next.js & Tailwind CSS.</p>
      </footer>
    </div>
  );
}