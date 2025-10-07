import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Download, FileText, Briefcase, Award } from 'lucide-react';

const Resume = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const highlights = [
    {
      icon: <Briefcase className="w-6 h-6" />,
      title: 'Experience',
      
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: 'Projects',
      
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: 'Certifications',
      
    }
  ];

  const handleDownload = () => {
    // This will be replaced with actual resume download
    alert('Resume download will be available soon!');
  };

  return (
    <section
      id="resume"
      ref={ref}
      className="min-h-screen flex items-center justify-center bg-black py-20 px-4"
    >
      <div className="max-w-5xl mx-auto w-full">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">
              Resume
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-pink-500 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-4">
            Download my resume to learn more about my experience and qualifications
          </p>
        </motion.div>

        {/* Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-6 mb-12"
        >
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 text-center group hover:shadow-[0_0_30px_rgba(34,211,238,0.3)]"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-r from-cyan-500 to-pink-500 rounded-lg mb-4 text-white group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
              {/* <p className="text-gray-400 text-sm">{item.description}</p> */}
            </motion.div>
          ))}
        </motion.div>

        {/* Resume Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative mb-8"
        >
          {/* Glowing background */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-pink-500 rounded-2xl blur-2xl opacity-20 animate-pulse"></div>

          {/* Resume Preview Container */}
          <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl border-2 border-cyan-500/30 overflow-hidden">
            {/* Mock Resume Content */}
            <div className="p-8 md:p-12">
              {/* Header */}
              <div className="text-center mb-8 pb-6 border-b border-cyan-500/20">
                <h3 className="text-3xl font-bold text-white mb-2">Mohammed Azarudeen A</h3>
                <p className="text-cyan-400 text-lg mb-2">Full Stack Developer</p>
                <p className="text-gray-400 text-sm">mohazarudeen38@gmail.com | +91 8940508478</p>
              </div>

              {/* Sections Preview */}
              <div className="space-y-6">
                {/* Professional Summary */}
                <div>
                  <h4 className="text-xl font-bold text-cyan-400 mb-3 flex items-center gap-2">
                    <div className="w-8 h-0.5 bg-gradient-to-r from-cyan-400 to-pink-500"></div>
                    Professional Summary
                  </h4>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    Passionate Full Stack Developer with expertise in React, TypeScript, and Node.js.
                    Experienced in building responsive web applications with modern technologies and
                    best practices. Strong problem-solving skills and commitment to delivering
                    high-quality solutions.
                  </p>
                </div>

                {/* Skills Preview */}
                <div>
                  <h4 className="text-xl font-bold text-cyan-400 mb-3 flex items-center gap-2">
                    <div className="w-8 h-0.5 bg-gradient-to-r from-cyan-400 to-pink-500"></div>
                    Key Skills
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'TypeScript', 'Node.js', 'MongoDB', 'Tailwind CSS', 'Git'].map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-cyan-500/20 text-cyan-400 text-xs rounded-full border border-cyan-500/30"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Blur effect for more content */}
                <div className="relative h-32 overflow-hidden">
                  <div className="text-gray-400 text-sm space-y-2">
                    <p>• Additional sections include education, experience, and projects</p>
                    <p>• Detailed work history and achievements</p>
                    <p>• Certifications and awards</p>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Download Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <button
            onClick={handleDownload}
            className="group relative inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-cyan-500 to-pink-500 rounded-xl font-bold text-white text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(34,211,238,0.6)]"
          >
            <span className="relative z-10 flex items-center gap-3">
              <Download className="w-6 h-6" />
              Download Full Resume
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

            {/* Animated border */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-xl"
              style={{
                background: 'linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.3) 50%, transparent 60%)',
              }}
            ></motion.div>
          </button>

          <p className="text-gray-400 text-sm mt-4">
            Available in PDF format
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;
