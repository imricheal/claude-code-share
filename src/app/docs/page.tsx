"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Terminal,
  Brain,
  Sparkles,
  Users,
  Plug,
  Puzzle,
  Rewind,
  Rocket,
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  ArrowUp,
  BookOpen,
  FileText,
  Search,
  Sun,
  Moon,
} from "lucide-react";
import { docsModules, parseHash, buildHash, type DocModule } from "./docs-data";
import { MarkdownRenderer } from "@/components/docs/MarkdownRenderer";

/* ============================================================
   Icon Map
   ============================================================ */
const iconMap: Record<string, React.ElementType> = {
  terminal: Terminal,
  brain: Brain,
  sparkles: Sparkles,
  users: Users,
  plug: Plug,
  hook: Plug,
  puzzle: Puzzle,
  rewind: Rewind,
  rocket: Rocket,
  command: Terminal,
};

function ModuleIcon({ name, size = 16 }: { name: string; size?: number }) {
  const Icon = iconMap[name] || FileText;
  return <Icon className="inline-block" style={{ width: size, height: size }} />;
}

/* ============================================================
   主题切换
   ============================================================ */
function useTheme() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const saved = localStorage.getItem("docs-theme") as "dark" | "light" | null;
    if (saved) setTheme(saved);
  }, []);

  const toggle = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      localStorage.setItem("docs-theme", next);
      document.documentElement.setAttribute("data-theme", next);
      return next;
    });
  }, []);

  // Apply theme on mount
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, []);

  return { theme, toggle };
}

/* ============================================================
   搜索功能
   ============================================================ */
interface SearchMatch {
  module: DocModule;
  file: { slug: string; title: string; content: string };
  snippet: string;
  position: number;
}

function searchDocs(query: string): SearchMatch[] {
  if (!query.trim()) return [];
  const q = query.toLowerCase();
  const results: SearchMatch[] = [];

  for (const mod of docsModules) {
    for (const file of mod.files) {
      const content = file.content;
      const idx = content.toLowerCase().indexOf(q);
      if (idx === -1) continue;

      // Extract snippet: ±80 chars around match
      const start = Math.max(0, idx - 80);
      const end = Math.min(content.length, idx + q.length + 80);
      let snippet = content.slice(start, end).replace(/\n/g, " ").trim();
      if (start > 0) snippet = "…" + snippet;
      if (end < content.length) snippet = snippet + "…";

      results.push({
        module: mod,
        file,
        snippet,
        position: idx,
      });
    }
  }
  return results;
}

function highlightMatch(text: string, query: string): React.ReactNode {
  if (!query) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="text-white font-bold" style={{ background: "#00fff240" }}>{text.slice(idx, idx + query.length)}</mark>
      {text.slice(idx + query.length)}
    </>
  );
}

function SearchBar({
  onSelect,
  theme,
}: {
  onSelect: (mod: DocModule, slug: string, query: string) => void;
  theme: "dark" | "light";
}) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchMatch[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.trim()) {
      const found = searchDocs(query);
      setResults(found.slice(0, 10));
      setIsOpen(true);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, [query]);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={containerRef} className="relative px-2 pb-3">
      {/* 搜索框 */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5" style={{ color: "#666" }} />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.trim() && setIsOpen(true)}
          placeholder="搜索文档内容…"
          className="w-full pl-8 pr-3 py-2 rounded-lg text-sm font-mono outline-none transition-all"
          style={{
            background: "var(--docs-search-bg)",
            border: "1px solid var(--docs-search-border)",
            color: "var(--docs-search-text)",
          }}
        />
        {query && (
          <button
            onClick={() => { setQuery(""); setIsOpen(false); inputRef.current?.focus(); }}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" style={{ color: "var(--docs-text-muted)" }} />
          </button>
        )}
      </div>

      {/* 搜索结果下拉 */}
      <AnimatePresence>
        {isOpen && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="absolute left-2 right-2 top-full mt-1 rounded-xl overflow-hidden z-50"
            style={{
              background: "var(--docs-search-bg)",
              border: "1px solid var(--docs-search-border)",
              boxShadow: theme === "dark" ? "0 8px 32px rgba(0,0,0,0.5)" : "0 8px 32px rgba(0,0,0,0.12)",
              maxHeight: "320px",
              overflowY: "auto",
            }}
          >
            {results.map((r, i) => (
              <button
                key={`${r.module.id}-${r.file.slug}-${i}`}
                onClick={() => {
                  onSelect(r.module, r.file.slug, query);
                  setQuery("");
                  setIsOpen(false);
                }}
                className="w-full text-left px-3 py-2.5 border-b last:border-b-0 cursor-pointer transition-colors"
                style={{
                  borderColor: "var(--docs-border-light)",
                  background: i === 0 ? (theme === "dark" ? "rgba(0,255,242,0.05)" : "rgba(14,165,233,0.05)") : "transparent",
                }}
              >
                {/* 模块 + 文件名 */}
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono px-1.5 py-0.5 rounded" style={{ background: `${r.module.color}20`, color: r.module.color }}>
                    {r.module.title}
                  </span>
                  <span className="text-xs font-semibold" style={{ color: r.module.color }}>
                    {r.file.title}
                  </span>
                </div>
                {/* 匹配片段 */}
                <p className="text-xs font-mono leading-relaxed" style={{ color: "var(--docs-text-muted)" }}>
                  {highlightMatch(r.snippet, query)}
                </p>
              </button>
            ))}
          </motion.div>
        )}
        {isOpen && query.trim() && results.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute left-2 right-2 top-full mt-1 px-3 py-3 rounded-xl text-center text-xs font-mono"
            style={{ background: "var(--docs-search-bg)", border: "1px solid var(--docs-search-border)", color: "var(--docs-text-muted)" }}
          >
            未找到匹配内容
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================================================
   返回顶部按钮
   ============================================================ */
function BackToTop({ theme }: { theme: "dark" | "light" }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-mono shadow-lg transition-all cursor-pointer"
          style={{
            background: "var(--docs-back-top-bg)",
            border: "1px solid var(--docs-back-top-border)",
            color: "var(--docs-back-top-text)",
            boxShadow: theme === "dark" ? "0 0 20px rgba(0,255,242,0.15)" : "0 0 20px rgba(14,165,233,0.15)",
          }}
        >
          <ArrowUp className="w-4 h-4" /> 返回顶部
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* ============================================================
   活跃锚点追踪（滚动时高亮目录）
   ============================================================ */
function useActiveAnchor() {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const headings = document.querySelectorAll("h1[id], h2[id], h3[id]");
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-80px 0px -70% 0px", threshold: 0 }
    );

    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, []);

  return activeId;
}

/* ============================================================
   主页面组件
   ============================================================ */
export default function DocsPage() {
  const [activeModule, setActiveModule] = useState<DocModule>(docsModules[0]);
  const [activeSlug, setActiveSlug] = useState(docsModules[0].files[0].slug);
  const [expandedModules, setExpandedModules] = useState<Set<string>>(
    new Set([docsModules[0].id])
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState<"modules" | "files">("modules");
  const contentRef = useRef<HTMLDivElement>(null);
  const activeAnchor = useActiveAnchor();
  const [searchQuery, setSearchQuery] = useState("");
  const { theme, toggle } = useTheme();

  // 搜索结果选中后跳转到对应文档并高亮
  const handleSearchSelect = useCallback((mod: DocModule, slug: string, query: string) => {
    setActiveModule(mod);
    setActiveSlug(slug);
    setSearchQuery(query);
    window.location.hash = buildHash(mod.id, slug);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // 搜索后滚动到匹配内容并高亮
  useEffect(() => {
    if (!searchQuery) return;
    const q = searchQuery.toLowerCase();

    // 等待内容渲染
    const timer = setTimeout(() => {
      const article = document.querySelector("article");
      if (!article) return;

      // 高亮所有匹配
      const walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT);
      const nodesToHighlight: Array<{ node: Text; parent: Element }> = [];
      let node: Text | null;
      while ((node = walker.nextNode() as Text | null)) {
        if (node.textContent && node.textContent.toLowerCase().includes(q)) {
          const parent = node.parentElement;
          if (parent && parent.closest("pre,code")) continue;
          nodesToHighlight.push({ node, parent: parent! });
        }
      }

      // 第一个匹配：滚动到位置并高亮
      if (nodesToHighlight.length > 0) {
        const first = nodesToHighlight[0];
        (first.parent as HTMLElement).style.transition = "background 0.3s";
        first.parent.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(() => {
          highlightText(first.node, q);
        }, 300);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  function highlightText(textNode: Text, query: string) {
    const text = textNode.textContent || "";
    const idx = text.toLowerCase().indexOf(query.toLowerCase());
    if (idx === -1) return;

    const parent = textNode.parentElement;
    if (!parent) return;

    const before = document.createTextNode(text.slice(0, idx));
    const mark = document.createElement("mark");
    mark.style.cssText = "background:#00fff240;color:#fff;font-weight:bold;border-radius:2px;padding:0 2px;";
    mark.textContent = text.slice(idx, idx + query.length);
    const after = document.createTextNode(text.slice(idx + query.length));

    parent.replaceChild(after, textNode);
    parent.insertBefore(mark, after);
    parent.insertBefore(before, mark);
  }

  // 同步 URL hash
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const parsed = parseHash(hash);
      if (parsed) {
        const mod = docsModules.find((m) => m.id === parsed.moduleId);
        if (mod) {
          setActiveModule(mod);
          setActiveSlug(parsed.slug);
          setExpandedModules((prev) => new Set([...prev, mod.id]));
        }
      }
    }
  }, []);

  const navigateTo = useCallback((mod: DocModule, slug: string) => {
    setActiveModule(mod);
    setActiveSlug(slug);
    window.location.hash = buildHash(mod.id, slug);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const toggleModule = useCallback((moduleId: string) => {
    setExpandedModules((prev) => {
      const next = new Set(prev);
      if (next.has(moduleId)) next.delete(moduleId);
      else next.add(moduleId);
      return next;
    });
  }, []);

  const currentFile = activeModule.files.find((f) => f.slug === activeSlug) || activeModule.files[0];

  return (
    <div className="min-h-screen pt-16" style={{ background: "var(--docs-page-bg)", color: "var(--docs-text-body)" }}>
      {/* 移动端顶部栏 */}
      <div className="md:hidden fixed top-16 left-0 right-0 z-30 flex items-center" style={{ background: "var(--docs-mobile-header-bg)", borderBottom: "1px solid var(--docs-mobile-header-border)" }}>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="flex items-center gap-2 px-4 py-3 text-sm font-mono cursor-pointer"
          style={{ color: "var(--docs-text-active)" }}
        >
          {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          {sidebarOpen ? "关闭" : "目录"}
        </button>
        <div className="flex-1 text-center text-sm font-mono truncate px-2" style={{ color: "var(--docs-mobile-title)" }}>
          {activeModule.title} {activeModule.subtitle} · {currentFile?.title}
        </div>
      </div>

      {/* ===== 左栏：模块 + 文件列表 ===== */}
      <aside
        className={`
          fixed top-16 left-0 h-[calc(100vh-4rem)] z-20 overflow-y-auto
          transition-transform duration-300 ease-in-out
          md:translate-x-0
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
        style={{ width: "280px", background: "var(--docs-sidebar-bg)", borderRight: "1px solid var(--docs-sidebar-border)" }}
      >
        {/* Logo / 标题区 */}
        <div className="sticky top-0 z-10 px-4 py-5" style={{ background: "var(--docs-sidebar-header-bg)", borderBottom: "1px solid var(--docs-sidebar-header-border)" }}>
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4" style={{ color: "var(--docs-text-muted)" }} />
            <span className="text-sm font-mono font-semibold tracking-widest uppercase" style={{ color: "var(--docs-text-logo)" }}>文档中心</span>
          </div>
          <p className="text-xs font-mono mt-2 leading-relaxed" style={{ color: "var(--docs-text-subtitle)" }}>
            Claude Code 中文文档 · 10 大模块
          </p>
        </div>

        {/* 搜索栏 */}
        <SearchBar onSelect={handleSearchSelect} theme={theme} />

        {/* 模块列表 */}
        <nav className="p-2">
          {docsModules.map((mod) => {
            const isActive = activeModule.id === mod.id;
            const isExpanded = expandedModules.has(mod.id);
            const Icon = iconMap[mod.icon] || FileText;

            return (
              <div key={mod.id} className="mb-1">
                {/* 模块标题行 */}
                <button
                  onClick={() => {
                    toggleModule(mod.id);
                    if (!isExpanded) navigateTo(mod, mod.files[0].slug);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left transition-all cursor-pointer"
                  style={{
                    background: isActive ? `${mod.color}12` : "transparent",
                    color: isActive ? mod.color : "var(--docs-text-muted)",
                  }}
                >
                  <span className="flex-shrink-0"><Icon className="w-4 h-4" /></span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono opacity-70">{mod.title}</span>
                      <span className="text-sm font-bold truncate" style={{ color: isActive ? mod.color : "var(--docs-text-body)" }}>{mod.subtitle}</span>
                    </div>
                  </div>
                  <ChevronDown
                    className="w-3.5 h-3.5 flex-shrink-0 transition-transform"
                    style={{ transform: isExpanded ? "rotate(0deg)" : "rotate(-90deg)", color: "var(--docs-text-chevron)" }}
                  />
                </button>

                {/* 文件列表（展开时） */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="ml-5 pl-3 my-1 space-y-0.5" style={{ borderLeft: `1px solid ${mod.color}25` }}>
                        {mod.files.map((file) => {
                          const isFileActive = isActive && activeSlug === file.slug;
                          return (
                            <button
                              key={file.slug}
                              onClick={() => navigateTo(mod, file.slug)}
                              className="w-full flex items-center gap-2 px-3 py-1.5 rounded-md text-left text-sm font-medium transition-all cursor-pointer"
                              style={{
                                background: isFileActive ? `${mod.color}15` : "transparent",
                                color: isFileActive ? mod.color : "var(--docs-text-body)",
                              }}
                            >
                              <FileText className="w-3.5 h-3.5 flex-shrink-0 opacity-70" />
                              <span className="truncate">{file.title}</span>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>
      </aside>

      {/* 遮罩层（移动端点击关闭侧边栏） */}
      {sidebarOpen && (
        <div
          className="md:hidden fixed inset-0 z-10"
          style={{ background: "var(--docs-overlay)" }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ===== 主内容区 ===== */}
      <div className="md:ml-[280px] min-h-[calc(100vh-4rem)]">
        {/* 面包屑 */}
        <div className="sticky top-0 z-10 flex items-center gap-2 px-6 py-3 text-xs font-mono" style={{ background: "var(--docs-breadcrumb-bg)", backdropFilter: "blur(8px)", borderBottom: "1px solid var(--docs-breadcrumb-border)" }}>
          <span style={{ color: "var(--docs-breadcrumb-text)" }}>{activeModule.title} {activeModule.subtitle}</span>
          <ChevronRight className="w-3 h-3" style={{ color: "var(--docs-breadcrumb-sep)" }} />
          <span style={{ color: activeModule.color }}>{currentFile?.title}</span>
          <div className="flex-1" />
          <button
            onClick={toggle}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono cursor-pointer transition-all"
            style={{
              background: "var(--docs-toggle-bg)",
              border: "1px solid var(--docs-toggle-border)",
              color: "var(--docs-toggle-text)",
            }}
            title={theme === "dark" ? "切换亮色模式" : "切换暗色模式"}
          >
            <motion.div
              key={theme}
              initial={{ rotate: -30, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-1.5"
            >
              {theme === "dark" ? (
                <>
                  <Sun className="w-3.5 h-3.5" />
                  <span>亮色</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" />
                  <span>暗色</span>
                </>
              )}
            </motion.div>
          </button>
        </div>

        {/* 正文 */}
        <article
          ref={contentRef}
          className="px-6 md:px-12 py-8 max-w-4xl mx-auto"
        >
          <MarkdownRenderer content={currentFile?.content || ""} />
        </article>

        {/* 底部导航 */}
        <div className="px-6 md:px-12 py-8 max-w-4xl mx-auto">
          <div className="flex items-center justify-between pt-8" style={{ borderTop: "1px solid var(--docs-border)" }}>
            {/* 上一页 */}
            {(() => {
              const allFiles = docsModules.flatMap((m) => m.files.map((f) => ({ mod: m, file: f })));
              const idx = allFiles.findIndex((af) => af.mod.id === activeModule.id && af.file.slug === activeSlug);
              const prev = idx > 0 ? allFiles[idx - 1] : null;
              if (!prev) return <div />;
              return (
                <button
                  onClick={() => navigateTo(prev.mod, prev.file.slug)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-mono transition-all cursor-pointer"
                  style={{ background: "var(--docs-prev-bg)", border: "1px solid var(--docs-prev-border)", color: "var(--docs-prev-text)" }}
                >
                  <ChevronRight className="w-4 h-4 rotate-180" />
                  <div className="text-left">
                    <div className="text-xs opacity-50">上一页</div>
                    <div className="text-xs" style={{ color: "var(--docs-prev-subtext)" }}>{prev.file.title}</div>
                  </div>
                </button>
              );
            })()}

            {/* 下一页 */}
            {(() => {
              const allFiles = docsModules.flatMap((m) => m.files.map((f) => ({ mod: m, file: f })));
              const idx = allFiles.findIndex((af) => af.mod.id === activeModule.id && af.file.slug === activeSlug);
              const next = idx < allFiles.length - 1 ? allFiles[idx + 1] : null;
              if (!next) return <div />;
              return (
                <button
                  onClick={() => navigateTo(next.mod, next.file.slug)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-mono transition-all cursor-pointer"
                  style={{ background: "var(--docs-prev-bg)", border: `1px solid ${next.mod.color}40`, color: next.mod.color }}
                >
                  <div className="text-right">
                    <div className="text-xs opacity-50">下一页</div>
                    <div className="text-xs">{next.file.title}</div>
                  </div>
                  <ChevronRight className="w-4 h-4" />
                </button>
              );
            })()}
          </div>
        </div>

        {/* 页脚 */}
        <div className="text-center pb-12 pt-4">
          <p className="text-xs font-mono" style={{ color: "var(--docs-footer-text)" }}>
            Claude Code 中文文档
          </p>
        </div>
      </div>

      <BackToTop theme={theme} />
    </div>
  );
}
