import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useGenUI } from "@/context/genui";

const videoSrc =
  "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4";

function SectionTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
        {subtitle ? (
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        ) : null}
      </div>
    </div>
  );
}

type Action = {
  key: "billing" | "move_in" | "sustainability" | "support";
  title: string;
  desc: string;
  cta: string;
};

const ALL_ACTIONS: Action[] = [
  {
    key: "billing",
    title: "Pay Bills",
    desc: "Settle your electricity & water bills in seconds.",
    cta: "Pay now",
  },
  {
    key: "move_in",
    title: "Move-In Activation",
    desc: "Activate a new connection at your premises.",
    cta: "Start activation",
  },
  {
    key: "sustainability",
    title: "Green Programs",
    desc: "Solar rooftop, EV green chargers, and tips.",
    cta: "Explore",
  },
  {
    key: "support",
    title: "Help & Support",
    desc: "Browse FAQs or request a callback.",
    cta: "Get help",
  },
];

function useActionsOrdered() {
  const { intent } = useGenUI();
  const score = (a: Action) => (a.key === intent ? 100 : 0);
  return [...ALL_ACTIONS].sort((a, b) => score(b) - score(a));
}

export default function Index() {
  const { intent } = useGenUI();

  useEffect(() => {
    // Ensure video autoplay works on load for most browsers (muted required)
  }, []);

  const actions = useActionsOrdered();

  return (
    <main className="flex-1">
      {/* Hero with instructional video */}
      <section
        id="video"
        className="border-b bg-gradient-to-b from-emerald-50 to-transparent dark:from-emerald-950/20"
      >
        <div className="container py-8 md:py-12">
          <div className="grid gap-6 md:grid-cols-5">
            <div className="md:col-span-5">
              <div className="relative overflow-hidden rounded-xl border shadow-sm">
                <video
                  className="aspect-video w-full"
                  src={videoSrc}
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                >
                  <track
                    kind="subtitles"
                    label="Instructions"
                    src="/instructions.vtt"
                    srcLang="en"
                    default
                  />
                </video>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute left-0 top-0 p-4 sm:p-6">
                  <Badge>Guided Tour</Badge>
                </div>
                <div className="absolute bottom-0 left-0 p-4 text-white sm:p-6">
                  <h1 className="text-balance text-2xl font-extrabold drop-shadow md:text-4xl">
                    Welcome to DEWA AI
                  </h1>
                  <p className="mt-1 max-w-xl text-sm text-white/90 md:text-base">
                    Watch this quick video for how to use the site. The AI
                    Assistant on the right adapts the page to your needs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section id="actions" className="container py-8 md:py-12">
        <SectionTitle
          title="Quick Actions"
          subtitle={
            intent === "none"
              ? "Common tasks at your fingertips"
              : "Personalized based on your request"
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {actions.map((a) => (
            <Card
              key={a.key}
              className={
                "relative transition-transform hover:scale-[1.01] " +
                (a.key === intent ? "ring-2 ring-emerald-500" : "")
              }
            >
              <CardHeader>
                <CardTitle className="text-lg">{a.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="min-h-12 text-sm text-muted-foreground">
                  {a.desc}
                </p>
                <Button
                  className="mt-4 w-full"
                  variant={a.key === intent ? "default" : "secondary"}
                >
                  {a.cta}
                </Button>
              </CardContent>
              {a.key === intent ? (
                <div className="pointer-events-none absolute right-3 top-3 text-xs text-emerald-600">
                  Recommended
                </div>
              ) : null}
            </Card>
          ))}
        </div>
      </section>

      {/* Sustainability highlights */}
      <section id="sustain" className="border-t bg-muted/40 py-8 md:py-12">
        <div className="container">
          <SectionTitle
            title="Sustainability"
            subtitle="Programs empowering a cleaner future"
          />
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Rooftop Solar</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Generate your own clean energy and reduce your bill.
                </p>
                <Button className="mt-4" variant="outline">
                  Learn more
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>EV Green Charger</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Thousands of charging points across the city.
                </p>
                <Button className="mt-4" variant="outline">
                  Find stations
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Conservation Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Simple habits to save water and electricity daily.
                </p>
                <Button className="mt-4" variant="outline">
                  Get tips
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Help */}
      <section id="help" className="container py-10">
        <SectionTitle
          title="Need help?"
          subtitle="Our assistant and support team are here for you"
        />
        <div className="flex flex-wrap items-center gap-3">
          <Button>Chat now</Button>
          <Button variant="secondary">Browse FAQs</Button>
          <Button variant="outline">Request a callback</Button>
        </div>
      </section>
    </main>
  );
}
