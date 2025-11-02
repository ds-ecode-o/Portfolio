import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Award } from "lucide-react";

export default function About() {
  const education = [
    {
      degree: "B.Tech (Computer Science & Engineering)",
      institution: "SKITM Indore (RGPV)",
      year: "Present",
    },
    {
      degree: "12th Grade",
      institution: "Board Education",
      year: "2021",
      percentage: "83.00%",
    },
    {
      degree: "10th Grade",
      institution: "Board Education",
      year: "2019",
      percentage: "89.3%",
    },
  ];

  const achievements = [
    "Qualified GATE 2024 (Computer Science)",
    "Qualified GATE 2025 (Data Analytics)",
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-6 md:px-8">
      <div className="max-w-6xl mx-auto space-y-16">
        <div className="text-center space-y-4 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold text-gradient-primary">About Me</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Passionate about building innovative applications and exploring the frontiers of AI/ML
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="p-8 space-y-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold">Who I Am</h2>
              <p className="text-muted-foreground leading-relaxed">
                I'm an aspiring app developer with a keen interest in Artificial Intelligence and Machine Learning. 
                My journey in technology is driven by curiosity and a passion for creating solutions that make a difference.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Beyond coding, I'm an avid book reader who believes in continuous learning and personal growth. 
                I enjoy exploring new technologies and applying them to solve real-world problems.
              </p>
            </div>
          </Card>

          <Card className="p-8 space-y-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Award className="w-6 h-6 text-primary-foreground" />
              </div>
              <h2 className="text-2xl font-semibold">Achievements</h2>
            </div>
            <div className="space-y-3">
              {achievements.map((achievement, index) => (
                <Badge
                  key={index}
                  className="w-full justify-start text-sm py-3 bg-gradient-accent"
                  data-testid={`badge-achievement-${index}`}
                >
                  {achievement}
                </Badge>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-primary-foreground" />
            </div>
            <h2 className="text-2xl font-semibold">Education</h2>
          </div>

          <div className="space-y-4">
            {education.map((edu, index) => (
              <Card
                key={index}
                className="p-6 hover-elevate transition-all duration-300"
                data-testid={`card-education-${index}`}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="font-semibold text-lg">{edu.degree}</h3>
                    <p className="text-muted-foreground">{edu.institution}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    {edu.percentage && (
                      <Badge variant="secondary" className="text-chart-1">
                        {edu.percentage}
                      </Badge>
                    )}
                    <span className="text-muted-foreground whitespace-nowrap">{edu.year}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
