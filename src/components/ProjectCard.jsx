import { motion } from "framer-motion"
import { ExternalLink } from "lucide-react"

import { FiGithub } from "react-icons/fi"
const ProjectCard = ({ project, index, isDarkMode }) => {
  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };
  return <motion.div
    variants={cardVariants}
    whileHover={{
      y: -8,
      transition: { duration: 0.3, ease: "easeOut" },
    }}
    className=""
  >
    <div className={`rounded-2xl overflow-hidden border trasiton-all duration-500 ${isDarkMode
      ? "bg-gray-900/50 border-gray-800 hover:border-gray-700 hover:shadow-blue-500/10"
      : "bg-white/80 border-gray-200 hover:border-gray-300 hover:shadow-blue-500/10"
      } backdrop-blur-sm`}
    >

    </div>

  </motion.div>

};
export default ProjectCard;
