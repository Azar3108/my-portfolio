import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

interface Skill {
  name: string;
  level: number;
  color: string;
  category: string;
}

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [animateProgress, setAnimateProgress] = useState(false);

  useEffect(() => {
    if (isInView) {
      setTimeout(() => setAnimateProgress(true), 300);
    }
  }, [isInView]);

  const skills: Skill[] = [
    { name: 'React', level: 90, color: 'from-cyan-400 to-blue-500', category: 'Frontend' },
    
    { name: 'JavaScript', level: 95, color: 'from-yellow-400 to-orange-500', category: 'Frontend' },
    { name: 'HTML/CSS', level: 90, color: 'from-pink-400 to-red-500', category: 'Frontend' },
    { name: 'Bootstrap', level: 88, color: 'from-cyan-400 to-teal-500', category: 'Frontend' },
    { name: 'Node.js', level: 80, color: 'from-green-400 to-emerald-500', category: 'Backend' },
    { name: 'Java', level: 70, color: 'from-red-400 to-yellow-500', category: 'Backend' },
    { name: 'Sql', level: 75, color: 'from-gray-400 to-slate-500', category: 'Backend' },
    { name: 'MongoDB', level: 65, color: 'from-green-500 to-lime-500', category: 'Backend' },
    { name: 'Git', level: 85, color: 'from-orange-400 to-red-500', category: 'Tools' },
    { name: 'GitHub', level: 90, color: 'from-gray-400 to-black', category: 'Tools' },
    {name:'postman', level: 80, color: 'from-blue-400 to-sky-500', category: 'Tools' },
    { name: 'VS Code', level: 92, color: 'from-blue-400 to-indigo-500', category: 'Tools' },

    { name: 'REST APIs', level: 82, color: 'from-purple-400 to-pink-500', category: 'Backend' },
  ];

  const categories = ['All', 'Frontend', 'Backend', 'Tools'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills = activeCategory === 'All'
    ? skills
    : skills.filter(skill => skill.category === activeCategory);

  return (
    <section
      id="skills"
      ref={ref}
      className="min-h-screen flex items-center justify-center bg-black py-20 px-4"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">
              Skills & Expertise
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-pink-500 mx-auto rounded-full"></div>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-cyan-500 to-pink-500 text-white shadow-[0_0_20px_rgba(34,211,238,0.5)]'
                  : 'bg-gray-800/50 text-gray-300 border border-cyan-500/30 hover:border-cyan-500/60'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gradient-to-br from-gray-800/30 to-gray-900/30 backdrop-blur-sm p-6 rounded-xl border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300"
            >
              {/* Skill Name and Percentage */}
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-lg font-semibold text-white">{skill.name}</h3>
                <span className="text-cyan-400 font-bold">{skill.level}%</span>
              </div>

              {/* Progress Bar Background */}
              <div className="relative h-3 bg-gray-700/50 rounded-full overflow-hidden">
                {/* Animated Progress Bar */}
                <motion.div
                  initial={{ width: 0 }}
                  animate={animateProgress ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ duration: 1.5, delay: index * 0.1, ease: 'easeOut' }}
                  className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative`}
                >
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
                </motion.div>

                {/* Shimmer effect */}
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={animateProgress ? { x: '200%' } : { x: '-100%' }}
                  transition={{ duration: 2, delay: index * 0.1 + 0.5, ease: 'easeInOut' }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                ></motion.div>
              </div>

              {/* Circular Progress Alternative (Hidden on smaller screens) */}
              <div className="hidden">
                <div className="relative w-32 h-32 mx-auto">
                  <svg className="transform -rotate-90 w-32 h-32">
                    {/* Background circle */}
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      className="text-gray-700"
                    />
                    {/* Progress circle */}
                    <motion.circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="url(#gradient)"
                      strokeWidth="8"
                      fill="transparent"
                      strokeDasharray={2 * Math.PI * 56}
                      initial={{ strokeDashoffset: 2 * Math.PI * 56 }}
                      animate={
                        animateProgress
                          ? {
                              strokeDashoffset:
                                2 * Math.PI * 56 * (1 - skill.level / 100),
                            }
                          : { strokeDashoffset: 2 * Math.PI * 56 }
                      }
                      transition={{ duration: 1.5, delay: index * 0.1 }}
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#06b6d4" />
                        <stop offset="100%" stopColor="#ec4899" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
