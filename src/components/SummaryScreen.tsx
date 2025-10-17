import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { TrendingUp, CheckCircle2, Clock, Heart } from "lucide-react";

interface SummaryScreenProps {
  onRestart: () => void;
}

export const SummaryScreen = ({ onRestart }: SummaryScreenProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-4xl w-full space-y-6 animate-fade-in">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/20 mb-4">
            <CheckCircle2 className="w-8 h-8 text-accent" />
          </div>
          <h1 className="text-4xl font-bold mb-2">Conversation Complete</h1>
          <p className="text-muted-foreground text-lg">Handler Performance Summary</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="p-6 border-accent/30 bg-gradient-to-br from-accent/10 to-accent/5">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-1">Sentiment Improvement</h3>
                <p className="text-4xl font-bold text-accent">+209%</p>
                <p className="text-sm text-muted-foreground mt-2">From -0.79 to +0.86</p>
              </div>
              <TrendingUp className="w-8 h-8 text-accent" />
            </div>
          </Card>

          <Card className="p-6 border-primary/30 bg-gradient-to-br from-primary/10 to-primary/5">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-1">AHT Reduction</h3>
                <p className="text-4xl font-bold text-primary">25%</p>
                <p className="text-sm text-muted-foreground mt-2">Saved 1.6 minutes</p>
              </div>
              <Clock className="w-8 h-8 text-primary" />
            </div>
          </Card>

          <Card className="p-6 border-primary/30 bg-gradient-to-br from-primary/10 to-primary/5">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-1">Empathy Score</h3>
                <p className="text-4xl font-bold text-primary">93%</p>
                <p className="text-sm text-muted-foreground mt-2">Outstanding performance</p>
              </div>
              <Heart className="w-8 h-8 text-primary" />
            </div>
          </Card>

          <Card className="p-6 border-accent/30 bg-gradient-to-br from-accent/10 to-accent/5">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-1">De-escalation</h3>
                <p className="text-4xl font-bold text-accent">Success</p>
                <p className="text-sm text-muted-foreground mt-2">High → None</p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-accent" />
            </div>
          </Card>
        </div>

        <Card className="p-6 border-border bg-card/80">
          <h3 className="text-lg font-semibold mb-4">Key Actions Taken by Handler</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">Initial Frustration Detection</p>
                <p className="text-sm text-muted-foreground">Identified frustrated customer with -0.79 sentiment and high escalation about delayed express delivery</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">Empathy-First Response Strategy</p>
                <p className="text-sm text-muted-foreground">Guided agent to lead with understanding and immediate action, improving sentiment to -0.40</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">Validated Customer Concerns</p>
                <p className="text-sm text-muted-foreground">Recommended acknowledging express shipping expectations and taking ownership of investigation</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">Proactive Reassurance</p>
                <p className="text-sm text-muted-foreground">Detected nervousness and suggested specific package status confirmation to rebuild trust</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">Clear Timeline & Follow-up Commitment</p>
                <p className="text-sm text-muted-foreground">Guided agent to provide specific delivery time and personal monitoring promise, achieving +0.86 final sentiment</p>
              </div>
            </div>
          </div>
        </Card>

        <div className="flex justify-center pt-4">
          <Button
            onClick={onRestart}
            size="lg"
            className="gradient-primary glow-primary px-8"
          >
            Run Another Demo
          </Button>
        </div>
      </div>
    </div>
  );
};
