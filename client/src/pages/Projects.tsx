import ProjectCard from "@/components/ProjectCard";

export default function Projects() {
  const projects = [
    {
      title: "AI Chat Assistant",
      description: "An intelligent chatbot powered by machine learning algorithms for natural conversations and task automation.",
      techStack: ["React", "Python", "TensorFlow", "Node.js"],
      githubUrl: "https://github.com/example/ai-chatbot",
    },
    {
      title: "Weather Prediction App",
      description: "Machine learning model for accurate weather forecasting using historical data and real-time API integration.",
      techStack: ["Python", "Scikit-learn", "Flask", "React"],
      githubUrl: "https://github.com/example/weather-app",
    },
    {
      title: "Task Management System",
      description: "Full-stack application for project and task management with real-time collaboration features.",
      techStack: ["React", "Node.js", "MongoDB", "Socket.io"],
      githubUrl: "https://github.com/example/task-manager",
    },
    {
      title: "Image Recognition Tool",
      description: "Deep learning application for image classification and object detection using CNN architecture.",
      techStack: ["Python", "PyTorch", "OpenCV", "FastAPI"],
      githubUrl: "https://github.com/example/image-recognition",
    },
    {
      title: "E-Commerce Platform",
      description: "Modern e-commerce solution with payment integration, inventory management, and analytics dashboard.",
      techStack: ["React", "TypeScript", "Stripe", "PostgreSQL"],
      githubUrl: "https://github.com/example/ecommerce",
    },
    {
      title: "Sentiment Analysis API",
      description: "RESTful API for analyzing sentiment in text data using natural language processing techniques.",
      techStack: ["Python", "NLTK", "Django", "Docker"],
      githubUrl: "https://github.com/example/sentiment-api",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-6 md:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold text-gradient-primary">My Projects</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A collection of projects showcasing my skills in app development and AI/ML
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
