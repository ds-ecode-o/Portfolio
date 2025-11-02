import { Download } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import profileImage from "@assets/generated_images/Professional_developer_portrait_da60c299.png";

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen flex items-center justify-center px-6 md:px-8">
      <div className="max-w-4xl w-full text-center space-y-8 animate-fade-in-up">
        <div className="relative inline-block">
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden mx-auto border-4 border-transparent bg-gradient-to-r from-chart-1 to-chart-2 p-1 hover-glow-primary transition-all duration-300">
            <img
              src={profileImage}
              alt="Divyansh Sharma"
              className="w-full h-full rounded-full object-cover"
              data-testid="img-profile"
            />
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gradient-primary animate-gradient-shift bg-[length:200%_auto]">
            Divyansh Sharma
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground">
            Aspiring App Developer | AI/ML Enthusiast
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Button
            variant="outline"
            className="gap-2 hover-glow-primary"
            onClick={() => console.log("LinkedIn clicked")}
            data-testid="button-linkedin"
          >
            <FaLinkedin className="w-5 h-5" />
            LinkedIn
          </Button>
          <Button
            variant="outline"
            className="gap-2 hover-glow-primary"
            onClick={() => console.log("GitHub clicked")}
            data-testid="button-github"
          >
            <FaGithub className="w-5 h-5" />
            GitHub
          </Button>
          <Button
            variant="outline"
            className="gap-2 hover-glow-secondary"
            onClick={() => console.log("LeetCode clicked")}
            data-testid="button-leetcode"
          >
            <SiLeetcode className="w-5 h-5" />
            LeetCode
          </Button>
        </div>

        <div className="pt-6">
          <Button
            size="lg"
            className="bg-gradient-primary hover-glow-primary shadow-lg text-lg px-8 gap-2"
            onClick={() => setLocation("/resume")}
            data-testid="button-download-resume"
          >
            <Download className="w-5 h-5" />
            Download Resume
          </Button>
        </div>
      </div>
    </div>
  );
}
