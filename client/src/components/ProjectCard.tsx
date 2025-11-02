import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  imageUrl?: string;
}

export default function ProjectCard({
  title,
  description,
  techStack,
  githubUrl,
  imageUrl,
}: ProjectCardProps) {
  return (
    <Card className="overflow-hidden group hover-elevate transition-all duration-300 hover:-translate-y-1">
      <div className="aspect-video bg-gradient-to-br from-chart-1/20 to-chart-2/20 flex items-center justify-center overflow-hidden">
        {imageUrl ? (
          <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
        ) : (
          <div className="text-6xl text-chart-1/40">{title.charAt(0)}</div>
        )}
      </div>
      <div className="p-6 space-y-4">
        <h3 className="text-xl font-semibold" data-testid={`text-project-${title.toLowerCase().replace(/\s+/g, "-")}`}>
          {title}
        </h3>
        <p className="text-muted-foreground text-sm">{description}</p>
        <div className="flex flex-wrap gap-2">
          {techStack.map((tech, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {tech}
            </Badge>
          ))}
        </div>
        <div className="flex gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => console.log(`Viewing ${title} on GitHub`)}
            data-testid={`button-github-${title.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <Github className="w-4 h-4 mr-2" />
            GitHub
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => console.log(`Opening ${title} demo`)}
            data-testid={`button-demo-${title.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <ExternalLink className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
