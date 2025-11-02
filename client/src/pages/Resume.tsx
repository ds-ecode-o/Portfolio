import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Code, Brain, Book } from "lucide-react";
import SkillBadge from "@/components/SkillBadge";

export default function Resume() {
  const skills = {
    "Programming Languages": ["Python", "JavaScript", "TypeScript", "C++", "Java"],
    "Web Development": ["React", "Node.js", "Express", "HTML/CSS", "Tailwind CSS"],
    "AI/ML": ["TensorFlow", "PyTorch", "Scikit-learn", "Pandas", "NumPy"],
    "Tools & Technologies": ["Git", "Docker", "MongoDB", "PostgreSQL", "AWS"],
  };

  const interests = [
    { icon: Code, name: "App Development", color: "text-chart-1" },
    { icon: Brain, name: "AI/ML", color: "text-chart-2" },
    { icon: Book, name: "Book Reading", color: "text-chart-4" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-6 md:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-6 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold text-gradient-primary">Resume</h1>
          <p className="text-xl text-muted-foreground">
            Download my resume to learn more about my experience and qualifications
          </p>
          <Button
            size="lg"
            className="bg-gradient-primary hover-glow-primary shadow-lg text-lg px-8 gap-2"
            onClick={() => console.log("Downloading resume...")}
            data-testid="button-download-resume-pdf"
          >
            <Download className="w-5 h-5" />
            Download Resume (PDF)
          </Button>
        </div>

        <Card className="p-8 space-y-8 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Skills & Technologies</h2>
            {Object.entries(skills).map(([category, skillList]) => (
              <div key={category} className="space-y-3">
                <h3 className="text-lg font-medium text-muted-foreground">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillList.map((skill) => (
                    <SkillBadge key={skill} skill={skill} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-8 space-y-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <h2 className="text-2xl font-semibold">Interests</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {interests.map((interest, index) => {
              const Icon = interest.icon;
              return (
                <div
                  key={index}
                  className="flex flex-col items-center gap-3 p-6 rounded-lg bg-gradient-to-br from-card to-muted/20 hover-elevate transition-all duration-300"
                  data-testid={`card-interest-${interest.name.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <Icon className={`w-10 h-10 ${interest.color}`} />
                  <span className="font-medium">{interest.name}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
