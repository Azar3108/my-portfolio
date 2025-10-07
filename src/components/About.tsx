import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Sparkles, Rocket } from 'lucide-react';
import aboutPhoto from '../assets/about-photo.jpg';




const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const highlights = [
    {
      icon: <Code2 className="w-6 h-6" />,
      title: 'Clean Code',
      description: 'Writing maintainable and scalable solutions'
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'Modern Tech',
      description: 'Using cutting-edge technologies'
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      title: 'Fast Delivery',
      description: 'Efficient and timely project completion'
    }
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="min-h-screen flex items-center justify-center bg-black py-20 px-4"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-pink-500 mx-auto rounded-full"></div>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content - Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-300 leading-relaxed">
              Hi! I'm <span className="text-cyan-400 font-semibold">Mohammed Azarudeen A</span>,
              a passionate Full Stack Developer with a keen interest in creating beautiful,
              functional, and user-friendly web applications.
            </p>

            <p className="text-lg text-gray-300 leading-relaxed">
              I specialize in modern web technologies including React, TypeScript, and Node.js.
              My goal is to build digital experiences that not only look great but also solve
              real-world problems efficiently.
            </p>

            <p className="text-lg text-gray-300 leading-relaxed">
              When I'm not coding, I enjoy exploring new technologies, contributing to open-source
              projects, and continuously learning to stay updated with the ever-evolving tech landscape.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="bg-gradient-to-br from-cyan-500/10 to-pink-500/10 p-4 rounded-lg border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300"
                >
                  <div className="text-cyan-400 mb-2">{item.icon}</div>
                  <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Photo - Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full max-w-md mx-auto">
              {/* Neon glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-pink-500 to-purple-500 rounded-2xl blur-2xl opacity-30 animate-pulse"></div>

              {/* Photo container */}
              <div className="relative rounded-2xl overflow-hidden border-2 border-transparent bg-gradient-to-r from-cyan-400 via-pink-500 to-purple-500 p-1">
                <div className="bg-gray-900 rounded-xl overflow-hidden">
                  {/* Placeholder for photo - replace with actual image */}
                  <div className="bg-gray-900 rounded-xl overflow-hidden">
  <img
    src={aboutPhoto}
    alt="About Me"
    className="w-full h-full object-cover"
  />
</div>

                </div>
              </div>

              {/* Floating decorative elements */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 w-20 h-20 bg-cyan-500/20 rounded-full blur-xl"
              ></motion.div>
              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-4 -left-4 w-32 h-32 bg-pink-500/20 rounded-full blur-xl"
              ></motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
