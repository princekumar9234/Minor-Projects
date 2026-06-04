import { Separator } from "../lightswind/separator";
import { motion } from "framer-motion";

export const AboutSection = () => {
  return (
    <motion.div
      id="about"
      className="text-foreground max-w-7xl mx-auto w-full px-6 py-12 space-y-4"
      initial={{ opacity: 0, y: 50, filter: "blur(5px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 1.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <h2 className="text-3xl font-bold">About Me</h2>
      <p className="text-muted-foreground text-sm max-w-3xl">
        I am a Computer Science Engineering diploma student at Government Polytechnic Aurangabad 
        with a strong interest in software development and modern technologies. I am skilled in 
        Java, Python, C programming, and the MERN stack. I constantly strive to strengthen my 
        problem-solving abilities through Data Structures and Algorithms. I'm passionate about 
        building scalable systems and contributing to impactful, innovative solutions.
      </p>
      <Separator />
    </motion.div>
  );
};
