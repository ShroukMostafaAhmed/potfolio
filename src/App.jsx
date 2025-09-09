import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Users, User, GraduationCap, Download, Star, Award } from 'lucide-react';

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
      title: 'End-to-End Recruitment Process',
      tech: ['HRMS', 'Excel', 'Interviewing'],
      description: 'Successfully managed complete recruitment cycles for entry-level positions at Innovation Agency.',
      icon: '👥',
      achievements: ['100+ candidates screened', 'Reduced hiring time by 30%']
    },
    {
      title: 'Training Coordination Program',
      tech: ['Training Management', 'Documentation', 'Scheduling'],
      description: 'Coordinated comprehensive training sessions and maintained detailed training records.',
      icon: '📋',
      achievements: ['50+ training sessions', '95% completion rate']
    },
    {
      title: 'Employee Onboarding System',
      tech: ['Documentation', 'Process Management', 'Communication'],
      description: 'Streamlined onboarding process and employee documentation management.',
      icon: '🚀',
      achievements: ['Improved onboarding efficiency', 'Enhanced employee experience']
    },
    {
      title: 'HR Data Management',
      tech: ['HRMS', 'Excel', 'Data Analysis'],
      description: 'Maintained comprehensive employee databases and generated HR analytics.',
      icon: '📊',
      achievements: ['Automated reporting', 'Data accuracy improvement']
    }
  ];

  const experience = [
    {
      title: 'Human Resources Specialist',
      company: 'Innovation Agency',
      period: 'Feb 2024 - Present',
      description: 'Managing end-to-end recruitment process, coordinating training sessions, and handling employee documentation.',
      icon: '💼'
    },
    {
      title: 'HR Training',
      company: 'EBS HR Consulting Estate',
      period: 'Oct 2023 - Jan 2024',
      description: 'Supported training administration, prepared materials, and participated in HR project work.',
      icon: '🎓'
    },
    {
      title: 'Corridors Coordinator',
      company: 'Saudi Sheraton',
      period: 'Apr 2022 - Dec 2022',
      description: 'Maintained coordination between departments and managed shift schedules for optimal guest services.',
      icon: '🏨'
    }
  ];

  const skills = {
    hr: ['Recruitment & Selection', 'Training Coordination', 'Personnel Affairs', 'Employee Engagement', 'Performance Management', 'Onboarding'],
    technical: ['HRMS Systems', 'Microsoft Excel (HR)', 'Data Management', 'Payroll', 'Visio', 'Strategic Planning'],
    soft: ['Communication', 'Time Management', 'Leadership', 'Problem Solving', 'Team Collaboration', 'Attention to Detail']
  };

  const certifications = [
    {
      title: 'Elegant Human Resources Diploma',
      issuer: 'EBS Elegant Business Solutions Co.',
      year: '2023',
      topics: ['Personnel Management', 'Payroll', 'Strategic Planning', 'Performance Management']
    },
    {
      title: 'ICDL Course',
      issuer: 'International Computer Driving Licence',
      year: '2022',
      topics: ['Computer Skills', 'Digital Literacy']
    },
    {
      title: 'Standard English Course',
      year: '2022',
      topics: ['Business Communication', 'Professional English']
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white relative overflow-hidden pt-28 lg:pt-32">
      {/* Background Effects */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-gray-900 to-cyan-900/20"></div>
        <div className="absolute top-20 left-10 w-2 h-2 bg-blue-400 rounded-full animate-ping"></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-cyan-400 rounded-full animate-pulse"></div>
        <div className="absolute bottom-40 right-10 w-2 h-2 bg-sky-400 rounded-full animate-ping"></div>
      </div>

      {/* Mouse Gradient */}
      <div
        className="fixed w-96 h-96 rounded-full opacity-20 pointer-events-none z-10 transition-all duration-500"
        style={{
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%)',
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
        }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-gray-900/20 backdrop-blur-xl border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center font-bold text-lg">
                MH
              </div>
              <div>
                <div className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Mohamed Hussien
                </div>
                <div className="text-sm text-gray-400">HR Specialist</div>
              </div>
            </div>
            <div className="hidden lg:flex items-center space-x-8">
              {['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-gray-300 hover:text-white transition-all duration-300 relative group py-2">
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = '/Mohamed-Hussien-Soliman-FlowCV-Resume-20250527.pdf';
                  link.download = 'Mohamed-Hussien-CV.pdf';
                  document.body.appendChild(link);
                  link.click();
                  link.remove();
                }}
                className="bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-3 rounded-xl hover:scale-105 transition-all duration-300 flex items-center space-x-2"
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
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 opacity-60 animate-spin" style={{ animationDuration: '10s' }}></div>
             <div className="absolute inset-2 rounded-full overflow-hidden bg-gray-900 flex items-center justify-center">
  <img src="/WhatsApp Image 2025-09-02 at 4.49.16 PM.jpeg" alt="Avatar" className="w-full h-full object-cover" />
</div>

            </div>
          </div>

          <h1 className="text-6xl lg:text-8xl font-black mb-8 leading-none">
            <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-600 bg-clip-text text-transparent">Mohamed</span>
            <span className="block text-white mt-0">Hussien Soliman</span>
          </h1>

          <div className="flex flex-wrap justify-center items-center gap-4 mb-10">
            <div className="flex items-center bg-white/10 backdrop-blur-md px-5 py-2 rounded-full border border-white/20">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse mr-3"></div>
              <span className="text-sm font-medium">Available for opportunities</span>
            </div>
            <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-md px-5 py-2 rounded-full border border-blue-500/30">
              <span className="text-sm font-semibold">HR Specialist</span>
            </div>
            <div className="bg-gradient-to-r from-indigo-500/20 to-blue-500/20 backdrop-blur-md px-5 py-2 rounded-full border border-indigo-500/30">
              <span className="text-sm font-semibold">Recruitment Expert</span>
            </div>
          </div>

          <p className="text-2xl lg:text-3xl text-gray-300 mb-14 max-w-5xl mx-auto leading-relaxed">
            Driving organizational success through <span className="text-blue-400 font-bold">strategic HR practices</span> and <span className="text-cyan-400 font-bold">exceptional talent management</span>
          </p>

          <div className="flex flex-wrap justify-center gap-8 mb-20">
            <a href="#contact" className="group bg-gradient-to-r from-blue-600 to-cyan-600 px-10 py-4 rounded-2xl font-semibold hover:scale-105 transition-all duration-300 shadow-2xl text-lg">
              <span className="flex items-center space-x-3">
                <Mail className="w-6 h-6" />
                <span>Let's Connect</span>
              </span>
            </a>
            <a href="#projects" className="group bg-white/10 backdrop-blur-md px-10 py-4 rounded-2xl font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300 text-lg">
              <span className="flex items-center space-x-3">
                <Users className="w-6 h-6" />
                <span>View Projects</span>
              </span>
            </a>
          </div>

          <div className="grid grid-cols-3 gap-12">
            <div className="text-center">
              <div className="text-4xl font-black bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">2+</div>
              <div className="text-sm text-gray-400">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black bg-gradient-to-r from-cyan-400 to-sky-400 bg-clip-text text-transparent mb-2">100+</div>
              <div className="text-sm text-gray-400">Candidates Processed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black bg-gradient-to-r from-sky-400 to-blue-400 bg-clip-text text-transparent mb-2">50+</div>
              <div className="text-sm text-gray-400">Training Sessions</div>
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
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">About Me</span>
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full"></div>
            </div>

            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div className="space-y-8">
                <p className="text-xl text-gray-300 leading-relaxed">
                  Motivated and results-oriented HR professional with over a year of experience as an HR Coordinator in a fast-paced marketing company.
                </p>
                <p className="text-xl text-gray-300 leading-relaxed">
                  Skilled in recruitment, onboarding, and employee engagement, with strong attention to detail and a proactive approach. Committed to supporting team performance and driving HR processes that align with business goals.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                    <MapPin className="w-8 h-8 text-blue-400 mb-3" />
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
                  <GraduationCap className="w-10 h-10 text-blue-400 mr-4" />
                  <h3 className="text-3xl font-bold">Education</h3>
                </div>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-bold text-xl mb-2">Bachelor of Information Systems</h4>
                    <p className="text-blue-400 font-semibold">Institute of Management Systems and Information</p>
                    <p className="text-gray-400">Administrative Focus (2016 - 2020)</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-xl mb-2">HR Professional Development</h4>
                    <p className="text-cyan-400 font-semibold">Multiple Certifications</p>
                    <p className="text-gray-400">Continuous learning in HR best practices</p>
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
                <span className="bg-gradient-to-r from-cyan-400 to-sky-400 bg-clip-text text-transparent">Experience</span>
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-cyan-500 to-sky-500 mx-auto rounded-full"></div>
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
                <span className="bg-gradient-to-r from-sky-400 to-blue-400 bg-clip-text text-transparent">Key Projects</span>
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-sky-500 to-blue-500 mx-auto rounded-full"></div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <div key={index} className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl border border-white/20 p-8 hover:scale-105 transition-all duration-300">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center text-2xl">{project.icon}</div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                    </div>
                  </div>

                  <p className="text-gray-300 mb-6">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, idx) => (
                      <span key={idx} className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-blue-300 px-3 py-1 rounded-full text-sm border border-blue-500/30">{tech}</span>
                    ))}
                  </div>

                  <div className="space-y-2">
                    {project.achievements.map((achievement, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <Award className="w-4 h-4 text-yellow-400" />
                        <span className="text-gray-300 text-sm">{achievement}</span>
                      </div>
                    ))}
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
                <span className="bg-gradient-to-r from-indigo-400 to-blue-400 bg-clip-text text-transparent">Skills</span>
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-indigo-500 to-blue-500 mx-auto rounded-full"></div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/20">
                <h3 className="text-2xl font-bold text-blue-400 mb-6">HR Core</h3>
                <div className="flex flex-wrap gap-3">
                  {skills.hr.map((skill, index) => (
                    <span key={index} className="bg-blue-600/20 text-blue-300 px-3 py-2 rounded-full text-sm hover:scale-105 transition-transform">{skill}</span>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/20">
                <h3 className="text-2xl font-bold text-cyan-400 mb-6">Technical</h3>
                <div className="flex flex-wrap gap-3">
                  {skills.technical.map((skill, index) => (
                    <span key={index} className="bg-cyan-600/20 text-cyan-300 px-3 py-2 rounded-full text-sm hover:scale-105 transition-transform">{skill}</span>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/20">
                <h3 className="text-2xl font-bold text-sky-400 mb-6">Soft Skills</h3>
                <div className="flex flex-wrap gap-3">
                  {skills.soft.map((skill, index) => (
                    <span key={index} className="bg-sky-600/20 text-sky-300 px-3 py-2 rounded-full text-sm hover:scale-105 transition-transform">{skill}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div className="mt-16">
              <h3 className="text-4xl font-bold text-center text-white mb-12">Certifications</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {certifications.map((cert, index) => (
                  <div key={index} className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/20">
                    <h4 className="font-bold text-lg text-blue-400 mb-2">{cert.title}</h4>
                    <p className="text-gray-300 text-sm mb-2">{cert.issuer}</p>
                    <p className="text-gray-400 text-xs mb-3">{cert.year}</p>
                    <div className="flex flex-wrap gap-2">
                      {cert.topics.map((topic, idx) => (
                        <span key={idx} className="bg-blue-500/20 text-blue-300 px-2 py-1 rounded text-xs">{topic}</span>
                      ))}
                    </div>
                  </div>
                ))}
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
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Let's Connect</span>
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full mb-8"></div>
            <p className="text-xl text-gray-300 mb-12">Ready to enhance your organization's HR capabilities? Let's discuss opportunities!</p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <a href="mailto:M.hussien7380@gmail.com" className="flex flex-col items-center p-6 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl border border-white/20 hover:scale-105 transition-all duration-300">
                <Mail className="w-8 h-8 text-blue-400 mb-3" />
                <span className="text-gray-300 text-sm">Email</span>
              </a>

              <a href="tel:+201027447380" className="flex flex-col items-center p-6 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl border border-white/20 hover:scale-105 transition-all duration-300">
                <Phone className="w-8 h-8 text-green-400 mb-3" />
                <span className="text-gray-300 text-sm">Phone</span>
              </a>

              <a href="https://www.linkedin.com/in/mohamed-hussein-347a19225/" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center p-6 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl border border-white/20 hover:scale-105 transition-all duration-300">
                <Linkedin className="w-8 h-8 text-cyan-400 mb-3" />
                <span className="text-gray-300 text-sm">LinkedIn</span>
              </a>

              <a href="add:Cairo" className="flex flex-col items-center p-6 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl border border-white/20 hover:scale-105 transition-all duration-300">
                <MapPin className="w-8 h-8 text-orange-400 mb-3" />
                <span className="text-gray-300 text-sm">Location</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/10 bg-gray-900/30 relative z-20">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">© 2025 Mohamed Hussien Soliman. Dedicated to HR excellence and organizational growth.</p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;