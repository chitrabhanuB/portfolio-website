import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  AtSign,
  BookOpen,
  Briefcase,
  Code2,
  Cpu,
  Download,
  Github,
  Linkedin,
  Mail,
  Menu,
  Phone,
  Rocket,
  Sparkles,
  Star,
  Terminal,
  Trophy,
  Users,
} from 'lucide-react';
import Navbar from './components/Navbar';
import SectionHeader from './components/SectionHeader';
import ContactSection from './components/ContactSection';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

const skillSections = [
  {
    title: 'Programming',
    items: ['Java', 'Python', 'SQL'],
    icon: Code2,
  },
  {
    title: 'Web Development',
    items: ['React.js', 'Node.js', 'Express.js', 'REST APIs', 'HTML'],
    icon: Terminal,
  },
  {
    title: 'Databases',
    items: ['MySQL', 'MongoDB Atlas'],
    icon: Cpu,
  },
  {
    title: 'Machine Learning & Data',
    items: ['Pandas', 'Scikit-learn', 'Matplotlib', 'Data Analysis'],
    icon: Sparkles,
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'Jira', 'Google Apps Script', 'Vercel', 'Render', 'Netlify', 'Canva'],
    icon: Users,
  },
  {
    title: 'Core Subjects',
    items: ['DSA', 'OOPs', 'DBMS', 'Operating Systems', 'Computer Networks', 'Cloud Computing'],
    icon: BookOpen,
  },
];

const experienceData = [
  {
    title: 'CRM & Automation Development Intern',
    company: 'DOSTBIN Solutions Pvt. Ltd.',
    duration: 'Mar 2026 – May 2026',
    points: [
      'Developed CRM workflows for order and payment management using Google Apps Script and Google Sheets.',
      'Automated operational dashboards and reporting systems.',
      'Improved workflow efficiency through automation pipelines.',
    ],
  },
  {
    title: 'Intern Engineer',
    company: 'Jnanix NGPT Pvt Ltd (TestNeo.ai)',
    duration: 'Jan 2026 – Feb 2026',
    points: [
      'Performed functional testing and bug reporting for AI-based web applications using Jira.',
      'Validated workflows and application data.',
      'Collaborated with development teams to track issues.',
    ],
  },
];

const projects = [
  {
    title: 'Smart Personal Finance Manager',
    description:
      'Built a full-stack finance management platform using React.js, Node.js, Express.js, and MongoDB for recurring payment and expense tracking. Implemented JWT authentication, Razorpay integration, and automated email reminders.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Razorpay'],
    github: 'https://github.com/chitrabhanuB/calm-bill-frontend',
    demo: '#',
  },
  {
    title: 'SmartGPU Allocator',
    description:
      'Building a crash-aware GPU scheduling framework for AI-native cloud infrastructures using Multi-Agent Reinforcement Learning and PPO-based adaptive workload orchestration.',
    tech: ['Python', 'Reinforcement Learning', 'PPO', 'AI Infrastructure'],
    github: 'https://github.com/chitrabhanuB/gpu-rl-scheduler',
    demo: '#',
  },
  {
    title: 'KaryaKit — Cloud Task Management Platform',
    description:
      'Developed a cloud-based task management platform with scalable REST APIs and modular backend architecture.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/chitrabhanuB/daily-scheduler-frontend',
    demo: 'https://www.youtube.com/watch?v=JMJ5UqlWFMU&feature=youtu.be',
  },
  {
    title: 'Rainfall Prediction using Machine Learning',
    description:
      'Built Random Forest and Gradient Boosting models using NASA weather data to predict rainfall patterns.',
    tech: ['Python', 'Machine Learning', 'Pandas', 'Scikit-learn'],
    github: 'https://github.com/chitrabhanuB/Rainfall-Prediction-System',
    demo: '#',
  },
];

const achievements = [
  'Winner — National-level Case-A-thon 2025 at BNMIT',
  'Finalist — Code Red Hackathon',
  'Finalist — EY Tech Hackathon',
  'Finalist — TechFusion Hackathon',
  '4th place — Malware Challenge at CySecK Cybersecurity Bootcamp',
  'Marketing Head and Lead Choreographer — Tandava Dance Club',
  'Core Organizing Team Member for college hackathons and events',
  'NPTEL Discipline Star Recognition',
];

const certifications = [
  'Programming in Java — IIT Kharagpur (Elite + Gold)',
  'Human Computer Interaction — IIIT Delhi (Elite + Gold)',
  'Cloud Computing — IIT Kharagpur (Elite + Silver)',
  'Software Project Management — IIT Kharagpur (Elite + Silver)',
  'Database Management Systems — IIT Kharagpur (Elite)',
  'Patent Law for Engineers and Scientists — IIT Madras',
];

const education = [
  {
    institution: 'BMS Institute of Technology and Management',
    program: 'BE in Computer Science and Business Systems',
    details: 'CGPA: 9.3',
  },
  {
    institution: 'Government PU College, Jakkur',
    program: 'PCMB',
    details: '92%',
  },
  {
    institution: 'Orchids International School',
    program: 'ICSE',
    details: '95%',
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const resumeLink = '#';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar navLinks={navLinks} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main className="relative overflow-hidden">
        <section id="home" className="relative bg-hero-gradient bg-cover bg-center pb-24 pt-24 sm:pt-32">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(96,165,250,0.18),_transparent_28%),radial-gradient(circle_at_60%_10%,_rgba(167,139,250,0.14),_transparent_18%)] opacity-80" />
          <div className="relative mx-auto flex max-w-7xl flex-col gap-10 px-6 lg:px-10">
            <div className="rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-glow backdrop-blur-xl sm:p-10">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center"
              >
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-3 rounded-full border border-slate-500/40 bg-slate-900/70 px-4 py-2 text-sm text-sky-200">
                    <Rocket className="h-4 w-4 text-cyan-300" />
                    <span>Software engineering portfolio crafted for placements & internships.</span>
                  </div>

                  <div className="space-y-4">
                    <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/75">Hello, I’m</p>
                    <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                      CHITRABHANU B
                    </h1>
                    <div className="space-y-3 text-slate-300 sm:text-lg sm:leading-8">
                      <p className="font-medium text-cyan-100">Computer Science and Business Systems Undergraduate</p>
                      <p>Full Stack Developer | Backend Engineering | Cloud & AI Enthusiast</p>
                    </div>
                  </div>

                  <p className="max-w-2xl text-slate-300 sm:text-lg">
                    Passionate about building scalable applications, AI-driven systems, workflow automation, and cloud-native technologies.
                  </p>

                  <div className="flex flex-wrap gap-3">
                    <a href={resumeLink} className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
                      <Download className="h-4 w-4" /> View Resume
                    </a>
                    <a href="https://github.com/chitrabhanuB" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-300/40 hover:bg-white/10">
                      <Github className="h-4 w-4" /> GitHub
                    </a>
                    <a href="https://linkedin.com/in/chitrabhanu2204" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-300/40 hover:bg-white/10">
                      <Linkedin className="h-4 w-4" /> LinkedIn
                    </a>
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1, duration: 0.8, ease: 'easeOut' }}
                  className="relative overflow-hidden rounded-[32px] border border-white/10 bg-slate-900/70 p-6 shadow-glow backdrop-blur-xl"
                >
                  <div className="absolute -right-16 -top-12 h-44 w-44 rounded-full bg-cyan-500/10 blur-3xl" />
                  <div className="absolute -left-16 bottom-8 h-36 w-36 rounded-full bg-fuchsia-500/10 blur-3xl" />
                  <div className="relative space-y-6">
                    <div className="rounded-3xl border border-slate-700/80 bg-slate-950/80 p-6">
                      <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Contact Details</p>
                      <div className="mt-6 space-y-4 text-slate-200">
                        <div className="flex items-center gap-3 text-sm md:text-base">
                          <Phone className="h-5 w-5 text-cyan-300" />
                          <span>+91 9108405544</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm md:text-base">
                          <AtSign className="h-5 w-5 text-violet-300" />
                          <a href="mailto:chitrabhanucb@gmail.com" className="text-slate-100 hover:text-cyan-300">chitrabhanucb@gmail.com</a>
                        </div>
                        <div className="flex items-center gap-3 text-sm md:text-base">
                          <Github className="h-5 w-5 text-slate-100" />
                          <a href="https://github.com/chitrabhanuB" target="_blank" rel="noreferrer" className="text-slate-100 hover:text-cyan-300">github.com/chitrabhanuB</a>
                        </div>
                        <div className="flex items-center gap-3 text-sm md:text-base">
                          <Linkedin className="h-5 w-5 text-blue-400" />
                          <a href="https://linkedin.com/in/chitrabhanu2204" target="_blank" rel="noreferrer" className="text-slate-100 hover:text-cyan-300">linkedin.com/in/chitrabhanu2204</a>
                        </div>
                      </div>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-3">
                      {[
                        {
                          icon: Github,
                          label: 'GitHub',
                          href: 'https://github.com/chitrabhanuB',
                        },
                        {
                          icon: Linkedin,
                          label: 'LinkedIn',
                          href: 'https://linkedin.com/in/chitrabhanu2204',
                        },
                        {
                          icon: Mail,
                          label: 'Email',
                          href: 'mailto:chitrabhanucb@gmail.com',
                        },
                      ].map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-4 text-center transition hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-slate-900"
                        >
                          <item.icon className="mx-auto h-6 w-6 text-cyan-300" />
                          <p className="mt-3 text-sm font-medium text-slate-100">{item.label}</p>
                        </a>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <SectionHeader index="01" title="About" subtitle="Professional snapshot" />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="rounded-[32px] border border-white/10 bg-slate-900/70 p-8 shadow-glow backdrop-blur-xl sm:p-10"
          >
            <p className="text-slate-300 leading-8 sm:text-lg">
              Computer Science and Business Systems undergraduate with experience in full-stack development, workflow automation, testing, and machine learning. Skilled in React.js, Node.js, Express.js, MongoDB, REST APIs, and cloud technologies. Strong foundation in DSA, DBMS, Operating Systems, Computer Networks, and Cloud Computing. Interested in backend engineering, AI systems, distributed systems, and scalable cloud-native applications.
            </p>
          </motion.div>
        </section>

        <section id="skills" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <SectionHeader index="02" title="Skills" subtitle="Technical strengths" />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {skillSections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="group rounded-[28px] border border-white/10 bg-slate-950/80 p-6 shadow-xl shadow-slate-900/30 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-300/20"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-900 text-cyan-300">
                  <section.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-4 text-xl font-semibold text-white">{section.title}</h3>
                <ul className="space-y-3 text-slate-300">
                  {section.items.map((skill) => (
                    <li key={skill} className="flex items-center gap-3 text-sm leading-6 sm:text-base">
                      <span className="inline-flex h-2.5 w-2.5 rounded-full bg-cyan-300" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="experience" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <SectionHeader index="03" title="Experience" subtitle="Professional journey" />
          <div className="space-y-8">
            {experienceData.map((experience, index) => (
              <motion.div
                key={experience.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative overflow-hidden rounded-[32px] border border-white/10 bg-slate-900/80 p-8 shadow-glow backdrop-blur-xl"
              >
                <div className="absolute right-8 top-8 h-20 w-20 rounded-full bg-cyan-500/10 blur-3xl" />
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">{experience.company}</p>
                    <h3 className="mt-3 text-2xl font-semibold text-white">{experience.title}</h3>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">{experience.duration}</span>
                </div>
                <ul className="mt-6 space-y-3 text-slate-300">
                  {experience.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-cyan-300" />
                      <p>{point}</p>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <SectionHeader index="04" title="Projects" subtitle="Selected work" />
          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="group rounded-[32px] border border-white/10 bg-slate-950/80 p-7 shadow-glow backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-300/20"
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-3xl bg-cyan-500/10 text-cyan-300">
                    <Briefcase className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/80">Project</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">{project.title}</h3>
                  </div>
                </div>
                <p className="text-slate-300 leading-8">{project.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-300">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
                    <Github className="h-4 w-4" /> GitHub
                  </a>
                  <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-cyan-300/40 hover:bg-white/10">
                    <ArrowRight className="h-4 w-4" /> Demo
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="achievements" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <SectionHeader index="05" title="Achievements" subtitle="Recognitions & leadership" />
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="rounded-[28px] border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-slate-900/20 backdrop-blur-xl transition hover:-translate-y-1"
              >
                <div className="flex items-center gap-3 text-cyan-300">
                  <Trophy className="h-5 w-5" />
                  <p className="font-semibold text-white">Achievement</p>
                </div>
                <p className="mt-4 text-slate-300 leading-7">{achievement}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="certifications" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <SectionHeader index="06" title="Certifications" subtitle="Validated expertise" />
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.05 }}
                className="rounded-[28px] border border-white/10 bg-slate-950/80 p-6 shadow-glow backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-300/20"
              >
                <div className="flex items-center gap-3 text-slate-100">
                  <Star className="h-5 w-5 text-cyan-300" />
                  <p className="font-semibold">Certification</p>
                </div>
                <p className="mt-5 text-slate-300 leading-7">{cert}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="education" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <SectionHeader index="07" title="Education" subtitle="Academic timeline" />
          <div className="space-y-6">
            {education.map((item, index) => (
              <motion.div
                key={item.institution}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="rounded-[32px] border border-white/10 bg-slate-900/80 p-7 shadow-xl shadow-slate-900/20 backdrop-blur-xl"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-2xl font-semibold text-white">{item.institution}</h3>
                    <p className="mt-2 text-slate-300">{item.program}</p>
                  </div>
                  <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">{item.details}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <ContactSection />
      </main>

      <footer className="border-t border-white/10 bg-slate-950/70 py-6 text-center text-sm text-slate-500 backdrop-blur-xl">
        Built with React + Tailwind CSS
      </footer>
    </div>
  );
}

export default App;
