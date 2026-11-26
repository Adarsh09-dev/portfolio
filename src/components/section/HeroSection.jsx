
import React from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

import {
  ArrowDown,
  Mail,
} from "lucide-react";

import { useTheme } from "../../context/ThemeContext.jsx";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import{ itemVariants , containerVariants
}from "../../uitils/helper.js"
import PROFILE_PIC from "../../assets/images/profile-img.png";

const HeroSection = () => {
  const { isDarkMode } = useTheme();

  // Track page scrolling
  const { scrollY } = useScroll();

  // Parallax animation
  const heroY = useTransform(scrollY, [0, 500], [0, -100]);

  // Smooth scroll function
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);

    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Container Animation


  // Item Animation


  // Text Animation
  const textVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  // Image Animation
  const imageVariants = {
    hidden: { x: 50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 1,
        ease: "easeOut",
        delay: 0.5,
      },
    },
  };

  // Social Links
  const socialLinks = [
    { icon: FiGithub, href: "#", label: "GitHub" },
    { icon: FiLinkedin, href: "#", label: "LinkedIn" },
    { icon: Mail, href: "#", label: "Email" },
  ];

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${isDarkMode
        ? "bg-gray-950 text-white"
        : "bg-gray-50 text-gray-900"
        }`}
    >
      {/* Hero Section */}
      <motion.section
        id="home"
        style={{ y: heroY }}
        className="min-h-screen flex items-center justify-center relative px-6 py-20 overflow-hidden"
      >

        {/* Background Decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">

          {/* Blue Background */}
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className={`absolute top-20 right-10 md:right-20 w-64 h-64 rounded-full blur-3xl opacity-10 ${isDarkMode
              ? "bg-blue-500"
              : "bg-blue-400"
              }`}
          />

          {/* Purple Background */}
          <motion.div
            animate={{
              scale: [1.1, 1, 1.1],
              rotate: [360, 180, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
            className={`absolute bottom-20 left-10 md:left-20 w-48 h-48 rounded-full blur-3xl opacity-10 ${isDarkMode
              ? "bg-purple-500"
              : "bg-purple-400"
              }`}
          />

        </div>

        {/* Main Container */}
        <div className="max-w-7xl mx-auto w-full relative z-10">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
          >

            {/* Left Column - Content */}
            <motion.div
              className="order-2 lg:order-1 text-center lg:text-left"
            >

              {/* Subtitle */}
              <motion.div
                variants={textVariants}
                className={`text-sm uppercase tracking-widest mb-5 ${isDarkMode
                  ? "text-gray-500"
                  : "text-gray-600"
                  }`}
              >
                Full Stack Developer
              </motion.div>

              {/* Heading */}
              <motion.h1
                variants={itemVariants}
                className="text-3xl sm:text-4xl md:text-5xl xl:text-7xl font-light mb-6 leading-tight"
              >
                <span className={isDarkMode ? "text-white" : "text-gray-900"}>
                  Building digital
                </span>

                <br />

                <span className="text-blue-500 font-medium">
                  experiences
                </span>

                <br />

                <span className={isDarkMode ? "text-white" : "text-gray-900"}>
                  that matter.
                </span>
              </motion.h1>

              {/* Description */}
              <motion.p
                variants={itemVariants}
                className={`text-base md:text-lg mb-8 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed ${isDarkMode
                  ? "text-gray-400"
                  : "text-gray-600"
                  }`}
              >
                I craft beautiful, functional web applications
                with modern technologies and thoughtful user
                experiences.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                variants={itemVariants}
                // className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8"
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8"
              >
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => scrollToSection("work")}
                  className="w-fit min-w-[150px] bg-blue-500 hover:bg-blue-600 text-white px-7 py-3 rounded-full text-sm uppercase tracking-wider font-medium transition-all duration-300 shadow-lg"
                >
                  View Work
                </motion.button>

                <motion.button
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => scrollToSection("contact")}
                  className={`w-fit min-w-[150px] border px-7 py-3 rounded-full text-sm uppercase tracking-wider font-medium transition-all duration-300 ${isDarkMode
                      ? "border-gray-700 hover:border-gray-500 text-gray-300"
                      : "border-gray-300 hover:border-gray-500 text-gray-700"
                    }`}
                >
                  Get in Touch
                </motion.button>

              </motion.div>

              {/* Social Links */}
              <motion.div
                variants={itemVariants}
                className="flex justify-center lg:justify-start gap-6 mb-8"
              >

                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    whileHover={{ y: -4, scale: 1.1 }}
                    className={`p-3 rounded-full transition-colors ${isDarkMode
                      ? "text-gray-400 hover:text-white hover:bg-gray-800"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-200"
                      }`}
                  >
                    <social.icon size={20} />
                  </motion.a>
                ))}

              </motion.div>

              {/* Tech Stack */}
              <motion.div
                variants={itemVariants}
                className={`flex flex-wrap items-center gap-3 justify-center lg:justify-start text-xs uppercase tracking-widest ${isDarkMode
                  ? "text-gray-500"
                  : "text-gray-500"
                  }`}
              >
                <span>React</span>
                <span>•</span>
                <span>Node.js</span>
                <span>•</span>
                <span>TypeScript</span>
                <span>•</span>
                <span>MongoDB</span>
              </motion.div>

            </motion.div>

            {/* Right Column - Profile Image */}
            <motion.div
              variants={imageVariants}
              className="order-1 lg:order-2 flex justify-center lg:justify-end"
            >

              <div className="relative">

                {/* Tech Stack - Desktop */}
                <motion.div
                  variants={itemVariants}
                  className={`hidden lg:flex items-center gap-6 text-xs uppercase tracking-widest absolute -top-16 left-10 ${isDarkMode
                    ? "text-gray-500"
                    : "text-gray-500"
                    }`}
                >
                  <span>React</span>
                  <span>•</span>
                  <span>Node.js</span>
                  <span>•</span>
                  <span>MongoDB</span>
                </motion.div>

                {/* Profile Image */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={`relative w-32 h-32 sm:w-40 sm:h-40 lg:w-80 lg:h-96 rounded-3xl overflow-hidden border-4 ${isDarkMode
                    ? "border-gray-800"
                    : "border-gray-300"
                    } shadow-2xl`}
                >
                  <img
                    src={PROFILE_PIC}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Blue Rotating Ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute -inset-4 rounded-3xl border border-blue-500/20 pointer-events-none"
                />

                {/* Purple Rotating Ring */}
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute -inset-3 rounded-3xl border border-purple-500/10 pointer-events-none"
                />

              </div>

            </motion.div>

          </motion.div>

        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          onClick={() => scrollToSection("work")}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer"
        >
          <ArrowDown
            size={22}
            className={
              isDarkMode
                ? "text-gray-600"
                : "text-gray-400"
            }
          />
        </motion.div>

      </motion.section>
    </div>
  );
};

export default HeroSection;
