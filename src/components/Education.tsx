import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, BookOpen, Award } from 'lucide-react';

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const educationData = [
    {
      icon: <GraduationCap className="w-8 h-8" />,
      degree: 'Bachelor of Science in Artificial Intelligence and Machine Learning',
      institution: 'Sri Krishna Aditya College of Arts and Science',
      period: '2022 - 2025',
      description: '"B.Sc. in Artificial Intelligence & Machine Learning, focused on creating smart web and software solutions."',
      color: 'from-cyan-400 to-blue-500'
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      degree: 'Higher Secondary Education',
      institution: 'Sri K Krishnaswamy Naidu Higher Secondary School',
      period: '2021 - 2022',
      description: 'Specialized in Science with Mathematics and Computer Science.',
      color: 'from-pink-400 to-purple-500'
    },
    {
      icon: <Award className="w-8 h-8" />,
      degree: 'Secondary School Education',
      institution: 'Milton Matriculation School',
      period: '2019 - 2020',
      description: 'Completed with distinction in all subjects.',
      color: 'from-purple-400 to-indigo-500'
    }
  ];

  return (
    <section
      id="education"
      ref={ref}
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900 py-20 px-4"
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
              Education
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-pink-500 mx-auto rounded-full"></div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 via-pink-500 to-purple-500 transform md:-translate-x-1/2"></div>

          {/* Timeline items */}
          <div className="space-y-12">
            {educationData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-row`}
              >
                {/* Content Card */}
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'} pl-20 md:pl-0`}>
                  <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.3)]">
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-lg bg-gradient-to-r ${item.color} bg-opacity-20`}>
                        <div className="text-cyan-400">{item.icon}</div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-white mb-1">{item.degree}</h3>
                        <p className="text-cyan-400 font-semibold mb-2">{item.institution}</p>
                        <p className="text-pink-400 text-sm mb-3">{item.period}</p>
                        <p className="text-gray-300 text-sm">{item.description}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Center Icon with Glow */}
                <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 -translate-x-0">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : { scale: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                    className="relative"
                  >
                    {/* Pulsing glow */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${item.color} rounded-full blur-lg opacity-60 animate-pulse`}></div>

                    {/* Icon container */}
                    <div className={`relative w-8 h-8 rounded-full bg-gradient-to-r ${item.color} flex items-center justify-center border-4 border-black`}>
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                  </motion.div>
                </div>

                {/* Spacer for desktop */}
                <div className="hidden md:block w-5/12"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
