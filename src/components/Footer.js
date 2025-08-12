import { FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-secondary text-white py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center">
          <a href="#home" className="text-2xl font-bold text-white mb-4">
            Amit<span className="text-primary">Patil</span>
          </a>
          
          <div className="flex space-x-6 mb-6">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white hover:text-primary transition-colors"
            >
              <FiGithub className="text-xl" />
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white hover:text-primary transition-colors"
            >
              <FiLinkedin className="text-xl" />
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white hover:text-primary transition-colors"
            >
              <FiTwitter className="text-xl" />
            </a>
          </div>
          
          <p className="text-gray-400 text-center">
            © {currentYear} Amit Patil. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Built with React and ❤️
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;