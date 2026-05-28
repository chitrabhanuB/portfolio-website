import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';

const contactItems = [
  {
    label: 'Email',
    value: 'chitrabhanucb@gmail.com',
    href: 'mailto:chitrabhanucb@gmail.com',
    icon: Mail,
    description: 'Direct email for internship and placement inquiries.',
  },
  {
    label: 'Phone',
    value: '+91 9108405544',
    href: 'tel:+919108405544',
    icon: Phone,
    description: 'Available for recruiter calls and interview scheduling.',
  },
  {
    label: 'GitHub',
    value: 'github.com/chitrabhanuB',
    href: 'https://github.com/chitrabhanuB',
    icon: Github,
    description: 'Explore projects, contributions, and code samples.',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/chitrabhanu2204',
    href: 'https://linkedin.com/in/chitrabhanu2204',
    icon: Linkedin,
    description: 'Connect and view professional background.',
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.38em] text-cyan-300/80">Section 08</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Contact</h2>
          </div>
          <p className="max-w-xl text-slate-400 sm:text-right">Reach out directly by email, phone, GitHub, or LinkedIn for internships and placements.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {contactItems.map((item, index) => (
            <motion.a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="group rounded-[28px] border border-white/10 bg-slate-950/80 p-6 text-left shadow-glow backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-slate-900"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-cyan-500/10 text-cyan-300 transition group-hover:bg-cyan-500/15">
                  <item.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">{item.label}</p>
                  <p className="mt-2 text-lg font-semibold text-white">{item.value}</p>
                </div>
              </div>
              <p className="mt-5 text-sm leading-6 text-slate-400">{item.description}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
