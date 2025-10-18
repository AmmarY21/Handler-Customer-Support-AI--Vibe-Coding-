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
    text: "Hi, I've been waiting for my order for three days now! This is ridiculous — it was supposed to arrive on Monday, and no one is updating me!",
    sentiment: -0.79,
    tone: "Frustrated 😠",
    escalation: "High"
  },
  {
    id: 2,
    sender: "agent",
    text: "I'm really sorry for the delay — I completely understand how frustrating this is. Let me check your order status right away.",
    sentiment: -0.40,
    tone: "Empathetic",
    escalation: "Medium"
  },
  {
    id: 3,
    sender: "customer",
    text: "Okay… I just don't get why it's taking so long. I paid for express shipping!",
    sentiment: -0.52,
    tone: "Concerned",
    escalation: "Medium"
  },
  {
    id: 4,
    sender: "agent",
    text: "You're absolutely right — express shipping should be faster. I'll check with the delivery partner immediately to see what caused the delay.",
    sentiment: -0.22,
    tone: "Understanding",
    escalation: "Low"
  },
  {
    id: 5,
    sender: "customer",
    text: "Thanks. I just hope it's not lost. I've had issues before.",
    sentiment: -0.28,
    tone: "Nervous 😟",
    escalation: "Medium"
  },
  {
    id: 6,
    sender: "agent",
    text: "I completely understand your concern. I just checked — your package is still with our courier and marked as In Transit. It's not lost, and I'll make sure you receive an update today.",
    sentiment: 0.05,
    tone: "Reassuring",
    escalation: "Low"
  },
  {
    id: 7,
    sender: "customer",
    text: "Okay, that's a relief. When should I expect it to arrive then?",
    sentiment: 0.12,
    tone: "Neutral",
    escalation: "None"
  },
  {
    id: 8,
    sender: "agent",
    text: "The courier confirmed it's arriving tomorrow before 6 PM. I'll personally monitor your delivery and message you once it's confirmed delivered.",
    sentiment: 0.44,
    tone: "Confident",
    escalation: "None"
  },
  {
    id: 9,
    sender: "customer",
    text: "That's great to hear. Thanks for actually checking — you've been way more helpful than the last agent I talked to.",
    sentiment: 0.74,
    tone: "Positive 😊",
    escalation: "None"
  },
  {
    id: 10,
    sender: "agent",
    text: "I really appreciate your patience! I'll keep you updated tomorrow and make sure your delivery arrives smoothly.",
    sentiment: 0.86,
    tone: "Friendly",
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
