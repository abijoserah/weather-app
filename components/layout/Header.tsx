import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MapPin, Users, GraduationCap } from "lucide-react";
import { promoName } from "@/data/students";
import ThemeToggle from "@/components/ui/ThemeToggle";

type Props = {
  studentCount: number;
};

export default function Header({ studentCount }: Props) {
  return (
    <header className="flex items-center gap-4 px-6 py-3 border-b border-border bg-card/80 backdrop-blur-xl z-10 flex-shrink-0">
      <div className="flex items-center gap-3">
        <div className="size-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
          <GraduationCap className="size-5 text-primary" />
        </div>
        <div>
          <h1 className="text-sm font-semibold text-foreground leading-tight">
            {promoName}
          </h1>
          <p className="text-xs text-muted-foreground">
            Carte interactive des apprenants
          </p>
        </div>
      </div>

      <Separator orientation="vertical" className="h-8 mx-1" />

      <div className="flex items-center gap-2">
        <Users className="size-4 text-muted-foreground" />
        <Badge variant="secondary" className="gap-1.5 font-mono">
          <span className="text-foreground font-semibold">{studentCount}</span>
          <span className="text-muted-foreground font-normal">apprenants</span>
        </Badge>
      </div>

      <div className="ml-auto flex items-center gap-3 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <MapPin className="size-3.5" />
          <span>France métropolitaine</span>
        </div>
        <Separator orientation="vertical" className="h-5" />
        <ThemeToggle />
      </div>
    </header>
  );
}
