import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Code, User, GraduationCap, Download, Star, Sparkles } from 'lucide-react';

const Portfolio = () => {
  const [isVisible, setIsVisible] = useState({});
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible((prev) => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting,
          }));
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('section');
    sections.forEach((section) => observer.observe(section));

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      observer.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const projects = [
    {
      title: 'DrugZA Dashboard',
      tech: ['Next.js', 'TypeScript', 'Tailwind'],
      link: 'https://drug-za-dashboard-test.vercel.app',
      description: 'Enterprise pharmaceutical management dashboard with real-time analytics.',
      icon: '🏥'
    },
    {
      title: 'Addrous LMS',
      tech: ['React.js', 'Node.js'],
      dashboard: 'https://lms-work.vercel.app',
      website: 'https://lms-website-omega.vercel.app/login',
      description: 'Complete Learning Management System with course management.',
      icon: '📚'
    },
    {
      title: 'Helw Zaman',
      tech: ['HTML5', 'CSS3', 'JavaScript'],
      link: 'https://helwzaman.com',
      description: 'Modern corporate website with optimized performance.',
      icon: '🌟'
    },
    { title: 'Self-Balancing Robot', tech: ['C++', 'Arduino'], description: 'Autonomous robot with PID control and sensor fusion.', icon: '🤖' }
  ];

  const experience = [
    { title: 'Front-End Developer', company: 'Innovation Agency', period: 'Jan 2025 - Present', description: 'Leading development of modern web applications using React.js and Next.js.', icon: '💼' },
    { title: 'Technical Engineer', company: 'IEEE ET Student Branch', period: '2021 - Present', description: 'Top 10 member across 4 seasons. Leading workshops and mentoring.', icon: '⚡' },
    { title: 'ICDL Trainer', company: 'Training Institute', period: '2022 - 2024', description: 'Delivered digital literacy programs with 95% success rate.', icon: '🎓' }
  ];

  const skills = {
    frontend: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'HTML/CSS', 'Tailwind CSS'],
    embedded: ['Arduino', 'C/C++', 'Embedded Systems', 'IoT', 'Control Systems'],
    tools: ['Git', 'GitHub', 'VS Code', 'Figma']
  };

  return (
<div className="min-h-screen bg-black text-white relative overflow-hidden pt-28 lg:pt-32">
      {/* Background Effects */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20"></div>
        <div className="absolute top-20 left-10 w-2 h-2 bg-purple-400 rounded-full animate-ping"></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-pink-400 rounded-full animate-pulse"></div>
        <div className="absolute bottom-40 right-10 w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
      </div>

      {/* Mouse Gradient */}
      <div
        className="fixed w-96 h-96 rounded-full opacity-20 pointer-events-none z-10 transition-all duration-500"
        style={{
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.3) 0%, transparent 70%)',
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
        }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/20 backdrop-blur-xl border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-bold text-lg">
                SM
              </div>
              <div>
                <div className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Shrouk Mostafa
                </div>
                <div className="text-sm text-gray-400">Front-End Developer</div>
              </div>
            </div>
            <div className="hidden lg:flex items-center space-x-8">
              {['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-gray-300 hover:text-white transition-all duration-300 relative group py-2">
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
             <button
  type="button"
  onClick={() => {
    const link = document.createElement('a');
    link.href = '/Shrouk-Mostafa-Ahmed.pdf';      // تأكد إن الملف داخل public/
    link.download = 'Shrouk-Mostafa-Ahmed.pdf';   // اسم ملف التحميل
    document.body.appendChild(link);
    link.click();
    link.remove();
  }}
  className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-xl hover:scale-105 transition-all duration-300 flex items-center space-x-2"
>
  <Download className="w-4 h-4" />
  <span>Resume</span>
</button>


            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative z-20">
        <div className="text-center px-6 max-w-6xl mx-auto">
          <div className="mb-0">
            <div className="w-60 h-60 mx-auto relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 opacity-60 animate-spin" style={{ animationDuration: '10s' }}></div>
            <div className="absolute inset-2 rounded-full overflow-hidden bg-black">
  <img
    src="/WhatsApp Image 2025-08-24 at 2.10.42 PM.jpeg"         
    alt="Shrouk Mostafa"
    className="w-full  object-cover"
  />
</div>

              
            </div>
          </div>

          <h1 className="text-7xl lg:text-9xl font-black mb-8 leading-none">
            <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600 bg-clip-text text-transparent">Shrouk</span>
            <span className="block text-white mt-0">Mostafa Ahmed</span>
          </h1>

          <div className="flex flex-wrap justify-center items-center gap-4 mb-10">
            <div className="flex items-center bg-white/10 backdrop-blur-md px-5 py-2 rounded-full border border-white/20">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse mr-3"></div>
              <span className="text-sm font-medium">Available for work</span>
            </div>
            <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-md px-5 py-2 rounded-full border border-purple-500/30">
              <span className="text-sm font-semibold">Front-End Developer</span>
            </div>
            <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-md px-5 py-2 rounded-full border border-blue-500/30">
              <span className="text-sm font-semibold">Electronics Engineer</span>
            </div>
          </div>

          <p className="text-2xl lg:text-3xl text-gray-300 mb-14 max-w-5xl mx-auto leading-relaxed">
            Crafting digital experiences that bridge <span className="text-purple-400 font-bold"> engineering precision </span> with <span className="text-pink-400 font-bold"> creative innovation</span>
          </p>

          <div className="flex flex-wrap justify-center gap-8 mb-20">
            <a href="#contact" className="group bg-gradient-to-r from-purple-600 to-pink-600 px-10 py-4 rounded-2xl font-semibold hover:scale-105 transition-all duration-300 shadow-2xl text-lg">
              <span className="flex items-center space-x-3">
                <Mail className="w-6 h-6" />
                <span>Let's Talk</span>
              </span>
            </a>
            <a href="#projects" className="group bg-white/10 backdrop-blur-md px-10 py-4 rounded-2xl font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300 text-lg">
              <span className="flex items-center space-x-3">
                <Code className="w-6 h-6" />
                <span>View Work</span>
              </span>
            </a>
          </div>

          <div className="grid grid-cols-3 gap-12">
            <div className="text-center">
              <div className="text-4xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">4+</div>
              <div className="text-sm text-gray-400">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">100+</div>
              <div className="text-sm text-gray-400">Students Trained</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">1+</div>
              <div className="text-sm text-gray-400">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className={`transition-all duration-1000 ${isVisible.about ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
            <div className="text-center mb-20">
              <h2 className="text-6xl font-black mb-6">
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">About Me</span>
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
            </div>

            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div className="space-y-8">
                <p className="text-xl text-gray-300 leading-relaxed">
                  Final-year Communications and Electronics Engineering student at New Cairo Academy, passionate about bridging hardware and software through innovative web solutions.
                </p>
                <p className="text-xl text-gray-300 leading-relaxed">
                  My unique background combines deep technical knowledge in embedded systems with modern front-end development expertise, creating powerful yet user-friendly solutions.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                    <MapPin className="w-8 h-8 text-purple-400 mb-3" />
                    <h3 className="font-bold mb-2">Location</h3>
                    <p className="text-gray-400">Cairo, Egypt</p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                    <Star className="w-8 h-8 text-yellow-400 mb-3" />
                    <h3 className="font-bold mb-2">Languages</h3>
                    <p className="text-gray-400">Arabic, English</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-10 rounded-3xl border border-white/20">
                <div className="flex items-center mb-8">
                  <GraduationCap className="w-10 h-10 text-purple-400 mr-4" />
                  <h3 className="text-3xl font-bold">Education</h3>
                </div>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-bold text-xl mb-2">Bachelor of Engineering</h4>
                    <p className="text-purple-400 font-semibold">New Cairo Academy</p>
                    <p className="text-gray-400">Communications & Electronics (2021 - Present)</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-xl mb-2">Technical Diploma</h4>
                    <p className="text-blue-400 font-semibold">El Salam Technical Cluster</p>
                    <p className="text-gray-400">Triple Grade Distinction (2017 - 2020)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-32 px-6 bg-white/5 relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className={`transition-all duration-1000 ${isVisible.experience ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
            <div className="text-center mb-20">
              <h2 className="text-6xl font-black mb-6">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Experience</span>
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full"></div>
            </div>

            <div className="space-y-8">
              {experience.map((exp, index) => (
                <div key={index} className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/20 hover:scale-105 transition-all duration-300">
                  <div className="flex items-start space-x-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center text-2xl">{exp.icon}</div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-2xl font-bold text-white">{exp.title}</h3>
                          <p className="text-xl text-blue-400 font-semibold">{exp.company}</p>
                        </div>
                        <span className="text-gray-400">{exp.period}</span>
                      </div>
                      <p className="text-gray-300 leading-relaxed">{exp.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6 relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className={`transition-all duration-1000 ${isVisible.projects ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
            <div className="text-center mb-20">
              <h2 className="text-6xl font-black mb-6">
                <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">Featured Projects</span>
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto rounded-full"></div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <div key={index} className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl border border-white/20 p-8 hover:scale-105 transition-all duration-300">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center text-2xl">{project.icon}</div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                    </div>
                  </div>

                  <p className="text-gray-300 mb-6">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, idx) => (
                      <span key={idx} className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 px-3 py-1 rounded-full text-sm border border-green-500/30">{tech}</span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-4">
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-3 rounded-xl font-semibold hover:scale-105 transition-all duration-300">
                        <ExternalLink className="w-4 h-4" />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {project.dashboard && (
                      <a href={project.dashboard} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 bg-white/10 px-6 py-3 rounded-xl font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300">
                        <Code className="w-4 h-4" />
                        <span>Dashboard</span>
                      </a>
                    )}
                    {project.website && (
                      <a href={project.website} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 bg-white/10 px-6 py-3 rounded-xl font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300">
                        <ExternalLink className="w-4 h-4" />
                        <span>Website</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-6 bg-white/5 relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className={`transition-all duration-1000 ${isVisible.skills ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
            <div className="text-center mb-20">
              <h2 className="text-6xl font-black mb-6">
                <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">Skills</span>
              </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-yellow-500 to-orange-500 mx-auto rounded-full"></div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/20">
                <h3 className="text-2xl font-bold text-purple-400 mb-6">Frontend</h3>
                <div className="flex flex-wrap gap-3">
                  {skills.frontend.map((skill, index) => (
                    <span key={index} className="bg-purple-600/20 text-purple-300 px-3 py-2 rounded-full text-sm hover:scale-105 transition-transform">{skill}</span>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/20">
                <h3 className="text-2xl font-bold text-blue-400 mb-6">Embedded</h3>
                <div className="flex flex-wrap gap-3">
                  {skills.embedded.map((skill, index) => (
                    <span key={index} className="bg-blue-600/20 text-blue-300 px-3 py-2 rounded-full text-sm hover:scale-105 transition-transform">{skill}</span>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/20">
                <h3 className="text-2xl font-bold text-green-400 mb-6">Tools</h3>
                <div className="flex flex-wrap gap-3">
                  {skills.tools.map((skill, index) => (
                    <span key={index} className="bg-green-600/20 text-green-300 px-3 py-2 rounded-full text-sm hover:scale-105 transition-transform">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 relative z-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className={`transition-all duration-1000 ${isVisible.contact ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
            <h2 className="text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Let's Connect</span>
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto rounded-full mb-8"></div>
            <p className="text-xl text-gray-300 mb-12">Ready to bring innovative ideas to life? Let's work together!</p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <a href="mailto:sm5792199@gmail.com" className="flex flex-col items-center p-6 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl border border-white/20 hover:scale-105 transition-all duration-300">
                <Mail className="w-8 h-8 text-purple-400 mb-3" />
                <span className="text-gray-300 text-sm">Email</span>
              </a>

              <a href="tel:01127600761" className="flex flex-col items-center p-6 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl border border-white/20 hover:scale-105 transition-all duration-300">
                <Phone className="w-8 h-8 text-green-400 mb-3" />
                <span className="text-gray-300 text-sm">Phone</span>
              </a>

              <a href="https://linkedin.com/in/shrouk-mostafa-6b19bb2b0" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center p-6 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl border border-white/20 hover:scale-105 transition-all duration-300">
                <Linkedin className="w-8 h-8 text-blue-400 mb-3" />
                <span className="text-gray-300 text-sm">LinkedIn</span>
              </a>

              {/* ⚠️ عدّلي رابط GitHub ليبقى بدون مسافات: مثال https://github.com/YourUser */}
              <a href="https://github.com/YourUser" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center p-6 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl border border-white/20 hover:scale-105 transition-all duration-300">
                <Github className="w-8 h-8 text-gray-400 mb-3" />
                <span className="text-gray-300 text-sm">GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/10 bg-black/30 relative z-20">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">© 2025 Shrouk Mostafa Ahmed. Built with React and creative passion.</p>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return <Portfolio />;
}
