import { motion } from 'framer-motion';
import { FaCode, FaServer, FaDatabase, FaMobile, FaChartLine } from 'react-icons/fa';

const About = () => {
  const services = [
    {
      icon: <FaCode className="text-3xl text-primary" />,
      title: "Frontend Development",
      description: "React, Redux, Tailwind CSS, Responsive Design",
      color: "from-purple-500 to-indigo-500"
    },
    {
      icon: <FaServer className="text-3xl text-primary" />,
      title: "Backend Development",
      description: "Node.js, Express, REST APIs, Authentication",
      color: "from-blue-500 to-teal-500"
    },
    {
      icon: <FaDatabase className="text-3xl text-primary" />,
      title: "Database Management",
      description: "MongoDB, Mongoose, Database Design",
      color: "from-green-500 to-cyan-500"
    },
    {
      icon: <FaMobile className="text-3xl text-primary" />,
      title: "Mobile Responsive",
      description: "Responsive layouts for all devices",
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: <FaChartLine className="text-3xl text-primary" />,
      title: "Performance Optimization",
      description: "Fast loading, efficient code",
      color: "from-red-500 to-pink-500"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-indigo-50 to-cyan-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 gradient-text">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-8"></div>
          <p className="max-w-3xl mx-auto text-gray-700">
            I'm a passionate MERN stack developer with 2+ years of experience creating 
            robust web applications. My expertise includes building full-stack JavaScript 
            solutions with modern frameworks and libraries.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`bg-white p-8 rounded-xl shadow-lg card-hover border-t-4 bg-gradient-to-b ${service.color}`}
            >
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-white rounded-full shadow-md">
                  {service.icon}
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">{service.title}</h3>
              <p className="text-gray-100">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;