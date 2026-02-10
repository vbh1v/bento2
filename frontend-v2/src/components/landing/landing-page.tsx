'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const fadeScale = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
};

interface LandingPageProps {
  forks: number;
  stars: number;
}

export function LandingPage({ forks, stars }: LandingPageProps) {
  return (
    <div className="overflow-x-hidden">
      <main className="max-w-[1280px] mx-auto">
        <HeroSection />
        <FeaturesSection />
        <TestimonialsSection />
        <CTASection />
        <Footer />
        <ForkStar forks={forks} stars={stars} />
      </main>
    </div>
  );
}

/* ── Hero ─────────────────────────────────────────── */

function HeroSection() {
  return (
    <section className="relative w-full bg-gradient-to-b from-[#F9FAFB] to-white py-20 md:py-32 overflow-hidden">
      <div className="container mx-auto flex flex-col items-center gap-8 px-4 md:px-8 justify-center">
        <span className="flex flex-col items-center gap-2">
          <OrigamiIcon className="h-12 w-12 text-gray-900" />
          <span className="text-2xl font-semibold text-gray-900">Bento</span>
        </span>

        <div className="space-y-6 text-center">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 1, delay: 0.5 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 z-10"
          >
            Elevate Your <span className="text-blue-600">Online Presence</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 1, delay: 0.8 }}
            className="max-w-[600px] mx-auto text-lg sm:text-xl text-gray-700 md:text-2xl"
          >
            Bento is a powerful link-in-bio platform that helps you showcase
            your best self online. Increase engagement by up to 60%.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 1, delay: 1.1 }}
            className="flex flex-col gap-4 xs:flex-row justify-center"
          >
            <Link
              href="/signup"
              className="relative inline-block p-px font-semibold leading-6 text-white no-underline bg-blue-600 shadow-2xl cursor-pointer rounded-xl shadow-blue-900"
            >
              <div className="relative z-10 flex items-center px-6 py-3 space-x-2 rounded-xl bg-blue-600 justify-center">
                <span>Create your Bento</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-6 h-6"
                >
                  <path
                    fillRule="evenodd"
                    d="M8.22 5.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 10 8.22 6.28a.75.75 0 0 1 0-1.06Z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </Link>
          </motion.div>
        </div>
      </div>
      <FloatingIcons />
    </section>
  );
}

/* ── Features ─────────────────────────────────────── */

const FEATURES = [
  {
    icon: UsersIcon,
    title: 'Customizable Profiles',
    description:
      'Personalize your Bento profile with your own branding, colors, and layout to make it truly your own.',
  },
  {
    icon: VideoIcon,
    title: 'Multimedia Support',
    description:
      'Showcase your work, talents, and personality with a variety of multimedia options, including images, videos, and more.',
  },
  {
    icon: BadgeIcon,
    title: 'Professional Branding',
    description:
      "Elevate your online presence with Bento's professional branding tools, helping you make a lasting impression.",
  },
];

function FeaturesSection() {
  return (
    <section className="w-full bg-white py-20 md:py-32" id="features">
      <div className="container mx-auto px-4 md:px-8">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900 text-center mb-16">
          Unlock Your Full Potential
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="feature-card flex flex-col items-center text-center p-8 bg-gray-50 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105"
            >
              <feature.icon className="h-16 w-16 text-blue-600 mb-6" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-700 text-lg">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Testimonials ─────────────────────────────────── */

const TESTIMONIALS = [
  {
    quote:
      "Bento has completely transformed how I showcase my work online. It's professional, sleek, and incredibly easy to use.",
    author: 'Amanda Smith',
    role: 'Photographer',
    avatar: 'https://randomuser.me/api/portraits/women/65.jpg',
  },
  {
    quote:
      "I've seen a 50% increase in engagement since using Bento. It's the perfect tool for anyone serious about their online presence.",
    author: 'John Doe',
    role: 'Content Creator',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
];

function TestimonialsSection() {
  return (
    <section className="w-full bg-gray-100 py-20 md:py-32" id="testimonials">
      <div className="container mx-auto px-4 md:px-8">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900 text-center mb-16">
          What Our Users Are Saying
        </h2>
        <div className="grid gap-12 md:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.author}
              variants={fadeScale}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="testimonial-card bg-white rounded-2xl p-8 space-y-6 shadow-lg"
            >
              <p className="text-xl text-gray-700 italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center space-x-4">
                <Image
                  src={t.avatar}
                  alt={t.author}
                  width={60}
                  height={60}
                  className="rounded-full"
                />
                <div>
                  <p className="text-lg font-semibold text-gray-900">
                    {t.author}
                  </p>
                  <p className="text-gray-600">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── CTA ──────────────────────────────────────────── */

function CTASection() {
  return (
    <section className="w-full bg-gradient-to-b from-blue-600 to-blue-800 py-20 md:py-32" id="cta">
      <div className="container mx-auto flex flex-col items-center justify-center gap-8 px-4 md:px-8">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white text-center"
        >
          Ready to Elevate Your Online Presence?
        </motion.h2>
        <motion.div
          variants={fadeScale}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Link
            href="/signup"
            className="relative inline-block p-px font-semibold leading-6 text-blue-600 no-underline bg-white shadow-2xl cursor-pointer rounded-xl shadow-blue-500"
          >
            <div className="relative z-10 flex items-center px-6 py-3 space-x-2 rounded-xl bg-white justify-center">
              <span>Create your Bento</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-6 h-6"
              >
                <path
                  fillRule="evenodd"
                  d="M8.22 5.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 10 8.22 6.28a.75.75 0 0 1 0-1.06Z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ── Footer ───────────────────────────────────────── */

function Footer() {
  return (
    <footer className="w-full bg-gray-50 text-blue-950 py-12">
      <div className="container mx-auto flex flex-col items-center justify-center gap-6 px-4 md:px-8">
        <div className="flex items-center gap-4">
          <OrigamiIcon className="h-8 w-8 text-blue-950" />
          <span className="text-xl font-semibold text-blue-950">Bento</span>
        </div>
        <p className="text-lg text-center max-w-[600px]">
          Bento is a powerful platform to showcase your best self online.
          Connect with your audience and elevate your online presence today.
        </p>
        <div className="flex flex-wrap justify-center gap-6 mt-6">
          <Link href="#" className="hover:underline">Privacy Policy</Link>
          <Link href="#" className="hover:underline">Terms of Service</Link>
          <Link href="#" className="hover:underline">Cookie Policy</Link>
        </div>
        <p className="mt-6">
          &copy; {new Date().getFullYear()} Bento. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

/* ── ForkStar ─────────────────────────────────────── */

function ForkStar({ forks, stars }: { forks: number; stars: number }) {
  return (
    <div className="w-full bg-gray-800 p-4 flex flex-col items-center space-y-4">
      <div className="flex items-center space-x-4">
        <a
          href="https://github.com/Balaganesh003/bento-clone"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center bg-gray-700 text-white py-1 px-3 rounded-lg shadow-sm hover:bg-gray-600 transition-colors"
        >
          <svg className="w-5 h-5 mr-1" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 5C7 3.89543 7.89543 3 9 3C10.1046 3 11 3.89543 11 5C11 5.74028 10.5978 6.38663 10 6.73244V14.0396H11.7915C12.8961 14.0396 13.7915 13.1441 13.7915 12.0396V10.7324C13.1937 10.3866 12.7915 9.74028 12.7915 9C12.7915 7.89543 13.6869 7 14.7915 7C15.8961 7 16.7915 7.89543 16.7915 9C16.7915 9.74028 16.3893 10.3866 15.7915 10.7324V12.0396C15.7915 14.2487 14.0006 16.0396 11.7915 16.0396H10V17.2676C10.5978 17.6134 11 18.2597 11 19C11 20.1046 10.1046 21 9 21C7.89543 21 7 20.1046 7 19C7 18.2597 7.40221 17.6134 8 17.2676V6.73244C7.40221 6.38663 7 5.74028 7 5Z" />
          </svg>
          <span className="text-sm">{forks}</span>
        </a>
        <a
          href="https://github.com/Balaganesh003/bento-clone"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center bg-gray-700 text-white py-1 px-3 rounded-lg shadow-sm hover:bg-gray-600 transition-colors"
        >
          <svg className="w-5 h-5 mr-1" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
          </svg>
          <span className="text-sm">{stars}</span>
        </a>
      </div>
      <p className="text-gray-400 text-xs mt-2">
        Made with <span className="text-red-500">&hearts;</span> by Balaganesh
      </p>
    </div>
  );
}

/* ── Floating Icons ───────────────────────────────── */

const FLOATING_ICONS = [
  { src: '/landing/coffee.svg', alt: 'Coffee', className: 'top-5 left-[8%]' },
  { src: '/landing/dribble.svg', alt: 'Dribbble', className: 'top-[10%] left-[2%]' },
  { src: '/landing/github.svg', alt: 'GitHub', className: 'top-[20%] left-[15%]' },
  { src: '/landing/linkedin.svg', alt: 'LinkedIn', className: 'bottom-[10%] left-[5%]' },
  { src: '/landing/twitter.svg', alt: 'Twitter', className: 'bottom-[20%] left-[20%]' },
  { src: '/landing/youtube.svg', alt: 'YouTube', className: 'bottom-[20%] right-[20%]' },
  { src: '/landing/instagram.svg', alt: 'Instagram', className: 'bottom-[10%] right-[5%]' },
  { src: '/landing/coffee.svg', alt: 'Coffee', className: 'top-[20%] right-[15%]' },
  { src: '/landing/github.svg', alt: 'GitHub', className: 'top-[10%] right-[2%]' },
  { src: '/landing/dribble.svg', alt: 'Dribbble', className: 'top-5 right-[8%]' },
];

function FloatingIcons() {
  return (
    <div className="hidden md:block absolute inset-0 overflow-hidden pointer-events-none">
      {FLOATING_ICONS.map((icon, i) => (
        <Image
          key={i}
          className={`absolute w-8 h-8 md:w-12 md:h-12 animate-float ${icon.className}`}
          src={icon.src}
          alt={icon.alt}
          width={48}
          height={48}
        />
      ))}
    </div>
  );
}

/* ── SVG Icons ────────────────────────────────────── */

function OrigamiIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 12V4a1 1 0 0 1 1-1h6.297a1 1 0 0 1 .651 1.759l-4.696 4.025" />
      <path d="m12 21-7.414-7.414A2 2 0 0 1 4 12.172V6.415a1.002 1.002 0 0 1 1.707-.707L20 20.009" />
      <path d="m12.214 3.381 8.414 14.966a1 1 0 0 1-.167 1.199l-1.168 1.163a1 1 0 0 1-.706.291H6.351a1 1 0 0 1-.625-.219L3.25 18.8a1 1 0 0 1 .631-1.781l4.165.027" />
    </svg>
  );
}

function UsersIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function VideoIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
      <rect x="2" y="6" width="14" height="12" rx="2" />
    </svg>
  );
}

function BadgeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
    </svg>
  );
}
