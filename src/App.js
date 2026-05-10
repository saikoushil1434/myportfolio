import React from "react";

export default function Portfolio() {
  const projects = [
    {
      title: "Solar Power Prediction",
      desc: "AI-powered solar power prediction platform using React, Spring Boot, and ML algorithms.",
      tech: ["React", "Spring Boot", "Java", "Machine Learning"],
      image: "/solar.png",
    },
    {
      title: "Monitoring Students Activity",
      desc: "Monitoring students activity in classroom to check their consistency levels.",
      tech: ["Python", "JSON", "OpenCV"],
      image: "/student.png",
    },
    {
      title: "News Application",
      desc: "A news application delivers the latest headlines, articles, and updates on various topics, keeping users informed in real time.",
      tech: ["MERN Stack", "NewsAPI"],
      image: "/news.png",
    },
  ];

  const skills = [
    "Java",
    "Spring Boot",
    "React",
    "JavaScript",
    "Node.js",
    "MySQL",
    "MongoDB",
    "GitHub",
    "REST APIs",
    "Machine Learning",
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full backdrop-blur-xl bg-black/70 border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          
          <h1 className="text-3xl font-bold text-cyan-400">
            Sai Koushil
          </h1>

          <div className="hidden md:flex gap-8 text-lg text-gray-300">
            <a href="#about" className="hover:text-cyan-400 transition">
              About
            </a>

            <a href="#skills" className="hover:text-cyan-400 transition">
              Skills
            </a>

            <a href="#projects" className="hover:text-cyan-400 transition">
              Projects
            </a>

            <a href="#contact" className="hover:text-cyan-400 transition">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col justify-center items-center text-center min-h-screen px-6">
        
        <p className="text-cyan-400 uppercase tracking-[0.3em] mb-4 text-sm">
          Java Full Stack Developer
        </p>

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
          Building Modern <br />
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Web Experiences
          </span>
        </h1>

        <p className="mt-8 text-gray-400 text-lg leading-relaxed max-w-2xl">
          Passionate Java Full Stack Developer focused on building scalable,
          intelligent, and visually stunning applications using modern
          technologies.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          
          <a
            href="#projects"
            className="px-8 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition font-semibold text-black shadow-lg shadow-cyan-500/40"
          >
            View Projects
          </a>

          <a
  href="Nam_SaiKoushil_Resume.pdf"
  target="_blank"
  rel="noreferrer"
  download
  className="px-8 py-3 rounded-xl border border-white/20 hover:border-cyan-400 hover:text-cyan-400 transition"
>
  Resume
</a>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="max-w-6xl mx-auto px-6 py-24"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Side */}
          <div>
            <h2 className="text-5xl font-bold mb-8 text-cyan-400">
              About Me
            </h2>

            <p className="text-gray-400 leading-relaxed text-2xl">
              I specialize in creating full-stack web applications using React,
              Spring Boot, and cloud deployment technologies. I enjoy solving
              real-world problems through scalable backend systems and modern UI
              experiences.
            </p>

            <p className="text-gray-400 leading-relaxed text-2xl mt-8">
              My focus is on building production-ready applications with clean
              architecture, smooth performance, and advanced user experiences.
            </p>
          </div>

          {/* Right Side Card */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-2xl">

            <div className="flex items-center gap-8">

              {/* Profile Image */}
              <div className="flex-shrink-0">
                <img
                  src="IMG-20231218-WA0009(1).jpg"
                  alt="Profile"
                  className="w-40 h-40 rounded-full object-cover border-4 border-cyan-400 shadow-lg"
                />
              </div>

              {/* Details */}
              <div className="space-y-5">

                <div>
                  <h3 className="text-gray-500 text-sm">Full Name</h3>
                  <p className="text-2xl font-semibold">
                    NAM SAI KOUSHIL
                  </p>
                </div>

                <div>
                  <h3 className="text-gray-500 text-sm">Role</h3>
                  <p className="text-2xl font-semibold">
                    Java Full Stack Developer
                  </p>
                </div>

                <div>
                  <h3 className="text-gray-500 text-sm">Email</h3>
                  <p className="text-xl font-semibold">
                    saikoushilnam@gmail.com
                  </p>
                </div>

                <div>
                  <h3 className="text-gray-500 text-sm">Location</h3>
                  <p className="text-xl font-semibold">
                    India, Telangana, Hyderabad
                  </p>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section
        id="skills"
        className="max-w-6xl mx-auto px-6 py-24"
      >
        <h2 className="text-5xl font-bold text-center text-cyan-400 mb-14">
          Tech Stack
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:border-cyan-400 hover:-translate-y-2 transition duration-300 backdrop-blur-xl"
            >
              <p className="font-semibold text-lg">{skill}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="max-w-7xl mx-auto px-6 py-24"
      >
        <h2 className="text-5xl font-bold text-center text-cyan-400 mb-16">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {projects.map((project, index) => (

            <div
              key={index}
              className="group bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-cyan-400 transition-all duration-300 backdrop-blur-xl hover:-translate-y-3"
            >

              {/* Project Image */}
              <img
  src={project.image}
  alt={project.title}
  className="w-full h-56 object-cover rounded-2xl mb-6 border border-white/10 hover:scale-105 transition duration-300 shadow-xl"
/>

              {/* Project Title */}
              <h3 className="text-2xl font-bold mb-4">
                {project.title}
              </h3>

              {/* Project Description */}
              <p className="text-gray-400 leading-relaxed mb-6">
                {project.desc}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-3">

                {project.tech.map((item, i) => (

                  <span
                    key={i}
                    className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-sm"
                  >
                    {item}
                  </span>

                ))}

              </div>
            </div>

          ))}

        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="max-w-5xl mx-auto px-6 py-24"
      >
        <div className="bg-white/5 border border-white/10 rounded-3xl p-10 backdrop-blur-xl text-center">

          <h2 className="text-5xl font-bold text-cyan-400 mb-6">
            Let's Work Together
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            I'm actively looking for software development opportunities,
            internships, and exciting projects.
          </p>

          <div className="flex flex-wrap justify-center gap-5 mt-10">

            <a
              href="mailto:saikoushilnam@gmail.com"
              className="px-8 py-3 rounded-xl border border-white/20 hover:border-cyan-400 hover:text-cyan-400 transition"
            >
              Email Me
            </a>

            <a
              href="https://www.linkedin.com/in/nam-sai-koushil-448405272/"
              target="_blank"
              rel="noreferrer"
              className="px-8 py-3 rounded-xl border border-white/20 hover:border-cyan-400 hover:text-cyan-400 transition"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/saikoushil1434"
              target="_blank"
              rel="noreferrer"
              className="px-8 py-3 rounded-xl border border-white/20 hover:border-cyan-400 hover:text-cyan-400 transition"
            >
              GitHub
            </a>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-gray-500">
        © 2026 Sai Koushil • Built with React & Tailwind CSS
      </footer>
    </div>
  );
}