import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Code, GraduationCap, Download, Star, Briefcase, Cpu, Layers } from 'lucide-react';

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


  const experience = [
    {
      title: 'Front-End Developer (Full-time)',
      company: 'Innovation Agency',
      period: '01/2025 – 06/2026',
      location: 'Cairo, Egypt',
      description:
        'Contributed to 4 production projects using React.js, Next.js, HTML, CSS and JavaScript: Helw Zaman, DrugZA Dashboard, Addrous (LMS) and DentZone Dashboard.',
      icon: <Code className="w-7 h-7" />,
    },
    {
      title: 'Courses Instructor – ICDL Trainer',
      company: 'Unspecified',
      period: '2024 – Present',
      location: 'Cairo, Egypt',
      description:
        'Delivering accredited ICDL training covering Microsoft Office applications, internet usage and IT fundamentals to strengthen trainees\' digital literacy.',
      icon: <GraduationCap className="w-7 h-7" />,
    },
    {
      title: 'Graphic Designer & Technical Engineer',
      company: 'IEEE ET5 Student Branch',
      period: '2021 – 2025',
      location: 'Cairo, Egypt',
      description:
        'Volunteered for 4 consecutive seasons and recognized as one of the top 10 members of the branch.',
      icon: <Star className="w-7 h-7" />,
    },
  ];

  const internships = [
    {
      company: 'PROFESSIONALS Company',
      role: 'Python Internship — Level 1 & 2',
      period: '09/2025 – 12/2025',
    },
    {
      company: 'Egyptian Airports Company',
      role: 'Database Administration, Applications & Projects, Technical Support',
      period: '09/2024 – 12/2024',
    },
    {
      company: 'Cairo Airport Company',
      role: 'Programming, Cyber Security, Voice & Wireless System Administration',
      period: '06/2024 – 09/2024',
    },
    {
      company: 'Cairo Electric Production Company',
      role: 'Electric & Electronic Machines Controller and Protection',
      period: '07/2023 – 09/2023',
    },
    {
      company: 'Military Production Factories',
      role: 'Electric Machine Test and Control',
      period: '08/2019 – 12/2019',
    },
  ];

  const projects = [
    {
      title: 'Top Frist House',
      tech: ['Next.js'],
      link: 'https://project-testt.vercel.app/',
      period: '07/2026 – Present',
      description: 'Real-estate style marketing site built with Next.js.',
      icon: '🏠',
    },
    {
      title: 'Addrous (LMS)',
      tech: ['React.js'],
      dashboard: 'https://adross-dash.vercel.app',
      website: 'https://adrossweb.vercel.app',
      period: '02/2025 – 08/2025',
      description: 'Learning Management System with a public website and an admin dashboard.',
      icon: '📚',
    },
    {
      title: 'DentZone Dashboard',
      tech: ['Next.js'],
      link: 'http://dent-zone.vercel.app',
      period: '12/2025 – 02/2026',
      description: 'Clinic management dashboard for a dental practice.',
      icon: '🦷',
    },
    {
      title: 'DrugZA Dashboard',
      tech: ['Next.js'],
      link: 'https://drugza.codraeg.com',
      period: '03/2025 – 12/2025',
      description: 'Pharmaceutical management dashboard with real-time data views.',
      icon: '🏥',
    },
    {
      title: 'Helw Zaman',
      tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      link: 'https://helwzaman.com',
      period: '01/2025 – 02/2025',
      description: 'Corporate marketing website built with core web technologies.',
      icon: '🌟',
    },
  ];

  const graduationProjects = [
    {
      title: 'Self-Balancing Robot',
      org: 'El Salam Technical Integrated Cluster',
      description:
        'Developed a self-balancing robot using sensors, microcontrollers and control algorithms to maintain real-time stability, integrating hardware with embedded programming for live sensor-feedback adjustments.',
      icon: <Cpu className="w-7 h-7" />,
    },
    {
      title: '"Emma" – Smart Home Voice Assistant',
      org: 'New Cairo Academy',
      description:
        'Built an AI-powered IoT ecosystem combining an ESP32-based embedded system, a real-time MQTT backend, and an interactive 3D web dashboard for live monitoring — with localized voice recognition and AI speech synthesis.',
      icon: <Layers className="w-7 h-7" />,
    },
  ];

  const skills = {
    frontend: ['React.js', 'Next.js', 'Tailwind CSS', 'Bootstrap', 'HTML', 'CSS', 'SASS', 'JavaScript', 'TypeScript', 'Python'],
    versionControl: ['Git', 'GitHub'],
    embedded: [
      'Arduino',
      'Robotics',
      'Embedded C/C++',
      'Hardware-Software Integration',
      'Control Systems',
      'Wireless Communication',
      'Edge AI (ML on Embedded Devices)',
    ],
    soft: [
      'Problem Solving',
      'Critical Thinking',
      'Attention to Detail',
      'Communication & Presentation',
      'Teamwork & Collaboration',
      'Time Management',
      'Continuous Learning',
    ],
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
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-300 hover:text-white transition-all duration-300 relative group py-2"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = '/Shrouk-Mostafa-Ahmed.pdf'; // make sure this file lives in the /public folder
                  link.download = 'Shrouk-Mostafa-Ahmed.pdf';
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
          <div className="mb-10">
            <div className="w-52 h-52 lg:w-60 lg:h-60 mx-auto relative">
              <div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 opacity-60 animate-spin"
                style={{ animationDuration: '10s' }}
              ></div>
              <div className="absolute inset-2 rounded-full overflow-hidden bg-black ring-2 ring-black">
                <img
                  src="/WhatsApp Image 2025-08-24 at 2.10.42 PM.jpeg"
                  alt="Shrouk Mostafa"
                  className="w-full h-full object-cover object-[center_25%] scale-110"
                />
              </div>
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-8 leading-tight">
            <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600 bg-clip-text text-transparent">
              Shrouk Mostafa Ahmed
            </span>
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
              <span className="text-sm font-semibold">Communications & Electronics Engineer</span>
            </div>
          </div>

          <p className="text-2xl lg:text-3xl text-gray-300 mb-14 max-w-5xl mx-auto leading-relaxed">
            Crafting digital experiences that bridge <span className="text-purple-400 font-bold">engineering precision</span>{' '}
            with <span className="text-pink-400 font-bold">creative innovation</span>
          </p>

          <div className="flex flex-wrap justify-center gap-8 mb-20">
            <a
              href="#contact"
              className="group bg-gradient-to-r from-purple-600 to-pink-600 px-10 py-4 rounded-2xl font-semibold hover:scale-105 transition-all duration-300 shadow-2xl text-lg"
            >
              <span className="flex items-center space-x-3">
                <Mail className="w-6 h-6" />
                <span>Let's Talk</span>
              </span>
            </a>
            <a
              href="#projects"
              className="group bg-white/10 backdrop-blur-md px-10 py-4 rounded-2xl font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300 text-lg"
            >
              <span className="flex items-center space-x-3">
                <Code className="w-6 h-6" />
                <span>View Work</span>
              </span>
            </a>
          </div>

          <div className="grid grid-cols-3 gap-12">
            <div className="text-center">
              <div className="text-4xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                5+
              </div>
              <div className="text-sm text-gray-400">Projects Shipped</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                5
              </div>
              <div className="text-sm text-gray-400">Internships</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">
                1+
              </div>
              <div className="text-sm text-gray-400">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 relative z-20">
        <div className="max-w-7xl mx-auto">
          <div
            className={`transition-all duration-1000 ${
              isVisible.about ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <div className="text-center mb-20">
              <h2 className="text-6xl font-black mb-6">
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">About Me</span>
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
            </div>

            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div className="space-y-8">
                <p className="text-xl text-gray-300 leading-relaxed">
                  Recent graduate in Communications and Electronics Engineering from New Cairo Academy, with a strong
                  background in problem-solving, system design and circuit analysis.
                </p>
                <p className="text-xl text-gray-300 leading-relaxed">
                  Specialized in modern front-end development with React.js, Next.js, JavaScript, TypeScript, HTML5 and
                  CSS3 — with proven experience building responsive, user-friendly web applications and integrating
                  engineering logic into software development.
                </p>
                <p className="text-xl text-gray-300 leading-relaxed">
                  Combines a deep foundation in electronics, embedded systems and signal processing with up-to-date web
                  technologies to deliver creative and effective digital solutions.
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
                    <p className="text-gray-400">Arabic (Native), English (Good)</p>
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
                    <p className="text-gray-400">Communications & Electronics Engineering (2021 – 2026)</p>
                    <p className="text-gray-500 text-sm mt-1">Cairo, Egypt</p>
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
          <div
            className={`transition-all duration-1000 ${
              isVisible.experience ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <div className="text-center mb-20">
              <h2 className="text-6xl font-black mb-6">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Professional Experience
                </span>
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full"></div>
            </div>

            <div className="space-y-8 mb-16">
              {experience.map((exp, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/20 hover:scale-[1.02] transition-all duration-300"
                >
                  <div className="flex items-start space-x-6">
                    <div className="w-16 h-16 shrink-0 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center">
                      {exp.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 gap-2">
                        <div>
                          <h3 className="text-2xl font-bold text-white">{exp.title}</h3>
                          <p className="text-xl text-blue-400 font-semibold">{exp.company}</p>
                        </div>
                        <div className="text-right">
                          <span className="block text-gray-400">{exp.period}</span>
                          <span className="block text-gray-500 text-sm">{exp.location}</span>
                        </div>
                      </div>
                      <p className="text-gray-300 leading-relaxed">{exp.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Internships */}
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold flex items-center justify-center gap-3">
                <Briefcase className="w-8 h-8 text-cyan-400" />
                <span>Internships</span>
              </h3>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {internships.map((intern, index) => (
                <div
                  key={index}
                  className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:border-cyan-400/40 transition-all duration-300"
                >
                  <div className="flex justify-between items-start mb-2 gap-3">
                    <h4 className="text-lg font-bold text-white">{intern.company}</h4>
                    <span className="text-sm text-gray-400 whitespace-nowrap">{intern.period}</span>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">{intern.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6 relative z-20">
        <div className="max-w-7xl mx-auto">
          <div
            className={`transition-all duration-1000 ${
              isVisible.projects ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <div className="text-center mb-20">
              <h2 className="text-6xl font-black mb-6">
                <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                  Featured Projects
                </span>
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto rounded-full"></div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 mb-16">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl border border-white/20 p-8 hover:scale-[1.02] transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center text-2xl">
                        {project.icon}
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                        <span className="text-gray-500 text-sm">{project.period}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-300 mb-6">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, idx) => (
                      <span
                        key={idx}
                        className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 px-3 py-1 rounded-full text-sm border border-green-500/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-4">
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-3 rounded-xl font-semibold hover:scale-105 transition-all duration-300"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {project.dashboard && (
                      <a
                        href={project.dashboard}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 bg-white/10 px-6 py-3 rounded-xl font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300"
                      >
                        <Code className="w-4 h-4" />
                        <span>Dashboard</span>
                      </a>
                    )}
                    {project.website && (
                      <a
                        href={project.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 bg-white/10 px-6 py-3 rounded-xl font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Website</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Graduation Projects */}
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold">
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Graduation Projects
                </span>
              </h3>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {graduationProjects.map((proj, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/20"
                >
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                      {proj.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white">{proj.title}</h4>
                      <p className="text-purple-400 text-sm font-semibold">{proj.org}</p>
                    </div>
                  </div>
                  <p className="text-gray-300 leading-relaxed">{proj.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-6 bg-white/5 relative z-20">
        <div className="max-w-7xl mx-auto">
          <div
            className={`transition-all duration-1000 ${
              isVisible.skills ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <div className="text-center mb-20">
              <h2 className="text-6xl font-black mb-6">
                <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">Skills</span>
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-yellow-500 to-orange-500 mx-auto rounded-full"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/20">
                <h3 className="text-2xl font-bold text-purple-400 mb-6">Frontend</h3>
                <div className="flex flex-wrap gap-3">
                  {skills.frontend.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-purple-600/20 text-purple-300 px-3 py-2 rounded-full text-sm hover:scale-105 transition-transform"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/20">
                <h3 className="text-2xl font-bold text-blue-400 mb-6">Embedded Systems</h3>
                <div className="flex flex-wrap gap-3">
                  {skills.embedded.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-blue-600/20 text-blue-300 px-3 py-2 rounded-full text-sm hover:scale-105 transition-transform"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/20">
                <h3 className="text-2xl font-bold text-green-400 mb-6">Version Control</h3>
                <div className="flex flex-wrap gap-3">
                  {skills.versionControl.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-green-600/20 text-green-300 px-3 py-2 rounded-full text-sm hover:scale-105 transition-transform"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/20">
                <h3 className="text-2xl font-bold text-yellow-400 mb-6">Soft Skills</h3>
                <div className="flex flex-wrap gap-3">
                  {skills.soft.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-yellow-600/20 text-yellow-300 px-3 py-2 rounded-full text-sm hover:scale-105 transition-transform"
                    >
                      {skill}
                    </span>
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
          <div
            className={`transition-all duration-1000 ${
              isVisible.contact ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <h2 className="text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                Let's Connect
              </span>
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto rounded-full mb-8"></div>
            <p className="text-xl text-gray-300 mb-12">Ready to bring innovative ideas to life? Let's work together!</p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <a
                href="mailto:sm5792199@gmail.com"
                className="flex flex-col items-center p-6 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl border border-white/20 hover:scale-105 transition-all duration-300"
              >
                <Mail className="w-8 h-8 text-purple-400 mb-3" />
                <span className="text-gray-300 text-sm">Email</span>
              </a>

              <a
                href="tel:01127600761"
                className="flex flex-col items-center p-6 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl border border-white/20 hover:scale-105 transition-all duration-300"
              >
                <Phone className="w-8 h-8 text-green-400 mb-3" />
                <span className="text-gray-300 text-sm">Phone</span>
              </a>

              <a
                href="https://linkedin.com/in/shrouk-mostafa-6b19bb2b0"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center p-6 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl border border-white/20 hover:scale-105 transition-all duration-300"
              >
                <Linkedin className="w-8 h-8 text-blue-400 mb-3" />
                <span className="text-gray-300 text-sm">LinkedIn</span>
              </a>

              <a
                href="https://github.com/ShroukMostafaAhmed"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center p-6 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl border border-white/20 hover:scale-105 transition-all duration-300"
              >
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
          <p className="text-gray-400">© 2026 Shrouk Mostafa Ahmed.</p>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return <Portfolio />;
}