import ProjectCard from "../ProjectCard";

export default function ProjectCardExample() {
  return (
    <div className="max-w-sm">
      <ProjectCard
        title="AI Chatbot"
        description="An intelligent chatbot powered by machine learning algorithms for natural conversations."
        techStack={["React", "Python", "TensorFlow", "Node.js"]}
        githubUrl="https://github.com/example/ai-chatbot"
      />
    </div>
  );
}
