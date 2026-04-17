"use client";

import { useState, useEffect, useRef, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy, ExternalLink, ChevronRight } from "lucide-react";

/* ============================================================
   工具函数：生成 Heading ID（用于锚点跳转）
   ============================================================ */
function toAnchor(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/* ============================================================
   代码块复制按钮组件
   ============================================================ */
function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-mono transition-all"
      style={{
        background: copied ? "var(--docs-copy-btn-success-bg)" : "var(--docs-copy-btn-bg)",
        color: copied ? "var(--docs-copy-btn-success-text)" : "var(--docs-copy-btn-text)",
        border: `1px solid ${copied ? "var(--docs-copy-btn-success-border)" : "var(--docs-copy-btn-border)"}`,
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="check"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            className="flex items-center gap-1"
          >
            <Check className="w-3 h-3" /> 已复制
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            className="flex items-center gap-1"
          >
            <Copy className="w-3 h-3" /> 复制
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

/* ============================================================
   代码块行号渲染
   ============================================================ */
function CodeBlock({
  code,
  language,
}: {
  code: string;
  language: string;
}) {
  const langMap: Record<string, string> = {
    bash: "bash",
    sh: "bash",
    zsh: "bash",
    json: "json",
    js: "javascript",
    javascript: "javascript",
    ts: "typescript",
    typescript: "typescript",
    tsx: "tsx",
    jsx: "jsx",
    python: "python",
    py: "python",
    yaml: "yaml",
    yml: "yaml",
    md: "markdown",
    markdown: "markdown",
    mermaid: "mermaid",
    text: "text",
    xml: "xml",
    sql: "sql",
    go: "go",
    rust: "rust",
  };

  const isMermaid = language === "mermaid";
  const [mermaidSvg, setMermaidSvg] = useState<string | null>(null);
  const [mermaidError, setMermaidError] = useState(false);
  const mermaidRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isMermaid) return;

    let cancelled = false;

    async function renderMermaid() {
      try {
        const mermaid = (await import("mermaid")).default;
        const theme = document.documentElement.getAttribute("data-theme") || "dark";
        const isDark = theme !== "light";

        mermaid.initialize({
          startOnLoad: false,
          theme: isDark ? "dark" : "base",
          themeVariables: isDark ? {
            primaryColor: "#1e1e2e",
            primaryTextColor: "#cdd6f4",
            primaryBorderColor: "#585b70",
            lineColor: "#7f849c",
            secondaryColor: "#313244",
            tertiaryColor: "#11111b",
            background: "#1e1e2e",
            mainBkg: "#1e1e2e",
            nodeBorder: "#585b70",
            clusterBkg: "#313244",
            titleColor: "#cdd6f4",
            edgeLabelBackground: "#1e1e2e",
          } : {
            primaryColor: "#e0f2fe",
            primaryTextColor: "#0c4a6e",
            primaryBorderColor: "#0ea5e9",
            lineColor: "#64748b",
            secondaryColor: "#f0f9ff",
            tertiaryColor: "#f8fafc",
            background: "#f8fafc",
            mainBkg: "#e0f2fe",
            nodeBorder: "#0ea5e9",
            clusterBkg: "#f0f9ff",
            titleColor: "#0c4a6e",
            edgeLabelBackground: "#e0f2fe",
          },
        });

        const id = `mermaid-${Math.random().toString(36).slice(2)}`;
        const { svg } = await mermaid.render(id, code.trim());
        if (!cancelled) {
          setMermaidSvg(svg);
          setMermaidError(false);
        }
      } catch {
        if (!cancelled) setMermaidError(true);
      }
    }

    renderMermaid();

    return () => {
      cancelled = true;
    };
  }, [isMermaid, code]);

  // 普通代码块
  if (!isMermaid) {
    const lines = code.trimEnd().split("\n");
    return (
      <div className="relative group my-5 rounded-xl overflow-hidden" style={{ border: "1px solid var(--docs-codeblock-border)" }}>
        {/* 代码块头部 */}
        <div className="flex items-center justify-between px-4 py-2.5" style={{ background: "var(--docs-codeblock-header-bg)", borderBottom: "1px solid var(--docs-codeblock-border)" }}>
          <span className="text-xs font-mono" style={{ color: "var(--docs-codeblock-lang-text)" }}>{language || "code"}</span>
          <CopyButton code={code} />
        </div>
        {/* 代码内容 */}
        <div className="overflow-x-auto p-4" style={{ background: "var(--docs-codeblock-bg)", maxHeight: "480px" }}>
          <pre className="font-mono text-sm leading-relaxed" style={{ color: "var(--docs-codeblock-text)" }}>
            {lines.map((line, i) => (
              <div key={i} className="flex">
                <span className="select-none pr-4 opacity-30" style={{ minWidth: "2.5rem", textAlign: "right" }}>{i + 1}</span>
                <span style={{ whiteSpace: "pre" }}>{line || " "}</span>
              </div>
            ))}
          </pre>
        </div>
      </div>
    );
  }

  // Mermaid 图
  if (mermaidError) {
    return (
      <div className="my-5 p-4 rounded-xl text-sm font-mono" style={{ background: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.2)", color: "#f87171" }}>
        Mermaid 图表渲染失败，请检查语法
      </div>
    );
  }

  if (!mermaidSvg) {
    return (
      <div className="my-5 p-8 rounded-xl flex items-center justify-center" style={{ background: "var(--docs-codeblock-header-bg)", border: "1px solid var(--docs-codeblock-border)" }}>
        <span className="text-sm font-mono animate-pulse" style={{ color: "var(--docs-codeblock-lang-text)" }}>正在渲染图表...</span>
      </div>
    );
  }

  return (
    <div className="relative group my-5 rounded-xl overflow-hidden" style={{ border: "1px solid var(--docs-codeblock-border)" }}>
      <div className="flex items-center px-4 py-2.5" style={{ background: "var(--docs-codeblock-header-bg)", borderBottom: "1px solid var(--docs-codeblock-border)" }}>
        <span className="text-xs font-mono" style={{ color: "var(--docs-codeblock-lang-text)" }}>mermaid diagram</span>
      </div>
      <div
        className="overflow-x-auto p-6 flex justify-center"
        style={{ background: "var(--docs-codeblock-bg)" }}
        dangerouslySetInnerHTML={{ __html: mermaidSvg }}
        ref={mermaidRef}
      />
    </div>
  );
}

/* ============================================================
   表格组件
   ============================================================ */
function Table({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="my-6 overflow-x-auto rounded-xl" style={{ border: "1px solid var(--docs-codeblock-border)" }}>
      <table className="w-full text-sm font-mono">
        <thead>
          <tr style={{ background: "var(--docs-table-header-bg)", borderBottom: "1px solid var(--docs-codeblock-border)" }}>
            {headers.map((h, i) => (
              <th key={i} className="px-4 py-3 text-left font-semibold" style={{ color: "var(--docs-table-header-text)", borderRight: "1px solid var(--docs-table-row-border)" }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri} style={{ borderBottom: ri < rows.length - 1 ? "1px solid var(--docs-table-row-border)" : "none", background: ri % 2 === 0 ? "transparent" : "rgba(0,0,0,0.01)" }}>
              {row.map((cell, ci) => (
                <td key={ci} className="px-4 py-3" style={{ color: "var(--docs-table-cell-text)", borderRight: "1px solid var(--docs-table-row-border)" }}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ============================================================
   解析 Markdown 内容为 React 组件
   ============================================================ */
interface ParsedBlock {
  type: string;
  content: ReactNode;
  raw?: string;
}

function parseInline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let remaining = text;
  let keyIdx = 0;

  while (remaining) {
    // 代码片段 `code`
    const codeMatch = remaining.match(/^`([^`]+)`/);
    if (codeMatch) {
      parts.push(
        <code key={keyIdx++} className="px-1.5 py-0.5 rounded text-sm font-mono" style={{ background: "var(--docs-article-code-bg)", color: "var(--docs-article-code-text)" }}>
          {codeMatch[1]}
        </code>
      );
      remaining = remaining.slice(codeMatch[0].length);
      continue;
    }

    // 加粗 **text**
    const boldMatch = remaining.match(/^\*\*([^*]+)\*\*/);
    if (boldMatch) {
      parts.push(<strong key={keyIdx++} style={{ color: "var(--docs-article-bold)" }}>{boldMatch[1]}</strong>);
      remaining = remaining.slice(boldMatch[0].length);
      continue;
    }

    // 外部链接 [text](url)
    const linkMatch = remaining.match(/^\[([^\]]+)\]\(([^)]+)\)/);
    if (linkMatch) {
      parts.push(
        <a key={keyIdx++} href={linkMatch[2]} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 underline hover:opacity-80 transition-opacity" style={{ color: "var(--docs-article-link)" }}>
          {linkMatch[1]}<ExternalLink className="w-3 h-3 inline" />
        </a>
      );
      remaining = remaining.slice(linkMatch[0].length);
      continue;
    }

    // 普通文字（截取到下一个特殊字符之前）
    const nextSpecial = remaining.search(/[`*\[]/);
    if (nextSpecial === -1) {
      parts.push(remaining);
      break;
    } else if (nextSpecial === 0) {
      parts.push(remaining[0]);
      remaining = remaining.slice(1);
    } else {
      parts.push(remaining.slice(0, nextSpecial));
      remaining = remaining.slice(nextSpecial);
    }
  }

  return parts;
}

function parseMarkdown(content: string): ReactNode[] {
  const lines = content.split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let blockKey = 0;

  // 跳过文件开头的 logo 图片标签
  while (i < lines.length && lines[i].trim().startsWith("<picture")) i++;
  while (i < lines.length && lines[i].trim().startsWith("<img")) i++;
  while (i < lines.length && lines[i].trim() === "") i++;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    // 跳过 logo 行
    if (trimmed.startsWith("<picture") || trimmed.startsWith("<img")) { i++; continue; }

    // 空行
    if (trimmed === "") { i++; continue; }

    // H1
    if (trimmed.startsWith("# ")) {
      const text = trimmed.slice(2);
      const id = toAnchor(text);
      blocks.push(
        <h1 key={blockKey++} id={id} className="text-2xl font-bold font-mono mb-6 mt-10 first:mt-0" style={{ color: "var(--docs-article-h1)", borderBottom: "1px solid var(--docs-article-border)", paddingBottom: "0.5rem" }}>
          {parseInline(text)}
        </h1>
      );
      i++; continue;
    }

    // H2
    if (trimmed.startsWith("## ")) {
      const text = trimmed.slice(3);
      const id = toAnchor(text);
      blocks.push(
        <h2 key={blockKey++} id={id} className="text-xl font-semibold font-mono mb-4 mt-10 flex items-center gap-2" style={{ color: "var(--docs-article-h2)" }}>
          {parseInline(text)}
        </h2>
      );
      i++; continue;
    }

    // H3
    if (trimmed.startsWith("### ")) {
      const text = trimmed.slice(4);
      const id = toAnchor(text);
      blocks.push(
        <h3 key={blockKey++} id={id} className="text-base font-semibold font-mono mb-3 mt-8" style={{ color: "var(--docs-article-h3)" }}>
          {parseInline(text)}
        </h3>
      );
      i++; continue;
    }

    // H4
    if (trimmed.startsWith("#### ")) {
      const text = trimmed.slice(5);
      blocks.push(
        <h4 key={blockKey++} className="text-sm font-semibold font-mono mb-2 mt-6" style={{ color: "var(--docs-article-h4)" }}>
          {parseInline(text)}
        </h4>
      );
      i++; continue;
    }

    // 引用块 >
    if (trimmed.startsWith("> ")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        quoteLines.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push(
        <blockquote key={blockKey++} className="my-4 pl-4 py-3 rounded-r-lg" style={{ borderLeft: "3px solid var(--docs-article-blockquote-border)", background: "var(--docs-article-blockquote-bg)", color: "var(--docs-article-blockquote-text)" }}>
          {quoteLines.map((ql, qi) => (
            <p key={qi} className="text-sm mb-1 last:mb-0 font-mono">{parseInline(ql)}</p>
          ))}
        </blockquote>
      );
      continue;
    }

    // 代码块 ```
    if (trimmed.startsWith("```")) {
      const language = trimmed.slice(3).replace(/\{.*\}$/, "").trim() || "text";
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // 跳过结束 ```
      blocks.push(<CodeBlock key={blockKey++} code={codeLines.join("\n")} language={language} />);
      continue;
    }

    // 分割线 ---
    if (trimmed === "---") {
      blocks.push(<hr key={blockKey++} className="my-8 border-0 h-px" style={{ background: "linear-gradient(90deg, transparent, var(--docs-article-border), transparent)" }} />);
      i++; continue;
    }

    // 无序列表
    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      const listItems: string[] = [];
      while (i < lines.length && (lines[i].trim().startsWith("- ") || lines[i].trim().startsWith("* "))) {
        listItems.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push(
        <ul key={blockKey++} className="my-3 space-y-2 pl-5 list-none">
          {listItems.map((item, li) => (
            <li key={li} className="text-sm font-mono flex items-start gap-2" style={{ color: "var(--docs-article-body)" }}>
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "var(--docs-article-list-marker)" }} />
              <span>{parseInline(item)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // 有序列表
    if (/^\d+\. /.test(trimmed)) {
      const listItems: string[] = [];
      while (i < lines.length && /^\d+\. /.test(lines[i].trim())) {
        listItems.push(lines[i].trim().replace(/^\d+\. /, ""));
        i++;
      }
      blocks.push(
        <ol key={blockKey++} className="my-3 space-y-2 pl-5 list-decimal">
          {listItems.map((item, li) => (
            <li key={li} className="text-sm font-mono" style={{ color: "var(--docs-article-body)" }}>
              {parseInline(item)}
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // 表格
    if (trimmed.startsWith("| ")) {
      const tableRows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const row = lines[i].trim();
        // 跳过分隔行 |---|---|...
        if (!/^\|[\s-:]*\|$/.test(row)) {
          tableRows.push(
            row.split("|").slice(1, -1).map((cell) => cell.trim())
          );
        }
        i++;
      }
      if (tableRows.length >= 2) {
        const headers = tableRows[0];
        const dataRows = tableRows.slice(2); // 跳过表头和分隔行
        blocks.push(<Table key={blockKey++} headers={headers} rows={dataRows} />);
      }
      continue;
    }

    // 普通段落
    const paraLines: string[] = [];
    while (i < lines.length && lines[i].trim() !== "" && !lines[i].trim().startsWith("#") && !lines[i].trim().startsWith("```") && !lines[i].trim().startsWith("| ") && !lines[i].trim().startsWith("> ") && !lines[i].trim().startsWith("- ") && !lines[i].trim().startsWith("* ") && !/^\d+\. /.test(lines[i].trim()) && lines[i].trim() !== "---") {
      paraLines.push(lines[i]);
      i++;
    }
    if (paraLines.length > 0) {
      const text = paraLines.join(" ").trim();
      if (text) {
        blocks.push(
          <p key={blockKey++} className="my-3 text-sm font-mono leading-relaxed" style={{ color: "var(--docs-article-body)" }}>
            {parseInline(text)}
          </p>
        );
      }
    }
  }

  return blocks;
}

/* ============================================================
   主渲染器组件
   ============================================================ */
export function MarkdownRenderer({ content }: { content: string }) {
  const blocks = parseMarkdown(content);
  return <>{blocks}</>;
}
