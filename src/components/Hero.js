import { motion } from 'framer-motion';
import { HiArrowDown } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Hero = () => {
  return (
    <section 
      id="home" 
      className="relative flex items-center justify-center min-h-screen overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, rgba(108, 92, 231, 0.1) 0%, rgba(0, 206, 201, 0.1) 100%)'
      }}
    >
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-opacity-10"
            style={{
              background: `rgba(${Math.random() * 100 + 100}, ${Math.random() * 100 + 100}, ${Math.random() * 100 + 150}, 0.2)`,
              width: `${Math.random() * 100 + 50}px`,
              height: `${Math.random() * 100 + 50}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, Math.random() * 100 - 50],
              x: [0, Math.random() * 100 - 50],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            Hi, I'm <span className="gradient-text">Amit Patil</span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-gray-600 mb-8">
            MERN Stack <span className="gradient-text">Developer</span>
          </h2>
          <p className="max-w-2xl mx-auto text-gray-700 text-lg mb-10">
            I build modern web applications with React, Node.js, Express, and MongoDB.
            Passionate about creating efficient, scalable solutions with great user experiences.
          </p>
          
          <div className="flex justify-center gap-4 flex-wrap">
            <motion.a 
              href="#contact" 
              className="btn gradient-bg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get In Touch
            </motion.a>
            <motion.a 
              href="/resume.pdf" 
              download="Amit_Patil_Resume.pdf"
              className="btn bg-white text-primary border-2 border-primary hover:bg-gray-50"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Download Resume
            </motion.a>
          </div>

          {/* Social links */}
          <div className="flex justify-center gap-6 mt-12">
            <motion.a 
              href="https://github.com" 
              target="_blank"
              whileHover={{ y: -5 }}
              className="text-2xl text-gray-600 hover:text-primary transition-colors"
            >
              <FaGithub />
            </motion.a>
            <motion.a 
              href="https://linkedin.com" 
              target="_blank"
              whileHover={{ y: -5 }}
              className="text-2xl text-gray-600 hover:text-primary transition-colors"
            >
              <FaLinkedin />
            </motion.a>
            <motion.a 
              href="https://twitter.com" 
              target="_blank"
              whileHover={{ y: -5 }}
              className="text-2xl text-gray-600 hover:text-primary transition-colors"
            >
              <FaTwitter />
            </motion.a>
          </div>
        </motion.div>
        
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 20, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <a href="#about" className="block p-3 rounded-full bg-white bg-opacity-20 backdrop-blur-sm">
            <HiArrowDown className="text-3xl text-primary" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;