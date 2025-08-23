import { Mail, Phone, MapPin, ExternalLink, Github, Linkedin } from 'lucide-react';
import './App.css';
import { useState } from 'react';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };
  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-lg sm:text-xl font-bold text-gray-900">Krishna Patel</h1>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-base text-gray-700 hover:text-blue-600 transition-colors">About</a>
              <a href="#skills" className="text-base text-gray-700 hover:text-blue-600 transition-colors">Skills</a>
              <a href="#experience" className="text-base text-gray-700 hover:text-blue-600 transition-colors">Experience</a>
              <a href="#projects" className="text-base text-gray-700 hover:text-blue-600 transition-colors">Projects</a>
              <a href="#contact" className="text-base text-gray-700 hover:text-blue-600 transition-colors">Contact</a>
            </div>
            
            {/* Mobile menu button */}
            <button 
              className="md:hidden p-2 rounded-md hover:bg-gray-100 transition-colors"
              onClick={toggleMobileMenu}
              aria-label="Toggle mobile menu"
            >
              <div className="w-6 h-6 flex flex-col justify-center items-center space-y-1">
                <span className={`w-5 h-0.5 bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
                <span className={`w-5 h-0.5 bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`w-5 h-0.5 bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
              </div>
            </button>
          </div>
          
          {/* Mobile Menu */}
          <div className={`md:hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
            <div className="py-4 space-y-3 border-t border-gray-200 mt-4">
              <a 
                href="#about" 
                className="block text-base text-gray-700 hover:text-blue-600 transition-colors py-2"
                onClick={closeMobileMenu}
              >
                About
              </a>
              <a 
                href="#skills" 
                className="block text-base text-gray-700 hover:text-blue-600 transition-colors py-2"
                onClick={closeMobileMenu}
              >
                Skills
              </a>
              <a 
                href="#experience" 
                className="block text-base text-gray-700 hover:text-blue-600 transition-colors py-2"
                onClick={closeMobileMenu}
              >
                Experience
              </a>
              <a 
                href="#projects" 
                className="block text-base text-gray-700 hover:text-blue-600 transition-colors py-2"
                onClick={closeMobileMenu}
              >
                Projects
              </a>
              <a 
                href="#contact" 
                className="block text-base text-gray-700 hover:text-blue-600 transition-colors py-2"
                onClick={closeMobileMenu}
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 sm:pt-24 pb-16 sm:pb-20 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center">
            <div className="mb-6 sm:mb-8">
              <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full mx-auto mb-4 sm:mb-6 flex items-center justify-center text-white text-2xl sm:text-4xl font-bold shadow-lg overflow-hidden">
                <img
                  src="/myprofile.png"
                  alt="Krishna Patel"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-3 sm:mb-4 px-4">
              Krishna Patel
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 mb-6 sm:mb-8 max-w-3xl mx-auto px-4">
              I build fast, accessible web apps with React, TypeScript, and Node.js.
              <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8 max-w-3xl mx-auto px-4">
              3 years’ experience shipping secure, scalable features across the stack. I care about clean architecture and measurable UX improvements.
            </p>
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 text-sm sm:text-base text-gray-600 mb-6 sm:mb-8">
              <div className="flex items-center gap-2 px-4">
                <Mail size={16} className="sm:w-5 sm:h-5" />
                <span>devloperkp@gmail.com</span>
              </div>
              <div className="flex items-center gap-2 px-4">
                <Phone size={16} className="sm:w-5 sm:h-5" />
                <span>+44 7900714429</span>
              </div>
              <div className="flex items-center gap-2 px-4">
                <MapPin size={16} className="sm:w-5 sm:h-5" />
                <span>London, UK</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 px-4">
              <a
                href="https://www.linkedin.com/in/krishna-patel-3ba086208/"
                className="bg-blue-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-lg text-sm sm:text-base"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={16} className="sm:w-5 sm:h-5" />
                LinkedIn
              </a>
              <a
                href="https://github.com/KrishnaScripts"
                className="bg-gray-900 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 shadow-lg text-sm sm:text-base"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={16} className="sm:w-5 sm:h-5" />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-8 sm:mb-12 lg:mb-16">About Me</h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6 sm:mb-8">
              I’m a frontend‑leaning full‑stack engineer with a Master’s in Computer Applications (M.C.A.) and a strong focus on component design, performance, and accessibility. I enjoy collaborating in distributed teams, mentoring junior developers, and building systems that are easy to extend and maintain.
            </p>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              I enjoy solving complex problems through code and have a strong foundation in both 
              front-end and back-end development. My goal is to create efficient, scalable solutions 
              that make a positive impact. I'm always eager to learn new technologies and collaborate 
              on innovative projects.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-8 sm:mb-12 lg:mb-16">Skills</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Frontend</h3>
              <div className="flex flex-wrap gap-2">
                {['React', 'JavaScript', 'Redux/Redux Toolkit', 'React Router', 'HTML5', 'CSS3', 'Tailwind CSS', 'Material UI', 'WordPress'].map((skill) => (
                  <span key={skill} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Backend</h3>
              <div className="flex flex-wrap gap-2">
                {['Node.js', 'Express.js', 'REST APIs', 'JWT auth', 'input validation', 'error handling'].map((skill) => (
                  <span key={skill} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Databases</h3>
              <div className="flex flex-wrap gap-2">
                {['MongoDB (Mongoose)', 'PostgreSQL', 'SQL Server', 'NoSQL'].map((skill) => (
                  <span key={skill} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Testing & QA</h3>
              <div className="flex flex-wrap gap-2">
                {['Jest', 'manual QA'].map((skill) => (
                  <span key={skill} className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">DevOps & Tooling</h3>
              <div className="flex flex-wrap gap-2">
                {['Git', 'CI/CD', 'Vercel', 'Netlify', 'Render', 'Postman', 'VS Code'].map((skill) => (
                  <span key={skill} className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Soft Skills</h3>
              <div className="flex flex-wrap gap-2">
                {['Clear written & verbal comms', 'problem‑solving', 'attention to detail', 'leadership', 'accountability'].map((skill) => (
                  <span key={skill} className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-8 sm:mb-12 lg:mb-16">Experience</h2>
          <div className="space-y-6 sm:space-y-8 lg:space-y-12">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 sm:p-6 lg:p-8 rounded-xl border-l-4 border-blue-600">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3 sm:mb-4">
                <div>
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Frontend Developer</h3>
                  <p className="text-base sm:text-lg lg:text-xl text-blue-600 font-semibold">WEBFX UK&I - London</p>
                </div>
                <span className="text-sm sm:text-base text-gray-600 font-medium mt-1 sm:mt-0">Jun 2024 – Present</span>
              </div>
              <ul className="text-sm sm:text-base text-gray-700 space-y-1 sm:space-y-2">
                <li>• Built and maintained full‑stack features with MERN stack, reusable React components with TypeScript + Redux Toolkit.</li>
                <li>• Delivered 20+ responsive interfaces (routing, form validation with Formik/Yup, skeletons, toasts, Tailwind), increased engagement 20% (client feedback).</li>
                <li>• Designed secure REST APIs (JWT auth, CRUD, 3rd‑party integrations) with robust validation and error handling.</li>
                <li>• Deployed 3 production apps via CI/CD (Vercel/Render), optimized MongoDB queries (30% faster) reducing API latency 1.5s. Ensured cross‑browser reliability with Jest testing.</li>
              </ul>
            </div>
            
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 sm:p-6 lg:p-8 rounded-xl border-l-4 border-green-600">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3 sm:mb-4">
                <div>
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Frontend Developer</h3>
                  <p className="text-base sm:text-lg lg:text-xl text-green-600 font-semibold">Prakash Software Solutions Pvt Ltd - India</p>
                </div>
                <span className="text-sm sm:text-base text-gray-600 font-medium mt-1 sm:mt-0">Sep 2022 – Jan 2024</span>
              </div>
              <ul className="text-sm sm:text-base text-gray-700 space-y-1 sm:space-y-2">
                <li>• Built React + TypeScript frontends emphasizing maintainability and performance, standardized hooks and Redux patterns.</li>
                <li>• Created Express/Nest.js REST APIs, added unit tests with Jest for reliability and CI confidence.</li>
                <li>• Mentored a junior developer, cut onboarding time 50% and improved review turnaround 25%.</li>
              </ul>
            </div>
            
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 sm:p-6 lg:p-8 rounded-xl border-l-4 border-purple-600">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3 sm:mb-4">
                <div>
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Junior Frontend Developer</h3>
                  <p className="text-base sm:text-lg lg:text-xl text-purple-600 font-semibold">Qtonz Infosoft Pvt Ltd - India</p>
                </div>
                <span className="text-sm sm:text-base text-gray-600 font-medium mt-1 sm:mt-0">Dec 2021 – Sep 2022</span>
              </div>
              <ul className="text-sm sm:text-base text-gray-700 space-y-1 sm:space-y-2">
                <li>• Shipped reusable React components, optimized control flow with events/promises.</li>
                <li>• Adopted TypeScript and ES6+ conventions, implemented Redux for predictable state.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-8 sm:mb-12 lg:mb-16">Featured Projects</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-32 sm:h-40 lg:h-48 bg-gradient-to-br from-blue-500 to-purple-600 p-4 sm:p-6 lg:p-8 flex items-center justify-center">
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white text-center">E‑commerce — Elite Store</h3>
              </div>
              <div className="p-4 sm:p-5 lg:p-6">
                <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">
                  React + TypeScript + Redux Toolkit · Tailwind · Role‑based admin dashboard
                </p>
                <div className="flex flex-wrap gap-1 sm:gap-2 mb-3 sm:mb-4">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs sm:text-sm">React.Js</span>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs sm:text-sm">TypeScript</span>
                  <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded text-xs sm:text-sm">Redux</span>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <a href="https://e-commerce-elite-store.vercel.app/" target="_blank" className="flex-1 bg-blue-600 text-white py-2 px-3 sm:px-4 rounded hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 text-sm">
                    <ExternalLink size={14} className="sm:w-4 sm:h-4" />
                    Demo
                  </a>
                  <a href="https://github.com/KrishnaScripts/E-commerce-EliteStore" target="_blank" className="flex-1 bg-gray-900 text-white py-2 px-3 sm:px-4 rounded hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 text-sm">
                    <Github size={14} className="sm:w-4 sm:h-4" />
                    Code
                  </a>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-32 sm:h-40 lg:h-48 bg-gradient-to-br from-green-500 to-teal-600 p-4 sm:p-6 lg:p-8 flex items-center justify-center">
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white text-center">URL Shortener App</h3>
              </div>
              <div className="p-4 sm:p-5 lg:p-6">
                <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">
                  Created custom URL aliases and implemented click-tracking analytics 
                </p>
                <div className="flex flex-wrap gap-1 sm:gap-2 mb-3 sm:mb-4">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs sm:text-sm">React.Js</span>
                  <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs sm:text-sm">Express.JS</span>
                  <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs sm:text-sm">MongoDB</span>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <a href="https://url-shortner-app-mernstack.onrender.com/" target="_blank" className="flex-1 bg-blue-600 text-white py-2 px-3 sm:px-4 rounded hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 text-sm">
                    <ExternalLink size={14} className="sm:w-4 sm:h-4" />
                    Demo
                  </a>
                  <a href="https://github.com/KrishnaScripts/URL-Shortner-App-MernStack" target="_blank" className="flex-1 bg-gray-900 text-white py-2 px-3 sm:px-4 rounded hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 text-sm">
                    <Github size={14} className="sm:w-4 sm:h-4" />
                    Code
                  </a>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-32 sm:h-40 lg:h-48 bg-gradient-to-br from-orange-500 to-red-600 p-4 sm:p-6 lg:p-8 flex items-center justify-center">
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white text-center">Leave Management System</h3>
              </div>
              <div className="p-4 sm:p-5 lg:p-6">
                <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">
                  A full-stack web application for managing employee leave requests and approvals.
                </p>
                <div className="flex flex-wrap gap-1 sm:gap-2 mb-3 sm:mb-4">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs sm:text-sm">React.JS</span>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs sm:text-sm">Node.JS/Express.JS</span>
                  <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs sm:text-sm">MongoDb</span>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  {/* <a className="flex-1 bg-blue-600 text-white py-2 px-3 sm:px-4 rounded hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 text-sm">
                    <ExternalLink size={14} className="sm:w-4 sm:h-4" />
                    Demo
                  </a> */}
                  <a href="https://github.com/KrishnaScripts/LeaveManagementSystem" target="_blank" className="flex-1 bg-gray-900 text-white py-2 px-3 sm:px-4 rounded hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 text-sm">
                    <Github size={14} className="sm:w-4 sm:h-4" />
                    Code
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-8 sm:mb-12 lg:mb-16">Education</h2>
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-4 sm:p-6 lg:p-8 rounded-xl border-l-4 border-indigo-600">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
                <div>
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-1 sm:mb-2">M.C.A., Computer Science</h3>
                  <p className="text-base sm:text-lg lg:text-xl text-indigo-600 font-semibold">Dharmsinh Desai University</p>
                  <p className="text-sm sm:text-base text-gray-600 mt-1">First Class Honours</p>
                </div>
                <span className="text-sm sm:text-base text-gray-600 font-medium mt-2 sm:mt-0">2022</span>
              </div>
            </div>

            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-4 sm:p-6 lg:p-8 rounded-xl border-l-4 border-indigo-600 mt-6">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
                <div>
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-1 sm:mb-2">B.C.A., Computer Science</h3>
                  <p className="text-base sm:text-lg lg:text-xl text-indigo-600 font-semibold">Veer Narmad South Gujarat University</p>
                  <p className="text-sm sm:text-base text-gray-600 mt-1">First Class Honours</p>
                </div>
                <span className="text-sm sm:text-base text-gray-600 font-medium mt-2 sm:mt-0">2020</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 sm:mb-8">Let's Work Together</h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-700 mb-8 sm:mb-12 max-w-2xl mx-auto">
            I'm always interested in hearing about new opportunities and exciting projects.
            Let's connect and discuss how we can work together!
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 mb-6 sm:mb-8">
            <a
              href="mailto:devloperkp@gmail.com"
              className="bg-blue-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 sm:gap-3 shadow-lg text-base sm:text-lg font-semibold w-full sm:w-auto justify-center"
            >
              <Mail size={18} className="sm:w-5 sm:h-5" />
              Send Email
            </a>
            <a
              href="tel:+447900714429"
              className="bg-green-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2 sm:gap-3 shadow-lg text-base sm:text-lg font-semibold w-full sm:w-auto justify-center"
            >
              <Phone size={18} className="sm:w-5 sm:h-5" />
              Call Me
            </a>
          </div>
          <div className="flex justify-center gap-4 sm:gap-6">
            <a
              href="https://www.linkedin.com/in/developer-krishna/"
              className="text-gray-600 hover:text-blue-600 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={20} className="sm:w-6 sm:h-6" />
            </a>
            <a
              href="https://github.com/KrishnaScripts"
              className="text-gray-600 hover:text-gray-900 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={20} className="sm:w-6 sm:h-6" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-6 sm:py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-sm sm:text-base text-gray-400">
            © 2024 Krishna Patel. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;