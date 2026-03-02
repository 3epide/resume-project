
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaGitAlt,
} from "react-icons/fa";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";

function Skills() {
  const skills = [
    { name: "HTML", icon: <FaHtml5 />, level: 5 },
    { name: "CSS", icon: <FaCss3Alt />, level: 4 },
    { name: "JavaScript", icon: <FaJs />, level: 4 },
    { name: "React", icon: <FaReact />, level: 3 },
    { name: "Bootstrap", icon: <FaBootstrap />, level: 4 },
    { name: "Git", icon: <FaGitAlt />, level: 3 },
  ];

  return (
    <div className="container page mt-5">
      <h2 className="text-center mb-4">Skills</h2>

      <div className="row justify-content-center">
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            className="col-md-4 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="skill-card d-flex align-items-center gap-3">
              <span className="skill-icon">{skill.icon}</span>

              <div>
                <div className="fw-bold">{skill.name}</div>

                <div className="skill-stars">
                  {[...Array(5)].map((_, index) =>
                    index < skill.level ? (
                      <AiFillStar key={index} />
                    ) : (
                      <AiOutlineStar key={index} />
                    )
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Skills;





// function Skills(){
//     console.log("hiiii");
//     return (
//         <div className="container mt-5">
//             <div className="page">
//                 <h2>مهارت های من</h2>
//                 <div>
//                     <ul className="list-group">
//                         <li className="list-group-item">HTML5</li>
//                         <li className="list-group-item">CSS3</li>
//                         <li className="list-group-item">JavaScript (ES6)</li>
//                         <li className="list-group-item">React.js</li>
//                         <li className="list-group-item">Bootstrap</li>
//                         <li className="list-group-item">Git & GitHub</li>
//                         <li className="list-group-item">UI,UX</li>
//                         <li className="list-group-item">figma</li>
//                         <li className="list-group-item">Wordpress</li>
//                     </ul>
//                 </div>
//             </div>
//         </div>
//     );
// }
// export default Skills;