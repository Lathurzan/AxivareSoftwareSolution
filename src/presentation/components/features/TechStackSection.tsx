"use client";

import React, { useState } from "react";
import { getTechItems, TOPOLOGY_NODES } from "@/infrastructure/repositories/techStackRepository";
import { SectionHeading } from "@/presentation/components/ui/SectionHeading";
import { Tabs } from "@/presentation/components/ui/Tabs";
import { GlassCard } from "@/presentation/components/ui/GlassCard";
import { Badge } from "@/presentation/components/ui/Badge";
import { motion } from "framer-motion";
import {
  Flame,
  GitBranch,
  Database,
  Cpu,
  Code2,
  Terminal,
  Boxes,
  Cloud,
  Globe,
  Smartphone,
  Server,
  Lock,
  CheckCircle2,
  Network,
} from "lucide-react";

const TECH_ICON_MAP: Record<string, React.ReactNode> = {
  Flame: <Flame className="w-5 h-5 text-orange-400" />,
  GitBranch: <GitBranch className="w-5 h-5 text-axivare-accent" />,
  Database: <Database className="w-5 h-5 text-emerald-400" />,
  Cpu: <Cpu className="w-5 h-5 text-sky-400" />,
  Code2: <Code2 className="w-5 h-5 text-blue-400" />,
  Terminal: <Terminal className="w-5 h-5 text-yellow-400" />,
  Boxes: <Boxes className="w-5 h-5 text-purple-400" />,
  Cloud: <Cloud className="w-5 h-5 text-sky-300" />,
  Globe: <Globe className="w-5 h-5 text-blue-300" />,
  Smartphone: <Smartphone className="w-5 h-5 text-cyan-300" />,
  Server: <Server className="w-5 h-5 text-indigo-400" />,
  Lock: <Lock className="w-5 h-5 text-emerald-300" />,
};

export const TechStackSection: React.FC = () => {
  const allTech = getTechItems();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const categories = [
    { id: "All", label: "All Technologies", count: allTech.length },
    { id: "AI & ML", label: "AI & ML Frameworks" },
    { id: "Backend & APIs", label: "Backend & Microservices" },
    { id: "Cloud & DevOps", label: "Cloud & DevOps" },
    { id: "Frontend & Mobile", label: "Frontend & Mobile" },
    { id: "Databases & Storage", label: "Databases & Vector Stores" },
    { id: "Security & Governance", label: "Security & Compliance" },
  ];

  const filteredTech =
    activeCategory === "All"
      ? allTech
      : allTech.filter((t) => t.category === activeCategory);

  return (
    <section id="tech-stack" className="py-20 relative z-10 border-t border-axivare-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          pillText="Architectural Foundation"
          title="Enterprise Technology Matrix &"
          gradientText="Topology"
          description="We exclusively leverage high-velocity, production-tested open source frameworks and enterprise cloud tools configured with zero technical debt."
        />

        {/* Interactive Architecture Topology Diagram */}
        <div className="mb-16">
          <GlassCard variant="glow" className="p-6">
            <div className="flex items-center justify-between pb-4 border-b border-axivare-border mb-6">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Network className="w-5 h-5 text-axivare-accent" /> Enterprise Microservices & AI Topology Graph
                </h3>
                <p className="text-xs text-axivare-muted">
                  Hover over nodes to trace request routing, security proxies, and data flow.
                </p>
              </div>
              <Badge variant="blue">Zero-Trust mTLS Mesh</Badge>
            </div>

            {/* Visual Node Network */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
              {TOPOLOGY_NODES.map((node) => {
                const isHovered = hoveredNode === node.id;
                const isConnected =
                  hoveredNode &&
                  TOPOLOGY_NODES.find((n) => n.id === hoveredNode)?.connections.includes(node.id);

                return (
                  <motion.div
                    key={node.id}
                    onMouseEnter={() => setHoveredNode(node.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    whileHover={{ scale: 1.04 }}
                    className={`p-4 rounded-xl border transition-all cursor-pointer relative z-10 ${
                      isHovered || isConnected
                        ? "border-axivare-accent bg-axivare-primary/20 shadow-blue-glow"
                        : "border-axivare-border bg-axivare-surface/70"
                    }`}
                  >
                    <div className="text-[10px] font-mono uppercase text-axivare-accent mb-1 font-semibold">
                      {node.type}
                    </div>
                    <h4 className="text-sm font-bold text-white">{node.label}</h4>
                    <p className="text-xs text-axivare-muted mt-1">{node.sublabel}</p>

                    {(isHovered || isConnected) && (
                      <div className="mt-3 pt-2 border-t border-axivare-border flex items-center gap-1 text-[10px] text-emerald-400 font-mono">
                        <CheckCircle2 className="w-3 h-3" /> Active Connection
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </GlassCard>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex justify-center mb-10">
          <Tabs
            tabs={categories}
            activeTab={activeCategory}
            onChange={(id) => setActiveCategory(id)}
          />
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTech.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <GlassCard variant="default" className="h-full flex flex-col justify-between hover:border-axivare-primary/50 transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2.5 rounded-xl bg-axivare-surface border border-axivare-border">
                      {TECH_ICON_MAP[item.iconName] || <Cpu className="w-5 h-5 text-axivare-accent" />}
                    </div>
                    <Badge variant={item.level === "Core Capability" ? "blue" : "outline"}>
                      {item.level}
                    </Badge>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-1">{item.name}</h3>
                  <p className="text-xs text-axivare-textSecondary leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-axivare-border/50">
                  <div className="text-[10px] font-mono uppercase text-axivare-muted mb-1.5 font-semibold">
                    Enterprise Use Cases
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {item.useCases.map((uc) => (
                      <span key={uc} className="px-2 py-0.5 rounded text-[10px] bg-axivare-surface border border-axivare-border text-axivare-textSecondary">
                        {uc}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
