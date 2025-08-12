import { motion } from 'framer-motion';
import { 
  SiJavascript, SiReact, SiNodedotjs, SiExpress, SiMongodb, 
  SiRedux, SiHtml5, SiCss3, SiGit, SiFirebase, SiTypescript,
  SiNextdotjs, SiTailwindcss, SiGraphql
} from 'react-icons/si';

const Skills = () => {
  const skills = [
    { icon: <SiJavascript />, name: "JavaScript", level: 90, color: "#F0DB4F" },
    { icon: <SiTypescript />, name: "TypeScript", level: 80, color: "#007ACC" },
    { icon: <SiReact />, name: "React", level: 85, color: "#61DAFB" },
    { icon: <SiNextdotjs />, name: "Next.js", level: 75, color: "#000000" },
    { icon: <SiNodedotjs />, name: "Node.js", level: 80, color: "#68A063" },
    { icon: <SiExpress />, name: "Express", level: 75, color: "#000000" },
    { icon: <SiMongodb />, name: "MongoDB", level: 70, color: "#4DB33D" },
    { icon: <SiRedux />, name: "Redux", level: 80, color: "#764ABC" },
    { icon: <SiHtml5 />, name: "HTML5", level: 95, color: "#E34F26" },
    { icon: <SiCss3 />, name: "CSS3", level: 85, color: "#2965F1" },
    { icon: <SiTailwindcss />, name: "Tailwind", level: 90, color: "#38B2AC" },
    { icon: <SiGit />, name: "Git", level: 75, color: "#F05032" },
    { icon: <SiFirebase />, name: "Firebase", level: 65, color: "#FFCA28" },
    { icon: <SiGraphql />, name: "GraphQL", level: 60, color: "#E10098" }
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 gradient-text">My Skills</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-8"></div>
          <p className="max-w-3xl mx-auto text-gray-700">
            Here are the technologies I work with to build amazing web applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-xl shadow-md text-center card-hover"
              whileHover={{ y: -5 }}
            >
              <div 
                className="text-4xl mb-3 flex justify-center"
                style={{ color: skill.color }}
              >
                {skill.icon}
              </div>
              <h3 className="font-semibold mb-2">{skill.name}</h3>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <motion.div 
                  className="h-2.5 rounded-full"
                  style={{ backgroundColor: skill.color }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: 0.3 }}
                  viewport={{ once: true }}
                ></motion.div>
              </div>
              <span className="text-sm text-gray-600 mt-1">{skill.level}%</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;