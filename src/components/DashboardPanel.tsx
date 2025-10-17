import { Card } from "./ui/card";
import { Progress } from "./ui/progress";
import { TrendingDown, TrendingUp, AlertTriangle, CheckCircle2 } from "lucide-react";

interface DashboardPanelProps {
  sentiment: number;
  tone: string;
  escalation: string;
  suggestion: string;
  ahtReduction: number;
  empathyScore: number;
}

export const DashboardPanel = ({
  sentiment,
  tone,
  escalation,
  suggestion,
  ahtReduction,
  empathyScore
}: DashboardPanelProps) => {
  const sentimentPercentage = ((sentiment + 1) / 2) * 100;
  const escalationLevel = escalation === "High" ? 90 : escalation === "Low" ? 40 : 10;

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <div className="p-4 border-b border-border bg-card/50 sticky top-0 z-10">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse-glow"></span>
          Handler AI Dashboard
        </h2>
        <p className="text-sm text-muted-foreground">Real-time Analysis & Suggestions</p>
      </div>

      <div className="flex-1 p-4 space-y-4">
        {/* Tone Meter */}
        <Card className="p-4 border-primary/30 bg-card/80 backdrop-blur-sm">
          <h3 className="text-sm font-medium mb-3 text-muted-foreground">Tone Detection</h3>
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl font-bold">{tone}</span>
            {escalation === "High" ? (
              <AlertTriangle className="w-6 h-6 text-destructive" />
            ) : (
              <CheckCircle2 className="w-6 h-6 text-accent" />
            )}
          </div>
          <Progress value={escalationLevel} className="h-2" />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>Calm</span>
            <span>Escalated</span>
          </div>
        </Card>

        {/* Sentiment Score */}
        <Card className="p-4 border-primary/30 bg-card/80 backdrop-blur-sm">
          <h3 className="text-sm font-medium mb-3 text-muted-foreground">Sentiment Analysis</h3>
          <div className="flex items-center gap-3 mb-2">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-2xl font-bold">
                  {sentiment > 0 ? "+" : ""}{sentiment.toFixed(2)}
                </span>
                {sentiment > 0 ? (
                  <TrendingUp className="w-5 h-5 text-accent" />
                ) : (
                  <TrendingDown className="w-5 h-5 text-destructive" />
                )}
              </div>
              <Progress value={sentimentPercentage} className="h-2" />
            </div>
          </div>
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>Negative</span>
            <span>Positive</span>
          </div>
        </Card>

        {/* AI Suggestion */}
        <Card className="p-4 border-accent/30 bg-gradient-to-br from-accent/5 to-primary/5 backdrop-blur-sm">
          <h3 className="text-sm font-medium mb-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse-glow"></span>
            Handler Suggestion
          </h3>
          <p className="text-sm leading-relaxed">{suggestion}</p>
        </Card>

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4 border-primary/30 bg-card/80 backdrop-blur-sm">
            <h3 className="text-xs font-medium text-muted-foreground mb-1">AHT Reduction</h3>
            <p className="text-2xl font-bold text-accent">{ahtReduction}%</p>
            <p className="text-xs text-muted-foreground mt-1">vs. baseline</p>
          </Card>

          <Card className="p-4 border-primary/30 bg-card/80 backdrop-blur-sm">
            <h3 className="text-xs font-medium text-muted-foreground mb-1">Empathy Score</h3>
            <p className="text-2xl font-bold text-primary">{empathyScore}%</p>
            <p className="text-xs text-muted-foreground mt-1">excellent</p>
          </Card>

          <Card className="p-4 border-primary/30 bg-card/80 backdrop-blur-sm">
            <h3 className="text-xs font-medium text-muted-foreground mb-1">Resolution Rate</h3>
            <p className="text-2xl font-bold text-accent">94%</p>
            <p className="text-xs text-muted-foreground mt-1">on track</p>
          </Card>

          <Card className="p-4 border-primary/30 bg-card/80 backdrop-blur-sm">
            <h3 className="text-xs font-medium text-muted-foreground mb-1">Escalation</h3>
            <p className="text-2xl font-bold text-foreground">{escalation}</p>
            <p className="text-xs text-muted-foreground mt-1">current level</p>
          </Card>
        </div>
      </div>
    </div>
  );
};
