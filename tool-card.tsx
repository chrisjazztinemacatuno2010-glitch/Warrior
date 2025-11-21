import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUpRight, CheckCircle2, XCircle } from "lucide-react";

interface ToolCardProps {
  title: string;
  status: "supported" | "down" | "maintenance";
  description?: string;
  href?: string;
  className?: string;
}

export function ToolCard({ title, status, description, href, className }: ToolCardProps) {
  return (
    <a 
      href={href || "#"} 
      className={cn(
        "block group transition-all duration-300 hover:-translate-y-1", 
        className
      )}
    >
      <Card className="h-full bg-card/50 border-border/50 backdrop-blur-sm hover:border-primary/50 hover:box-glow transition-all duration-300 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <CardHeader className="pb-2 relative z-10">
          <div className="flex justify-between items-start">
            <CardTitle className="text-lg font-mono tracking-tight group-hover:text-primary transition-colors">
              {title}
            </CardTitle>
            <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors opacity-0 group-hover:opacity-100" />
          </div>
        </CardHeader>
        
        <CardContent className="relative z-10">
          {description && (
            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
              {description}
            </p>
          )}
          
          <div className="flex items-center gap-2 mt-auto">
            <Badge 
              variant="outline" 
              className={cn(
                "text-xs font-mono uppercase tracking-wider border-opacity-50",
                status === "supported" && "text-green-400 border-green-400/30 bg-green-400/5",
                status === "down" && "text-red-400 border-red-400/30 bg-red-400/5",
                status === "maintenance" && "text-yellow-400 border-yellow-400/30 bg-yellow-400/5",
              )}
            >
              {status === "supported" && <CheckCircle2 className="w-3 h-3 mr-1" />}
              {status === "down" && <XCircle className="w-3 h-3 mr-1" />}
              {status}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </a>
  );
}
