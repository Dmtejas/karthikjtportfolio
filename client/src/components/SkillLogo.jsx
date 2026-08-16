import { motion } from "framer-motion";

const SkillLogo = ({src, desc}) => {
    return (
        <motion.div 
        initial={{
            rotate: 0,
            scale: 1
        }}
        whileHover={{
            rotate: 4,
            scale: 1.2
        }}
        className=" flex flex-col justify-center items-center gap-y-3">
            <img className="rounded-xl bg-gray-50 shadow-md border border-gray-100 size-40" src={src} alt="" />
            <h1>{desc}</h1>
        </motion.div>
    )
}

export default SkillLogo;