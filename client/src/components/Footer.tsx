import { FaLinkedin, FaGithub } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-border bg-background/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-12">
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="hover-glow-primary"
              data-testid="button-footer-linkedin"
              onClick={() => console.log("LinkedIn clicked")}
            >
              <FaLinkedin className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="hover-glow-primary"
              data-testid="button-footer-github"
              onClick={() => console.log("GitHub clicked")}
            >
              <FaGithub className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="hover-glow-secondary"
              data-testid="button-footer-leetcode"
              onClick={() => console.log("LeetCode clicked")}
            >
              <SiLeetcode className="w-5 h-5" />
            </Button>
          </div>
          <p className="text-muted-foreground text-sm text-center">
            © 2025 Divyansh Sharma. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
