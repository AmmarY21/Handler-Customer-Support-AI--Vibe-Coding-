import { useEffect, useState, useRef } from "react";
import { Card } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";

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
    text: "Hi, I've been waiting for my order for three days now. What's going on?",
    sentiment: -0.64,
    tone: "Frustrated 😠",
    escalation: "Medium"
  },
  {
    id: 2,
    sender: "agent",
    text: "I'm really sorry for the delay — I understand how inconvenient this must be. Let me check your order right away.",
    sentiment: -0.32,
    tone: "Empathetic",
    escalation: "Medium"
  },
  {
    id: 3,
    sender: "customer",
    text: "I paid for express shipping, and it still hasn't arrived. That's unacceptable!",
    sentiment: -0.78,
    tone: "Angry",
    escalation: "High"
  },
  {
    id: 4,
    sender: "agent",
    text: "You're absolutely right — that shouldn't happen with express shipping. I'm contacting the courier right now to find out what caused the delay.",
    sentiment: -0.24,
    tone: "Accountable",
    escalation: "Medium"
  },
  {
    id: 5,
    sender: "customer",
    text: "Okay, I just need to know when I'll actually get it.",
    sentiment: 0.08,
    tone: "Neutral",
    escalation: "Low"
  },
  {
    id: 6,
    sender: "agent",
    text: "The courier confirmed it's arriving tomorrow before 6 PM. I'll personally follow up to make sure it's delivered.",
    sentiment: 0.74,
    tone: "Confident",
    escalation: "None"
  }
];

export const ChatPanel = ({ onMessageSent, isActive }: ChatPanelProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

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

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollRef.current) {
      const scrollContainer = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [messages]);

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-border bg-card/50">
        <h2 className="text-lg font-semibold">Live Customer Chat</h2>
        <p className="text-sm text-muted-foreground">Support Ticket #82947 - Delivery Delay</p>
      </div>
      
      <ScrollArea className="flex-1 h-full" ref={scrollRef}>
        <div className="p-4 space-y-4">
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
      </ScrollArea>
      
      <div className="p-4 border-t border-border bg-card/50">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse-glow"></div>
          <span>Handler is analyzing conversation...</span>
        </div>
      </div>
    </div>
  );
};
