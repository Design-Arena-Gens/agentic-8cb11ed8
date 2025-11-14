'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Terminal, Code2, Sparkles, Github, Linkedin, Twitter, Mail, ExternalLink, ChevronDown, Cpu, Layers, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Home() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="relative min-h-screen bg-primary noise">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <HeroSection opacity={opacity} scale={scale} />

      {/* About Section */}
      <AboutSection />

      {/* Experience Section */}
      <ExperienceSection />

      {/* Projects Section */}
      <ProjectsSection />

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}

function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-primary/95 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center space-x-2"
          >
            <Terminal className="w-6 h-6 sm:w-7 sm:h-7 text-glitch" />
            <span className="font-mono text-lg sm:text-xl font-bold">LK</span>
          </motion.div>

          <div className="hidden md:flex space-x-8">
            {['About', 'Experience', 'Projects', 'Contact'].map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-sm font-medium hover:text-glitch transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-glitch group-hover:w-full transition-all duration-300" />
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex space-x-3 sm:space-x-4"
          >
            {[
              { Icon: Github, href: 'https://github.com/logankilpatrick' },
              { Icon: Linkedin, href: 'https://linkedin.com/in/logankilpatrick' },
              { Icon: Twitter, href: 'https://twitter.com/logankilpatrick' },
            ].map(({ Icon, href }, i) => (
              <motion.a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 hover:text-glitch transition-colors"
              >
                <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.nav>
  );
}

function HeroSection({ opacity, scale }: { opacity: any; scale: any }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-glitch/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
      </div>

      <motion.div
        style={{ opacity, scale }}
        className="relative z-10 text-center max-w-5xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-4 sm:mb-6"
        >
          <span className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-secondary/50 backdrop-blur-sm border border-glitch/20 text-xs sm:text-sm font-mono">
            <Terminal className="w-3 h-3 sm:w-4 sm:h-4 text-glitch animate-pulse" />
            <span className="text-glitch">System.initialize()</span>
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-4 sm:mb-6 leading-tight"
        >
          <span className="block mb-2 sm:mb-4">Hi, I'm</span>
          <span className="glitch-text gradient-text" data-text="Logan Kilpatrick">
            Logan Kilpatrick
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-300 mb-6 sm:mb-8 font-light px-4"
        >
          AI Developer Advocate | Technical Leader
          <br className="hidden sm:block" />
          <span className="gradient-text font-medium">Building the Future of AI</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto px-8 py-4 bg-glitch text-primary font-bold rounded-lg hover:bg-glitch/90 transition-all shadow-lg shadow-glitch/30 flex items-center justify-center space-x-2"
          >
            <Mail className="w-5 h-5" />
            <span>Get In Touch</span>
          </motion.a>

          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto px-8 py-4 bg-secondary border-2 border-accent/50 text-white font-bold rounded-lg hover:border-accent transition-all flex items-center justify-center space-x-2"
          >
            <Code2 className="w-5 h-5" />
            <span>View Work</span>
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="w-8 h-8 text-glitch animate-bounce" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function AboutSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const skills = [
    { icon: Cpu, name: 'AI/ML', color: 'text-glitch' },
    { icon: Code2, name: 'Developer Relations', color: 'text-accent' },
    { icon: Layers, name: 'Technical Leadership', color: 'text-purple-400' },
    { icon: Zap, name: 'Community Building', color: 'text-yellow-400' },
  ];

  return (
    <section id="about" className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-12 text-center">
            <span className="gradient-text">About Me</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-4 sm:space-y-6"
            >
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                I'm a passionate AI Developer Advocate and technical leader with a deep commitment to
                democratizing access to artificial intelligence. My work bridges the gap between
                cutting-edge AI research and practical, real-world applications.
              </p>

              <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                With extensive experience in developer relations, community building, and technical
                education, I help developers understand and leverage AI technologies to build
                transformative products.
              </p>

              <div className="flex flex-wrap gap-3">
                {['Python', 'Julia', 'TypeScript', 'React', 'AI/ML', 'DevRel'].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 sm:px-4 py-1.5 sm:py-2 bg-secondary/50 border border-accent/30 rounded-lg text-xs sm:text-sm font-mono hover:border-accent transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 gap-4 sm:gap-6"
            >
              {skills.map(({ icon: Icon, name, color }, i) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                  className="card-glow p-4 sm:p-6 bg-secondary/30 backdrop-blur-sm rounded-xl border border-white/10 hover:border-accent/50 transition-all group"
                >
                  <Icon className={`w-8 h-8 sm:w-10 sm:h-10 mb-3 sm:mb-4 ${color} group-hover:scale-110 transition-transform`} />
                  <h3 className="text-sm sm:text-base font-semibold">{name}</h3>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const experiences = [
    {
      company: 'OpenAI',
      role: 'Developer Advocate',
      period: '2023 - Present',
      description: 'Leading developer relations initiatives, creating educational content, and building community around AI technologies.',
      highlights: ['Community Growth', 'Technical Content', 'Developer Education'],
    },
    {
      company: 'Julia Computing',
      role: 'Developer Advocate',
      period: '2020 - 2023',
      description: 'Championed Julia language adoption, organized global community events, and produced technical tutorials.',
      highlights: ['Language Advocacy', 'Global Events', 'Technical Writing'],
    },
    {
      company: 'Open Source',
      role: 'Contributor & Maintainer',
      period: '2018 - Present',
      description: 'Active contributor to various AI/ML open source projects, focusing on developer tooling and documentation.',
      highlights: ['Code Contributions', 'Documentation', 'Community Leadership'],
    },
  ];

  return (
    <section id="experience" className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-secondary/20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-12 sm:mb-16 text-center">
            <span className="gradient-text">Experience</span>
          </h2>

          <div className="space-y-6 sm:space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="card-glow p-6 sm:p-8 bg-secondary/40 backdrop-blur-sm rounded-xl border border-white/10 hover:border-accent/50 transition-all scan-line"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4 gap-2">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-glitch">{exp.company}</h3>
                    <p className="text-base sm:text-lg text-gray-300 mt-1">{exp.role}</p>
                  </div>
                  <span className="px-3 sm:px-4 py-1.5 sm:py-2 bg-accent/20 border border-accent/30 rounded-lg text-xs sm:text-sm font-mono whitespace-nowrap self-start">
                    {exp.period}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-gray-400 mb-4 leading-relaxed">{exp.description}</p>

                <div className="flex flex-wrap gap-2">
                  {exp.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="px-3 py-1 bg-primary/50 rounded-md text-xs sm:text-sm text-glitch font-mono"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const projects = [
    {
      title: 'AI Developer Community',
      description: 'Built and scaled global developer communities around AI technologies, reaching 100k+ developers.',
      tech: ['Community', 'Events', 'Content'],
      link: '#',
    },
    {
      title: 'Technical Documentation',
      description: 'Created comprehensive guides and tutorials for AI/ML frameworks, helping thousands of developers.',
      tech: ['Writing', 'Education', 'AI/ML'],
      link: '#',
    },
    {
      title: 'Open Source Contributions',
      description: 'Active contributor to major open source AI/ML projects, focusing on developer experience.',
      tech: ['Python', 'Julia', 'OSS'],
      link: '#',
    },
    {
      title: 'Developer Advocacy',
      description: 'Led developer relations initiatives, creating content and organizing events worldwide.',
      tech: ['DevRel', 'Speaking', 'Workshops'],
      link: '#',
    },
  ];

  return (
    <section id="projects" className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-12 sm:mb-16 text-center">
            <span className="gradient-text">Featured Work</span>
          </h2>

          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="card-glow p-6 sm:p-8 bg-secondary/30 backdrop-blur-sm rounded-xl border border-white/10 hover:border-accent/50 transition-all group"
              >
                <div className="flex items-start justify-between mb-4">
                  <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-glitch group-hover:scale-110 transition-transform" />
                  <ExternalLink className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 group-hover:text-accent transition-colors" />
                </div>

                <h3 className="text-xl sm:text-2xl font-bold mb-3 group-hover:text-glitch transition-colors">
                  {project.title}
                </h3>

                <p className="text-sm sm:text-base text-gray-400 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-primary/50 rounded-md text-xs sm:text-sm text-accent font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="contact" className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-secondary/20">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8">
            <span className="gradient-text">Let's Connect</span>
          </h2>

          <p className="text-lg sm:text-xl text-gray-300 mb-8 sm:mb-12 max-w-2xl mx-auto px-4">
            I'm always interested in connecting with fellow developers, discussing AI technologies,
            or exploring collaboration opportunities.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.a
              href="mailto:logan@example.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-4 bg-glitch text-primary font-bold rounded-lg hover:bg-glitch/90 transition-all shadow-lg shadow-glitch/30 flex items-center justify-center space-x-2"
            >
              <Mail className="w-5 h-5" />
              <span>Send Email</span>
            </motion.a>

            <motion.a
              href="https://linkedin.com/in/logankilpatrick"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-4 bg-secondary border-2 border-accent/50 text-white font-bold rounded-lg hover:border-accent transition-all flex items-center justify-center space-x-2"
            >
              <Linkedin className="w-5 h-5" />
              <span>LinkedIn</span>
            </motion.a>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-12 sm:mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8"
          >
            {[
              { label: 'Years Experience', value: '5+' },
              { label: 'Community Members', value: '100K+' },
              { label: 'Talks Given', value: '50+' },
              { label: 'Articles Written', value: '200+' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.7 + i * 0.1 }}
                className="p-4 sm:p-6 bg-secondary/30 rounded-xl border border-white/10"
              >
                <div className="text-2xl sm:text-3xl font-bold text-glitch mb-2">{stat.value}</div>
                <div className="text-xs sm:text-sm text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative py-8 sm:py-12 px-4 sm:px-6 lg:px-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center space-x-2">
            <Terminal className="w-5 h-5 sm:w-6 sm:h-6 text-glitch" />
            <span className="font-mono text-sm sm:text-base">Logan Kilpatrick © 2024</span>
          </div>

          <div className="flex space-x-4 sm:space-x-6">
            {[
              { Icon: Github, href: 'https://github.com/logankilpatrick' },
              { Icon: Linkedin, href: 'https://linkedin.com/in/logankilpatrick' },
              { Icon: Twitter, href: 'https://twitter.com/logankilpatrick' },
              { Icon: Mail, href: 'mailto:logan@example.com' },
            ].map(({ Icon, href }, i) => (
              <motion.a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 hover:text-glitch transition-colors"
              >
                <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="mt-6 sm:mt-8 text-center text-xs sm:text-sm text-gray-400 font-mono">
          <p>Built with Next.js, React, Framer Motion & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
