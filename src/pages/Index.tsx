import { useState, useCallback } from "react";
import { ChatPanel } from "@/components/ChatPanel";
import { DashboardPanel } from "@/components/DashboardPanel";
import { SummaryScreen } from "@/components/SummaryScreen";
import { Button } from "@/components/ui/button";
import { MessageSquare } from "lucide-react";

interface Message {
  id: number;
  sender: "customer" | "agent";
  text: string;
  sentiment?: number;
  tone?: string;
  escalation?: string;
}

const SUGGESTIONS = {
  1: "Start with empathy and reassurance. Acknowledge the frustration before explaining. Suggested reply: 'I'm really sorry for the delay — I completely understand how upsetting this is. Let me check your order right away.'",
  2: "De-escalation detected. Sentiment improved to -0.32. Next advice: Maintain a calm, confident tone and give a clear timeline.",
  3: "Tone: Curious / Neutral. Suggested reply: 'Your order is already in transit and should arrive tomorrow. I'll personally follow up to confirm once it's delivered.'",
  4: "Sentiment improved to +0.64. AHT reduction: 21%. Resolution achieved ✅ Customer calmed down."
};

const Index = () => {
  const [isStarted, setIsStarted] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [currentMessage, setCurrentMessage] = useState<Message | null>(null);
  const [ahtReduction, setAhtReduction] = useState(0);
  const [empathyScore, setEmpathyScore] = useState(0);

  const handleMessageSent = useCallback((message: Message) => {
    setCurrentMessage(message);
    
    // Update metrics based on message
    if (message.id === 2) {
      setAhtReduction(21);
      setEmpathyScore(85);
    } else if (message.id === 4) {
      setEmpathyScore(89);
    }

    // Show summary after last message
    if (message.id === 4) {
      setTimeout(() => setShowSummary(true), 3000);
    }
  }, []);

  const handleRestart = () => {
    setIsStarted(false);
    setShowSummary(false);
    setCurrentMessage(null);
    setAhtReduction(0);
    setEmpathyScore(0);
  };

  if (showSummary) {
    return <SummaryScreen onRestart={handleRestart} />;
  }

  if (!isStarted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-2xl text-center space-y-6 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/10 border border-primary/30 mb-4 glow-primary">
            <MessageSquare className="w-10 h-10 text-primary" />
          </div>
          
          <div>
            <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Handler
            </h1>
            <p className="text-xl text-muted-foreground">
              Your AI Partner in Every Customer Conversation
            </p>
          </div>

          <div className="bg-card/50 border border-border rounded-xl p-6 backdrop-blur-sm">
            <p className="text-foreground leading-relaxed">
              Watch Handler analyze a delivery delay scenario in real-time, detecting customer frustration,
              providing AI-powered suggestions, and helping agents reduce Average Handle Time while improving satisfaction.
            </p>
          </div>

          <Button
            onClick={() => setIsStarted(true)}
            size="lg"
            className="gradient-primary glow-primary px-8 text-lg h-12"
          >
            Start Demo
          </Button>

          <div className="grid grid-cols-3 gap-4 pt-4">
            <div className="p-4 rounded-lg bg-card/30 border border-border/50">
              <p className="text-2xl font-bold text-accent">-21%</p>
              <p className="text-xs text-muted-foreground mt-1">AHT Reduction</p>
            </div>
            <div className="p-4 rounded-lg bg-card/30 border border-border/50">
              <p className="text-2xl font-bold text-primary">89%</p>
              <p className="text-xs text-muted-foreground mt-1">Empathy Score</p>
            </div>
            <div className="p-4 rounded-lg bg-card/30 border border-border/50">
              <p className="text-2xl font-bold text-accent">+182%</p>
              <p className="text-xs text-muted-foreground mt-1">Sentiment Gain</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Handler</h1>
              <p className="text-xs text-muted-foreground">AI Customer Assistant Demo</p>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={handleRestart}
            className="border-primary/30 hover:bg-primary/10"
          >
            Restart Demo
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden">
        <div className="border-r border-border bg-card/30">
          <ChatPanel
            onMessageSent={handleMessageSent}
            isActive={isStarted}
          />
        </div>
        <div className="bg-card/20">
          <DashboardPanel
            sentiment={currentMessage?.sentiment || 0}
            tone={currentMessage?.tone || "Waiting..."}
            escalation={currentMessage?.escalation || "None"}
            suggestion={currentMessage ? SUGGESTIONS[currentMessage.id as keyof typeof SUGGESTIONS] : "Waiting for conversation to start..."}
            ahtReduction={ahtReduction}
            empathyScore={empathyScore}
          />
        </div>
      </div>
    </div>
  );
};

export default Index;
