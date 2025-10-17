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
  1: "🔎 Detected: Frustrated 😠 | Sentiment: -0.79 | Escalation: High\n💡 Advice: Lead with empathy and immediate reassurance before explaining.\n💬 Suggested reply: 'I'm really sorry for the delay — I completely understand how frustrating this is. Let me check your order status right away.'",
  2: "✅ De-escalation detected | Sentiment improved to -0.40\n💡 Next advice: Maintain calm tone, confirm you're taking ownership.",
  3: "📊 Tone: Concerned | Sentiment: -0.52\n💡 Advice: Acknowledge inconvenience + validate express shipping expectation.\n💬 Suggested reply: 'You're absolutely right — express shipping should be faster. I'll check with the delivery partner immediately to see what caused the delay.'",
  4: "💬 Empathy detected | Sentiment rising to -0.22\n💡 Next advice: Provide partial information to show progress and reliability.",
  5: "🔎 Detected: Nervous 😟 | Sentiment: -0.28 | Escalation: Medium\n💡 Advice: Reassure reliability and communicate clearly.\n💬 Suggested reply: 'I completely understand your concern. I just checked — your package is still with our courier and marked as In Transit. It's not lost, and I'll make sure you receive an update today.'",
  6: "✅ Reassurance detected | Sentiment improved to +0.05\n💡 Next advice: Give a clear timeline and action to close the loop.",
  7: "📊 Tone: Neutral | Sentiment: +0.12\n💡 Advice: Be specific + show personal commitment.\n💬 Suggested reply: 'The courier confirmed it's arriving tomorrow before 6 PM. I'll personally monitor your delivery and message you once it's confirmed delivered.'",
  8: "✅ Trust rebuilt | Sentiment rising to +0.44\n💡 Next advice: End on a friendly, human tone to reinforce satisfaction.",
  9: "💡 Detected: Positive 😊 | Sentiment: +0.74\n💬 Advice: Reinforce trust and close with appreciation.\n💬 Suggested reply: 'I really appreciate your patience! I'll keep you updated tomorrow and make sure your delivery arrives smoothly.'",
  10: "🟢 Final Sentiment: +0.86\n⏱ AHT reduced by: 25%\n💬 Escalation resolved: Yes\n🌟 Customer satisfaction: Recovered and strengthened\n💡 Key Actions: Empathy + ownership + timeline clarity + follow-up"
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
      setAhtReduction(8);
      setEmpathyScore(78);
    } else if (message.id === 4) {
      setAhtReduction(15);
      setEmpathyScore(82);
    } else if (message.id === 6) {
      setAhtReduction(20);
      setEmpathyScore(86);
    } else if (message.id === 8) {
      setAhtReduction(25);
      setEmpathyScore(90);
    } else if (message.id === 10) {
      setEmpathyScore(93);
    }

    // Show summary after last message
    if (message.id === 10) {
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
              <p className="text-2xl font-bold text-accent">-25%</p>
              <p className="text-xs text-muted-foreground mt-1">AHT Reduction</p>
            </div>
            <div className="p-4 rounded-lg bg-card/30 border border-border/50">
              <p className="text-2xl font-bold text-primary">93%</p>
              <p className="text-xs text-muted-foreground mt-1">Empathy Score</p>
            </div>
            <div className="p-4 rounded-lg bg-card/30 border border-border/50">
              <p className="text-2xl font-bold text-accent">+209%</p>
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
