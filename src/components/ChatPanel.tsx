import { useEffect, useState } from "react";
import { Card } from "./ui/card";

interface Message {
  id: number;
  sender: "customer" | "agent";
  text: string;
  sentiment?: number;
  tone?: string;
  escalation?: string;
}

interface ChatPanelProps {
  onMessageSent: (message: Message) => void;
  isActive: boolean;
}

const CHAT_SCRIPT: Message[] = [
  {
    id: 1,
    sender: "customer",
    text: "I've been waiting 30 minutes and my issue still isn't fixed!",
    sentiment: -0.85,
    tone: "Angry 😡",
    escalation: "High"
  },
  {
    id: 2,
    sender: "agent",
    text: "I completely understand your frustration, let's fix this immediately.",
    sentiment: -0.12,
    tone: "Calm",
    escalation: "Low"
  },
  {
    id: 3,
    sender: "customer",
    text: "Finally! Someone who gets it. What do I need to do?",
    sentiment: 0.45,
    tone: "Neutral",
    escalation: "Low"
  },
  {
    id: 4,
    sender: "agent",
    text: "I've reviewed your account and found the issue. I'm applying the fix right now - this will take just 2 minutes.",
    sentiment: 0.65,
    tone: "Reassuring",
    escalation: "None"
  },
  {
    id: 5,
    sender: "customer",
    text: "Thank you so much! That's exactly what I needed.",
    sentiment: 0.92,
    tone: "Happy 😊",
    escalation: "None"
  }
];

export const ChatPanel = ({ onMessageSent, isActive }: ChatPanelProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!isActive || currentIndex >= CHAT_SCRIPT.length) return;

    const timer = setTimeout(() => {
      const nextMessage = CHAT_SCRIPT[currentIndex];
      setMessages(prev => [...prev, nextMessage]);
      onMessageSent(nextMessage);
      setCurrentIndex(prev => prev + 1);
    }, currentIndex === 0 ? 500 : 3000);

    return () => clearTimeout(timer);
  }, [currentIndex, isActive, onMessageSent]);

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-border bg-card/50">
        <h2 className="text-lg font-semibold">Live Customer Chat</h2>
        <p className="text-sm text-muted-foreground">Support Ticket #48291</p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <div
            key={message.id}
            className={`flex ${message.sender === "agent" ? "justify-end" : "justify-start"} animate-slide-up`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <Card
              className={`max-w-[80%] p-4 ${
                message.sender === "customer"
                  ? message.sentiment && message.sentiment < -0.5
                    ? "bg-destructive/20 border-destructive/50"
                    : "bg-secondary border-border"
                  : "bg-primary/10 border-primary/30"
              }`}
            >
              <div className="flex items-start gap-2">
                <div className="flex-1">
                  <p className="text-sm font-medium mb-1">
                    {message.sender === "customer" ? "Customer" : "You (Agent)"}
                  </p>
                  <p className="text-foreground">{message.text}</p>
                </div>
              </div>
            </Card>
          </div>
        ))}
      </div>
      
      <div className="p-4 border-t border-border bg-card/50">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse-glow"></div>
          <span>Handler is analyzing conversation...</span>
        </div>
      </div>
    </div>
  );
};
