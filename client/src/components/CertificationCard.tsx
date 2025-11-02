import { Card } from "@/components/ui/card";
import { Award } from "lucide-react";

interface CertificationCardProps {
  title: string;
  organization: string;
  date?: string;
}

export default function CertificationCard({
  title,
  organization,
  date,
}: CertificationCardProps) {
  return (
    <Card className="p-6 hover-elevate transition-all duration-300 hover:-translate-y-1 gradient-border">
      <div className="flex flex-col items-center text-center gap-4">
        <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center">
          <Award className="w-8 h-8 text-primary-foreground" />
        </div>
        <div className="space-y-2">
          <h3 className="font-semibold" data-testid={`text-cert-${title.toLowerCase().replace(/\s+/g, "-")}`}>
            {title}
          </h3>
          <p className="text-sm text-muted-foreground">{organization}</p>
          {date && <p className="text-xs text-muted-foreground">{date}</p>}
        </div>
      </div>
    </Card>
  );
}
