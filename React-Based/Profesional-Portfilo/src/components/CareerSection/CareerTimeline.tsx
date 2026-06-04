import { ScrollTimeline } from "../lightswind/scroll-timeline";
import { Award, Layers, Globe } from "lucide-react";

export const CareerTimeline = () => {
  const careerEvents = [
    {
      year: "2025 – Present",
      title: "Self-Paced Internship Trainee",
      subtitle: "Spoken Tutorial, IIT Bombay (Remote)",
      description:
        "Actively participating in a self-paced internship focused on C and C++ programming. Mastering core programming concepts and practical problem-solving. Successfully passed certification tests with scores of 70% and above.",
      icon: <Award className="h-4 w-4 mr-2 text-primary" />,
    },
    {
      year: "2024 – Present",
      title: "Computer Science Engineering Student",
      subtitle: "Government Polytechnic Aurangabad",
      description:
        "Building a strong foundation in computer science, focusing on Java, data structures, and the MERN stack. Developing various front-end and full-stack projects to apply theoretical knowledge to real-world scenarios.",
      icon: <Layers className="h-4 w-4 mr-2 text-primary" />,
    },
    {
      year: "2024",
      title: "Full Stack Development Journey",
      subtitle: "Self-Learning & Project Building",
      description:
        "Started exploring web development, mastering HTML, CSS, and JavaScript. Progressed to modern frameworks like React and Node.js, building interactive projects like a Solar System visualizer and a Learning Platform.",
      icon: <Globe className="h-4 w-4 mr-2 text-primary" />,
    },
  ];

  return (
    <div id="career">
      <ScrollTimeline
        events={careerEvents}
        title="Career Journey"
        subtitle="An evolving path of leadership, innovation, and impact"
        animationOrder="staggered"
        cardAlignment="alternating"
        cardVariant="elevated"
        parallaxIntensity={0.15}
        revealAnimation="fade"
        progressIndicator={true}
        lineColor="bg-primary/20"
        activeColor="bg-primary"
        progressLineWidth={3}
        progressLineCap="round"
      />
    </div>
  );
};
