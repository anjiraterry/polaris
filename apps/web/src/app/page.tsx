"use client";

import React, { useState, useEffect } from "react";
import {
  Check,
  Mail,
  ArrowRight,
  Lock,
  Zap,
  Compass,
  ExternalLink,
  Copy,
  Plus,
  Sparkles,
  Terminal,
} from "lucide-react";

export default function LandingPage() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [waitlistCount, setWaitlistCount] = useState(0);
  const [queuePos, setQueuePos] = useState(0);
  const [referralCode, setReferralCode] = useState("");
  const [referredBy, setReferredBy] = useState("");
  const [copied, setCopied] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [loading, setLoading] = useState(false);
  const [faqOpen, setFaqOpen] = useState<Record<number, boolean>>({ 0: true });

  useEffect(() => {
    // Read from URL query param `ref`
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const ref = params.get("ref");
      if (ref) {
        setReferredBy(ref.toUpperCase().trim());
      }
    }

    const savedWaitlist = localStorage.getItem("polaris_waitlist_data");
    if (savedWaitlist) {
      const data = JSON.parse(savedWaitlist);
      setIsSubmitted(true);
      setEmail(data.email);
      setQueuePos(data.queuePos);
      setReferralCode(data.referralCode);
    }

    const fetchCount = async () => {
      try {
        const res = await fetch("/api/waitlist");
        if (res.ok) {
          const data = await res.json();
          setWaitlistCount(data.count || 0);
        }
      } catch (err) {
        console.error("Failed to fetch waitlist count", err);
      }
    };

    fetchCount();

    const interval = setInterval(async () => {
      try {
        const res = await fetch("/api/waitlist");
        if (res.ok) {
          const data = await res.json();
          setWaitlistCount(data.count || 0);
        }
      } catch {
        // Suppress interval fetch errors
      }
    }, 9000);

    return () => clearInterval(interval);
  }, []);

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError("");
    setLoading(true);

    if (!email.trim() || !email.includes("@")) {
      setEmailError("Please enter a valid email address.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          referredBy: referredBy || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to join waitlist.");
      }

      const localData = {
        email: email.trim(),
        queuePos: data.position,
        referralCode: data.referralCode,
      };

      localStorage.setItem("polaris_waitlist_data", JSON.stringify(localData));
      setQueuePos(data.position);
      setReferralCode(data.referralCode);
      setIsSubmitted(true);
      
      if (!data.alreadyExists) {
        setWaitlistCount((prev) => prev + 1);
      }
    } catch (err: any) {
      setEmailError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopyLink = () => {
    const link = `${window.location.origin}/?ref=${referralCode}`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleFaq = (index: number) => {
    setFaqOpen((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <div className="min-h-screen selection:bg-ember/20 selection:text-ember">

      {/* ── NAV ── */}
      <header className="sticky top-0 z-50 backdrop-blur-md border-b border-border/40 bg-background/80">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#" className="font-display text-2xl font-bold italic tracking-tight text-foreground">
            Polaris
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#features" className="transition-colors hover:text-ember">Features</a>
            <a href="#philosophy" className="transition-colors hover:text-ember">Philosophy</a>
            <a href="#faq" className="transition-colors hover:text-ember">FAQ</a>
          </nav>
          {/* Nav CTA */}
          <a
            href="#waitlist"
            className="hidden sm:inline-flex items-center justify-center rounded-xl bg-gradient-warm px-4 py-2 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-[0.98]"
          >
            Join Waitlist
          </a>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="mx-auto max-w-5xl px-6 pt-24 pb-8 md:pt-32 md:pb-14 text-center">
        <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.08] tracking-tight text-balance text-ink max-w-3xl mx-auto">
          Set your direction.{" "}
          <span className="italic text-ember">Achieve your goals.</span>
        </h1>
        <p className="mt-7 text-lg md:text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed font-normal">
          Polaris is a quiet, goal tracker built for people who care more about momentum than metrics. No accounts, no noise.
        </p>
      </section>

      {/* ── WAITLIST ── */}
      <section id="waitlist" className="mx-auto max-w-2xl px-6 pb-20 scroll-mt-24">
        <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-card p-8 md:p-12 shadow-paper">
          <div className="absolute -right-24 -top-24 size-72 rounded-full bg-gradient-warm opacity-[0.05] blur-3xl pointer-events-none" />

          {!isSubmitted ? (
            <div className="max-w-lg">
              <h2 className="text-2xl font-display font-bold text-foreground">Request early access</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                <span className="font-semibold text-ember">{waitlistCount.toLocaleString()}</span> people on the waitlist. Private beta launching soon.
              </p>
              <form onSubmit={handleWaitlistSubmit} className="mt-6 space-y-3">
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <div className="relative flex-1">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <input
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ember/40 focus:border-ember transition-all"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-warm px-5 py-2.5 font-semibold text-sm text-primary-foreground hover:opacity-90 active:scale-[0.98] transition-all whitespace-nowrap"
                  >
                    {loading ? "Registering..." : "Secure Slot"} <ArrowRight className="size-3.5" />
                  </button>
                </div>
                {emailError && <p className="text-xs text-destructive">{emailError}</p>}
                <p className="text-[11px] text-muted-foreground">
                  Zero trackers. We never share your email.
                </p>
              </form>
            </div>
          ) : (
            <div className="space-y-6 max-w-lg">
              <div className="flex items-center gap-4">
                <div className="size-11 rounded-2xl bg-ember/10 flex items-center justify-center text-ember border border-ember/15 shrink-0">
                  <Check className="size-5 stroke-[2.5]" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-foreground">You're on the list</h2>
                  <p className="text-sm text-muted-foreground">
                    We'll reach out to <span className="font-semibold text-foreground">{email}</span>.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 max-w-xs">
                <div className="rounded-2xl border border-border bg-background/70 p-4">
                  <span className="block text-2xl font-bold text-ember">#{queuePos}</span>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Queue Position</span>
                </div>
                <div className="rounded-2xl border border-border bg-background/70 p-4">
                  <span className="block text-2xl font-bold text-ember">Top 5%</span>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Access Tier</span>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider block">
                  Share to move up the queue
                </label>
                <div className="flex gap-2">
                  <input
                    readOnly
                    value={`${window.location.origin}/?ref=${referralCode}`}
                    className="flex-1 px-3 py-2 rounded-2xl border border-input bg-background text-xs font-mono text-muted-foreground focus:outline-none"
                  />
                  <button
                    onClick={handleCopyLink}
                    className="p-2.5 rounded-2xl border border-input bg-card hover:bg-muted transition-colors"
                  >
                    {copied
                      ? <Check className="size-4 text-emerald-600" />
                      : <Copy className="size-4 text-muted-foreground" />}
                  </button>
                </div>
              </div>
              <button
                onClick={() => {
                  localStorage.removeItem("polaris_waitlist_data");
                  setIsSubmitted(false);
                  setEmail("");
                }}
                className="text-xs text-muted-foreground underline hover:text-ember"
              >
                Register another email
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="mx-auto max-w-5xl px-6 py-20 scroll-mt-24">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember mb-3">What Polaris does</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-ink leading-tight">
            Built around how you <span className="italic">actually</span> work
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
            Polaris strips everything back to what matters—setting intentions and showing up for them, verified by your workspace.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              icon: <Sparkles className="size-5" />,
              title: "Autonomous Planning",
              body: "Provide a grand vision. Polaris automatically decomposes it into database goals, milestones, and daily habits matching your awake times.",
            },
            {
              icon: <Terminal className="size-5" />,
              title: "MCP Action Layer",
              body: "Interface directly with your codebase via local Model Context Protocol (MCP) servers to run tests, compile files, and verify milestones.",
            },
            {
              icon: <Zap className="size-5" />,
              title: "Excuse Pattern Auditing",
              body: "Choose Gentle, Direct, or Aggressive tones. Polaris tracks excuse triggers and adjusts coaching reminders to recover your momentum.",
            },
            {
              icon: <Compass className="size-5" />,
              title: "Local-First Sandbox",
              body: "Runs on a local-first SQLite database configuration. Fully offline-capable, offering complete exports and private permission loops.",
            },
            {
              icon: <Lock className="size-5" />,
              title: "Focus Sessions",
              body: "Built-in focus timer that updates Slack, silences system notifications, and marks task goals as completed upon session conclusion.",
            },
            {
              icon: <Mail className="size-5" />,
              title: "Quiet Nudges",
              body: "Smart, context-aware reminders written by your personal LLM model. Polaris respects your active focus and timezone boundaries.",
            },
          ].map((f, i) => (
            <div
              key={i}
              className="rounded-2xl border border-border/70 bg-card p-6 flex flex-col gap-4 transition-colors hover:border-ember/25"
            >
              <div className="size-10 rounded-2xl bg-ember/8 border border-ember/15 flex items-center justify-center text-ember shrink-0">
                {f.icon}
              </div>
              <div>
                <h3 className="text-base font-bold text-foreground mb-1.5">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PHILOSOPHY ── */}
      <section id="philosophy" className="mx-auto max-w-5xl px-6 py-20 scroll-mt-24">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember mb-3">Why we built this</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-ink leading-tight mb-8">
            The goal app that treats you like an adult
          </h2>
        </div>

        <div className="max-w-2xl mx-auto space-y-5 text-muted-foreground leading-relaxed">
          <p>
            Most trackers are disguised games—XP bars, gold coins, streak badges. They profit from your anxiety. Miss one day and a red notification guilt-trips you back in.
          </p>
          <p>
            But progress is rarely linear. Life gets in the way. Real achievement is about returning, and returning <em>honestly</em>.
          </p>
          <p>
            Polaris is built as a quiet journal that merges autonomous planning with execution. Because it interfaces directly with your workspace via the Model Context Protocol (MCP), it verifies what you build rather than making you type status updates manually.
          </p>
          <p>
            We don't celebrate perfect weeks. We celebrate the decision to keep going.
          </p>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="mx-auto max-w-5xl px-6 py-20 scroll-mt-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-ink">Questions</h2>
          <p className="mt-3 text-muted-foreground">The ones we get asked most.</p>
        </div>

        <div className="space-y-3">
          {[
            {
              q: "What makes Polaris different from simple todo apps?",
              a: "Standard todo apps require manual entries. Polaris is agentic: you input a grand vision, and the AI designs the goal hierarchy, milestones, and habits. With local Model Context Protocol (MCP) server hooks, it can verify when you complete tasks inside your codebase.",
            },
            {
              q: "How does the local workspace MCP security work?",
              a: "Polaris features a secure local daemon. When the AI orchestrator plans actions (such as configuring files or analyzing data), it sends requests to your local MCP server. Every execution runs with your explicit authorization inside designated workspaces.",
            },
            {
              q: "What does the Motivation Tone do?",
              a: "You can choose between Gentle nudges, Direct metrics, or Aggressive tones. In Aggressive mode, Polaris detects excuse patterns (like 'I don't have time') and triggers humorously strict LLM prompts to get you back on track.",
            },
            {
              q: "Where is my waitlist position stored?",
              a: "Your waitlist reservation is securely updated in our server database. Your unique position is generated instantly, allowing you to invite friends to move up the queue.",
            },
            {
              q: "When is it launching?",
              a: "We're finalising the private beta now. Join the waitlist and you'll be among the first to get access. Invites are rolling out next month.",
            },
          ].map((item, index) => (
            <div key={index} className="rounded-2xl border border-border/70 bg-card overflow-hidden">
              <button
                onClick={() => toggleFaq(index)}
                className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-muted/30 transition-colors"
              >
                <span className="font-semibold text-foreground">{item.q}</span>
                <span
                  className={`size-5 flex items-center justify-center text-ember transition-transform duration-300 shrink-0 ${faqOpen[index] ? "rotate-45" : ""}`}
                >
                  <Plus className="size-4" />
                </span>
              </button>
              <div
                className={`transition-all duration-300 ease-in-out ${faqOpen[index] ? "max-h-48 border-t border-border/40" : "max-h-0"} overflow-hidden`}
              >
                <p className="px-6 py-4 text-sm text-muted-foreground leading-relaxed">{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FOOTER CTA ── */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="p-10 md:p-14 text-center relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none" />
          <h2 className="text-3xl md:text-5xl font-display font-bold text-ink mb-4">
            Ready to find your <span className="italic text-ember">north star</span>?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Join the waitlist. Be first to track what actually matters to you.
          </p>
          <a
            href="#waitlist"
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-warm px-7 py-3 font-semibold text-primary-foreground hover:opacity-90 active:scale-[0.98] transition-all"
          >
            Join the Waitlist <ArrowRight className="size-4" />
          </a>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-border/50 bg-card/30 py-10">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-5 text-xs text-muted-foreground">
          <span className="font-display text-base font-bold italic text-foreground">Polaris</span>
          <div className="flex items-center gap-6">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#philosophy" className="hover:text-foreground transition-colors">Philosophy</a>
            <a href="#waitlist" className="hover:text-foreground transition-colors">Waitlist</a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors flex items-center gap-1"
            >
              Twitter <ExternalLink className="size-3" />
            </a>
          </div>
          <span>Copyright © 2026 Polaris Inc.</span>
        </div>
      </footer>
    </div>
  );
}
