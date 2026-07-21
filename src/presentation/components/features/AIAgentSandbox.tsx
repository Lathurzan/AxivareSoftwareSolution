"use client";

import React, { useState } from "react";
import { SectionHeading } from "@/presentation/components/ui/SectionHeading";
import { GlassCard } from "@/presentation/components/ui/GlassCard";
import { Button } from "@/presentation/components/ui/Button";
import { Badge } from "@/presentation/components/ui/Badge";
import { PRESET_AGENT_PROMPTS, generateSimulatedAgentResponse } from "@/infrastructure/services/aiAgentSimulator";
import { AIAgentResponse } from "@/domain/types";
import { Bot, Sparkles, Send, Terminal, ShieldCheck, CheckCircle2, Loader2, Code2, Cpu } from "lucide-react";

export const AIAgentSandbox: React.FC = () => {
  const [customQuery, setCustomQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [activeResponse, setActiveResponse] = useState<AIAgentResponse>(() =>
    generateSimulatedAgentResponse(PRESET_AGENT_PROMPTS[0].query)
  );

  const handleExecuteQuery = async (queryText: string) => {
    if (!queryText.trim()) return;
    setIsLoading(true);
    // Simulate real-time streaming calculation delay
    await new Promise((res) => setTimeout(res, 700));
    const response = generateSimulatedAgentResponse(queryText);
    setActiveResponse(response);
    setIsLoading(false);
  };

  return (
    <section id="ai-sandbox" className="py-20 relative z-10 border-t border-axivare-border/50 bg-axivare-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          pillText="Interactive Live Demonstration"
          title="AXIVARE Autonomous"
          gradientText="AI Agent Sandbox"
          description="Test our enterprise AI agent framework in real time. Select a preset query or ask a technical architecture question to see simulated agent reasoning, tool execution, and code outputs."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Preset Selector & Custom Prompt Input */}
          <div className="lg:col-span-5 space-y-6">
            <GlassCard variant="default">
              <h3 className="text-base font-bold text-white mb-3 flex items-center gap-2">
                <Bot className="w-5 h-5 text-axivare-accent" /> Select Enterprise Architecture Scenario
              </h3>

              <div className="space-y-2 mb-6">
                {PRESET_AGENT_PROMPTS.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => {
                      setCustomQuery(preset.query);
                      handleExecuteQuery(preset.query);
                    }}
                    className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-center justify-between ${
                      activeResponse.query === preset.query
                        ? "border-axivare-accent bg-axivare-primary/15 text-white font-semibold shadow-blue-glow"
                        : "border-axivare-border bg-axivare-surface/60 text-axivare-textSecondary hover:border-axivare-border/80 hover:text-white"
                    }`}
                  >
                    <span>{preset.label}</span>
                    <Sparkles className="w-3.5 h-3.5 text-axivare-accent shrink-0" />
                  </button>
                ))}
              </div>

              {/* Custom Prompt Input */}
              <div className="space-y-2 pt-4 border-t border-axivare-border">
                <label className="block text-xs font-mono uppercase tracking-wider text-axivare-muted">
                  Or Type Custom Technical Requirements
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customQuery}
                    onChange={(e) => setCustomQuery(e.target.value)}
                    placeholder="e.g. Architect a sub-second recommendation engine..."
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-axivare-surface border border-axivare-border text-white text-xs placeholder-axivare-muted focus:outline-none focus:border-axivare-accent"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleExecuteQuery(customQuery);
                    }}
                  />
                  <Button
                    variant="glow"
                    size="sm"
                    isLoading={isLoading}
                    onClick={() => handleExecuteQuery(customQuery)}
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </GlassCard>

            <div className="p-4 rounded-xl bg-axivare-card/50 border border-axivare-border text-xs text-axivare-muted space-y-2">
              <div className="flex items-center gap-2 text-axivare-accent font-semibold">
                <ShieldCheck className="w-4 h-4 text-axivare-success" /> Built-In AI Safety Guardrails
              </div>
              <p>
                All AXIVARE AI Agent executions pass through deterministic input/output validation layers, PII anonymizers, and strict Zod schema proxies before tool execution.
              </p>
            </div>
          </div>

          {/* Right Column: Dynamic Agent Terminal Output */}
          <div className="lg:col-span-7">
            <GlassCard variant="glow" className="p-0 overflow-hidden">
              {/* Terminal Window Top Control Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-axivare-surface border-b border-axivare-border">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs font-mono text-axivare-muted ml-2 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-axivare-accent" /> axivare-agent-swarm.output
                  </span>
                </div>
                <Badge variant="success" size="sm">
                  Agent Ready
                </Badge>
              </div>

              {/* Terminal Content Stream */}
              <div className="p-6 space-y-6 max-h-[550px] overflow-y-auto custom-scrollbar">
                {isLoading ? (
                  <div className="flex flex-col items-center justify-center py-16 space-y-3">
                    <Loader2 className="w-8 h-8 text-axivare-accent animate-spin" />
                    <p className="text-xs font-mono text-axivare-muted">
                      Synthesizing architecture graph & executing agentic reasoning loops...
                    </p>
                  </div>
                ) : (
                  <>
                    {/* User Query Echo */}
                    <div className="p-3 rounded-xl bg-axivare-surface/60 border border-axivare-border flex items-start gap-3">
                      <div className="p-1.5 rounded-lg bg-axivare-primary/20 text-axivare-accent">
                        <Cpu className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-[10px] font-mono uppercase text-axivare-muted">PROMPT RECEIVED</div>
                        <div className="text-xs font-bold text-white mt-0.5">{activeResponse.query}</div>
                      </div>
                    </div>

                    {/* Agent Thinking Steps */}
                    <div className="space-y-2">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-axivare-accent font-semibold flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5" /> REASONING TRAJECTORY
                      </div>
                      <div className="space-y-1.5 pl-2 border-l-2 border-axivare-accent/40">
                        {activeResponse.thinkingProcess.map((step, idx) => (
                          <div key={idx} className="text-xs text-axivare-textSecondary flex items-start gap-2">
                            <span className="text-[10px] font-mono text-axivare-accent font-bold">[{idx + 1}]</span>
                            <span>{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Executive Summary */}
                    <div className="p-4 rounded-xl bg-axivare-primary/10 border border-axivare-primary/30 space-y-2">
                      <div className="text-xs font-bold text-white flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-axivare-accent" /> Solution Recommendation
                      </div>
                      <p className="text-xs text-axivare-textSecondary leading-relaxed">
                        {activeResponse.summary}
                      </p>
                    </div>

                    {/* Code Snippet Output */}
                    {activeResponse.codeSnippet && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs font-mono text-axivare-muted">
                          <span className="flex items-center gap-1">
                            <Code2 className="w-3.5 h-3.5 text-axivare-accent" /> GENERATED ARCHITECTURE CONTRACT
                          </span>
                          <span className="uppercase text-[10px]">{activeResponse.codeSnippet.language}</span>
                        </div>
                        <pre className="p-4 rounded-xl bg-[#020817] border border-axivare-border overflow-x-auto text-[11px] font-mono text-sky-200 leading-relaxed custom-scrollbar">
                          <code>{activeResponse.codeSnippet.code}</code>
                        </pre>
                      </div>
                    )}

                    {/* Security Guarantees */}
                    <div className="space-y-2">
                      <div className="text-[10px] font-mono uppercase text-axivare-muted">SECURITY & COMPLIANCE CONTROLS</div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {activeResponse.securityConsiderations.map((sec, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-axivare-muted">
                            <ShieldCheck className="w-3.5 h-3.5 text-axivare-success shrink-0" />
                            <span>{sec}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
};
