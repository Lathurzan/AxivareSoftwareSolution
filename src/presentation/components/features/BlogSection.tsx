"use client";

import React, { useState } from "react";
import { getBlogPosts } from "@/infrastructure/repositories/blogRepository";
import { BlogPost } from "@/domain/types";
import { SectionHeading } from "@/presentation/components/ui/SectionHeading";
import { GlassCard } from "@/presentation/components/ui/GlassCard";
import { Badge } from "@/presentation/components/ui/Badge";
import { Modal } from "@/presentation/components/ui/Modal";
import { Tabs } from "@/presentation/components/ui/Tabs";
import { motion } from "framer-motion";
import { BookOpen, Clock, User, ArrowRight, Search, Tag } from "lucide-react";

export const BlogSection: React.FC = () => {
  const posts = getBlogPosts();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const categoryTabs = [
    { id: "All", label: "All Papers & Insights", count: posts.length },
    { id: "AI Architecture", label: "AI Architecture" },
    { id: "Security & DevSecOps", label: "Security & DevSecOps" },
    { id: "Cloud Engineering", label: "Cloud Engineering" },
  ];

  const filteredPosts = posts.filter((p) => {
    const matchesCat = activeCategory === "All" || p.category === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <section id="insights" className="py-20 relative z-10 border-t border-axivare-border/50 bg-axivare-surface/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          pillText="Technical Insights & Research"
          title="Engineering Papers &"
          gradientText="Architecture Blueprints"
          description="Deep-dive articles written by AXIVARE software architects and AI researchers on production AI agent swarms, zero-trust cloud security, and vector databases."
        />

        {/* Search & Category Filter Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          <Tabs
            tabs={categoryTabs}
            activeTab={activeCategory}
            onChange={(id) => setActiveCategory(id)}
          />

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-axivare-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search engineering papers..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-axivare-surface border border-axivare-border text-white text-xs placeholder-axivare-muted focus:outline-none focus:border-axivare-accent"
            />
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <GlassCard
                variant="interactive"
                className="h-full flex flex-col justify-between group"
                onClick={() => setSelectedPost(post)}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="blue">{post.category}</Badge>
                    <span className="text-[10px] font-mono text-axivare-muted flex items-center gap-1">
                      <Clock className="w-3 h-3 text-axivare-accent" /> {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-axivare-accent transition-colors mb-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-axivare-textSecondary leading-relaxed mb-4">
                    {post.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-axivare-border/60 space-y-3">
                  <div className="flex items-center justify-between text-xs text-axivare-muted">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-axivare-primary/30 border border-axivare-accent flex items-center justify-center text-[10px] text-white font-bold">
                        <User className="w-3 h-3 text-axivare-accent" />
                      </div>
                      <span className="text-white font-medium">{post.author.name}</span>
                    </div>
                    <span>{post.publishedAt}</span>
                  </div>

                  <div className="flex items-center justify-between text-xs font-semibold text-axivare-accent group-hover:translate-x-1 transition-transform">
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedPost && (
        <Modal
          isOpen={!!selectedPost}
          onClose={() => setSelectedPost(null)}
          title={selectedPost.title}
          subtitle={`By ${selectedPost.author.name} (${selectedPost.author.role}) | ${selectedPost.publishedAt}`}
          maxWidth="4xl"
        >
          <div className="space-y-6 text-sm text-axivare-textSecondary leading-relaxed">
            <div className="flex items-center gap-2">
              <Badge variant="blue">{selectedPost.category}</Badge>
              <Badge variant="outline">{selectedPost.readTime}</Badge>
            </div>

            <p className="text-base text-white font-semibold italic border-l-2 border-axivare-accent pl-4">
              &ldquo;{selectedPost.summary}&rdquo;
            </p>

            <div className="prose prose-invert max-w-none space-y-4 pt-4 border-t border-axivare-border">
              {selectedPost.contentMarkdown.split("\n\n").map((para, i) => {
                if (para.startsWith("# ")) {
                  return <h2 key={i} className="text-xl font-bold text-white mt-6">{para.replace("# ", "")}</h2>;
                }
                if (para.startsWith("## ")) {
                  return <h3 key={i} className="text-lg font-bold text-white mt-4">{para.replace("## ", "")}</h3>;
                }
                if (para.startsWith("```")) {
                  return (
                    <pre key={i} className="p-4 rounded-xl bg-[#020817] border border-axivare-border font-mono text-xs text-sky-200 overflow-x-auto my-4 custom-scrollbar">
                      <code>{para.replace(/```[a-z]*/g, "").trim()}</code>
                    </pre>
                  );
                }
                return <p key={i}>{para}</p>;
              })}
            </div>

            <div className="pt-4 border-t border-axivare-border flex items-center gap-2">
              <Tag className="w-4 h-4 text-axivare-accent" />
              {selectedPost.tags.map((t) => (
                <span key={t} className="px-2 py-0.5 rounded text-xs bg-axivare-surface border border-axivare-border text-axivare-muted">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};
