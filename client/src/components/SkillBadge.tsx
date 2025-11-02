import { Badge } from "@/components/ui/badge";

interface SkillBadgeProps {
  skill: string;
}

export default function SkillBadge({ skill }: SkillBadgeProps) {
  return (
    <Badge className="bg-gradient-to-r from-chart-1/20 to-chart-2/20 border-chart-1/30 hover-elevate">
      {skill}
    </Badge>
  );
}
