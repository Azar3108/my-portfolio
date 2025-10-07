import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Github, ExternalLink, Code2, Sparkles } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  longDescription: string;
  techStack: string[];
  image: string;
  githubUrl: string;
  liveUrl: string;
  color: string;
}

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [flippedCard, setFlippedCard] = useState<number | null>(null);

  const projects: Project[] = [
    {
      title: 'Butterfly Garden',
      description: 'An interactive digital garden showcasing beautiful butterfly species',
      longDescription: 'A fully responsive web application that displays various butterfly species with detailed information, images, and interactive features. Built with modern web technologies for optimal performance.',
      techStack: ['HTML', 'CSS'],
      image: 'butterfly',
      githubUrl: 'https://github.com/Azar3108/BUTTERFLY-GARDEN01.git',
      liveUrl: 'https://butterfly-garden.demo',
      color: 'from-pink-500 to-purple-500'
    },
    {
      title: 'Portfolio Website',
      description: 'Personal portfolio showcasing projects and skills',
      longDescription: 'A modern, animated portfolio website built with React and Framer Motion. Features smooth animations, responsive design, and a futuristic neon aesthetic.',
      techStack: ['React', 'TypeScript', 'Framer Motion', 'Tailwind CSS'],
      image: 'portfolio',
      githubUrl: 'https://github.com/yourusername/portfolio',
      liveUrl: 'https://portfolio.demo',
      color: 'from-cyan-500 to-blue-500'
    },
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with payment integration',
      longDescription: 'A comprehensive e-commerce platform with user authentication, product management, shopping cart, and secure payment processing.',
      techStack: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      image: 'ecommerce',
      githubUrl: 'https://github.com/yourusername/ecommerce',
      liveUrl: 'https://ecommerce.demo',
      color: 'from-green-500 to-teal-500'
    }
  ];

  const handleCardClick = (index: number) => {
    setFlippedCard(flippedCard === index ? null : index);
  };

  return (
    <section
      id="projects"
      ref={ref}
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900 py-20 px-4"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-pink-500 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills and passion for web development
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative h-96 cursor-pointer perspective-1000"
              onClick={() => handleCardClick(index)}
            >
              <motion.div
                animate={{ rotateY: flippedCard === index ? 180 : 0 }}
                transition={{ duration: 0.6 }}
                className="relative w-full h-full preserve-3d"
              >
                {/* Front of Card */}
                <div
                  className={`absolute w-full h-full backface-hidden ${
                    flippedCard === index ? 'pointer-events-none' : ''
                  }`}
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    className="h-full bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-xl border border-cyan-500/20 hover:border-cyan-500/50 overflow-hidden group hover:shadow-[0_0_40px_rgba(34,211,238,0.4)] transition-all duration-300"
                  >
                    {/* Project Image/Icon */}
                    <div className={`relative h-48 bg-gradient-to-br ${project.color} flex items-center justify-center overflow-hidden`}>
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300"></div>
                      <div className="relative z-10 text-white">
                        {project.image === 'butterfly' && <Sparkles className="w-20 h-20" />}
                        {project.image === 'portfolio' && <Code2 className="w-20 h-20" />}
                        {project.image === 'ecommerce' && <ExternalLink className="w-20 h-20" />}
                      </div>
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                        <span className="text-white font-semibold">Click to view details</span>
                      </div>
                    </div>

                    {/* Project Info */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                        {project.description}
                      </p>

                      {/* Tech Stack Tags */}
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.slice(0, 3).map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-3 py-1 bg-cyan-500/20 text-cyan-400 text-xs rounded-full border border-cyan-500/30"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.techStack.length > 3 && (
                          <span className="px-3 py-1 bg-pink-500/20 text-pink-400 text-xs rounded-full border border-pink-500/30">
                            +{project.techStack.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Back of Card */}
                <div
                  className={`absolute w-full h-full backface-hidden rotate-y-180 ${
                    flippedCard !== index ? 'pointer-events-none' : ''
                  }`}
                >
                  <div className="h-full bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-sm rounded-xl border border-cyan-500/50 p-6 flex flex-col justify-between shadow-[0_0_40px_rgba(34,211,238,0.4)]">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-4 bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">
                        {project.title}
                      </h3>
                      <p className="text-gray-300 text-sm mb-4">
                        {project.longDescription}
                      </p>

                      {/* All Tech Stack */}
                      <div className="mb-4">
                        <h4 className="text-cyan-400 font-semibold mb-2 text-sm">Tech Stack:</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.techStack.map((tech, techIndex) => (
                            <span
                              key={techIndex}
                              className="px-2 py-1 bg-cyan-500/20 text-cyan-400 text-xs rounded border border-cyan-500/30"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-all duration-300 hover:shadow-[0_0_20px_rgba(107,114,128,0.5)]"
                      >
                        <Github size={18} />
                        Code
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-pink-500 text-white rounded-lg transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.6)]"
                      >
                        <ExternalLink size={18} />
                        Demo
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
