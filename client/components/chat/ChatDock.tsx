import { useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Send, MessageCircle, Sparkles } from "lucide-react";
import { useGenUI } from "@/context/genui";

interface Msg {
  id: string;
  role: "user" | "assistant";
  text: string;
}

function useBot() {
  const { setIntent, addTopic } = useGenUI();

  function normalizeIntent(text: string) {
    const t = text.toLowerCase();
    if (/(bill|pay|invoice|payment)/.test(t)) return "billing" as const;
    if (/(move|move-in|activation|new connection)/.test(t))
      return "move_in" as const;
    if (/(sustain|solar|green|ev|clean)/.test(t))
      return "sustainability" as const;
    if (/(help|support|agent|contact)/.test(t)) return "support" as const;
    return "none" as const;
  }

  function reply(input: string): {
    text: string;
    intent: ReturnType<typeof normalizeIntent>;
  } {
    const intent = normalizeIntent(input);
    addTopic(input);
    switch (intent) {
      case "billing":
        setIntent("billing");
        return {
          intent,
          text: "To pay your bill: 1) Open Quick Actions > Pay Bills, 2) Enter account number, 3) Choose card/Apple Pay, 4) Confirm. I've highlighted billing across the page for you.",
        };
      case "move_in":
        setIntent("move_in");
        return {
          intent,
          text: "Move-In: 1) Prepare Emirates ID & tenancy, 2) Select 'Move-In Activation', 3) Pick your preferred date, 4) Track status in dashboard. I've surfaced this in Quick Actions.",
        };
      case "sustainability":
        setIntent("sustainability");
        return {
          intent,
          text: "Great choice. Explore EV Green Charger, rooftop solar, and conservation tips. I've prioritized sustainability content for you.",
        };
      case "support":
        setIntent("support");
        return {
          intent,
          text: "You can chat with support, browse FAQs, or request a callback. I've emphasized Help options in the page.",
        };
      default:
        setIntent("none");
        return {
          intent,
          text: "How can I help today? Try 'pay my bill', 'move-in activation', or 'solar options'.",
        };
    }
  }

  return { reply };
}

export function ChatDockInline({ className = "" }: { className?: string }) {
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: "m0",
      role: "assistant",
      text: "Welcome to DEWA AI. Ask me anything — try 'pay my bill' or 'move-in'.",
    },
  ]);
  const [text, setText] = useState("");
  const { reply } = useBot();
  const idRef = useRef(1);

  function send() {
    const content = text.trim();
    if (!content) return;
    const userMsg: Msg = {
      id: `u${idRef.current++}`,
      role: "user",
      text: content,
    };
    const bot = reply(content);
    const botMsg: Msg = {
      id: `b${idRef.current++}`,
      role: "assistant",
      text: bot.text,
    };
    setMessages((m) => [...m, userMsg, botMsg]);
    setText("");
  }

  const suggestions = useMemo(
    () => [
      { t: "Pay my bill", v: "pay my bill" },
      { t: "Move-In activation", v: "move in activation" },
      { t: "Solar options", v: "solar options" },
      { t: "Talk to support", v: "contact support" },
    ],
    [],
  );

  return (
    <Card className={"flex h-full flex-col " + className}>
      <CardHeader className="flex flex-row items-center gap-2">
        <MessageCircle className="text-primary" />
        <CardTitle className="text-lg">Assistant</CardTitle>
        <Badge className="ml-auto" variant="secondary">
          <Sparkles className="mr-1 h-3 w-3" /> Gen UI
        </Badge>
      </CardHeader>
      <CardContent className="flex min-h-0 flex-1 flex-col gap-3">
        <ScrollArea className="flex-1 rounded-md border">
          <div className="space-y-3 p-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={m.role === "assistant" ? "" : "text-right"}
              >
                <div
                  className={
                    "inline-block max-w-[80%] rounded-lg px-3 py-2 text-sm " +
                    (m.role === "assistant"
                      ? "bg-secondary text-secondary-foreground"
                      : "bg-primary text-primary-foreground")
                  }
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((s, i) => (
            <button
              key={i}
              className="rounded-full border bg-accent px-3 py-1 text-xs text-accent-foreground hover:bg-accent/80"
              onClick={() => setText(s.v)}
            >
              {s.t}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Type your message..."
          />
          <Button onClick={send} aria-label="Send">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export function ChatDockMobile() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          className="fixed bottom-4 right-4 z-40 rounded-full shadow-lg sm:hidden"
          size="lg"
        >
          <MessageCircle className="mr-2 h-5 w-5" /> Chat
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="flex w-full flex-col sm:max-w-sm">
        <SheetHeader>
          <SheetTitle>Assistant</SheetTitle>
        </SheetHeader>
        <div className="mt-4 flex-1">
          <ChatDockInline className="h-full" />
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function ChatDockDesktop() {
  return (
    <aside className="sticky top-24 hidden h-[calc(100vh-8rem)] w-full max-w-sm shrink-0 md:block">
      <ChatDockInline className="h-full" />
    </aside>
  );
}
