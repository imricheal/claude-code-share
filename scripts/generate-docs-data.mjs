/**
 * 预生成脚本：将所有 markdown 文件内容生成为 TypeScript 字符串
 * 运行方式: node scripts/generate-docs-data.mjs
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PROJECT_ROOT = path.join(__dirname, "..");
const CONTENT_DIR = path.join(PROJECT_ROOT, "src/app/docs/content");
const OUTPUT_FILE = path.join(PROJECT_ROOT, "src/app/docs/docs-data.gen.ts");

const moduleFileMap = {
  "01-slash-commands": [
    { slug: "README", title: "快速入门" },
    { slug: "optimize", title: "代码优化 /optimize" },
    { slug: "pr", title: "PR 准备 /pr" },
    { slug: "commit", title: "Git Commit /commit" },
    { slug: "push-all", title: "暂存提交推送 /push-all" },
    { slug: "doc-refactor", title: "文档重构 /doc-refactor" },
    { slug: "setup-ci-cd", title: "CI/CD 搭建 /setup-ci-cd" },
    { slug: "unit-test-expand", title: "测试扩展 /unit-test-expand" },
    { slug: "generate-api-docs", title: "API 文档生成" },
  ],
  "02-memory": [
    { slug: "README", title: "快速入门" },
    { slug: "project-CLAUDE", title: "项目记忆模板" },
    { slug: "personal-CLAUDE", title: "个人记忆模板" },
    { slug: "directory-api-CLAUDE", title: "目录级记忆模板" },
  ],
  "03-skills": [{ slug: "README", title: "快速入门" }],
  "04-subagents": [
    { slug: "README", title: "快速入门" },
    { slug: "code-reviewer", title: "代码审查者" },
    { slug: "clean-code-reviewer", title: "Clean Code 审查" },
    { slug: "test-engineer", title: "测试工程师" },
    { slug: "debugger", title: "调试专家" },
    { slug: "documentation-writer", title: "文档编写者" },
    { slug: "secure-reviewer", title: "安全审查者" },
    { slug: "implementation-agent", title: "实现代理" },
    { slug: "data-scientist", title: "数据科学家" },
  ],
  "05-mcp": [{ slug: "README", title: "快速入门" }],
  "06-hooks": [{ slug: "README", title: "快速入门" }],
  "07-plugins": [{ slug: "README", title: "快速入门" }],
  "08-checkpoints": [
    { slug: "README", title: "快速入门" },
    { slug: "checkpoint-examples", title: "实战示例" },
  ],
  "09-advanced-features": [
    { slug: "README", title: "快速入门" },
    { slug: "planning-mode-examples", title: "规划模式示例" },
  ],
  "10-cli": [{ slug: "README", title: "快速入门" }],
};

const moduleMeta = [
  { id: "slash-commands", title: "01", subtitle: "斜杠命令", icon: "terminal", color: "#00fff2", description: "55+ 内置命令和自定义斜杠命令，掌控 Claude Code 的所有交互方式" },
  { id: "memory", title: "02", subtitle: "记忆系统", icon: "brain", color: "#4ade80", description: "跨会话持久上下文，让 Claude 记住项目规范和个人偏好" },
  { id: "skills", title: "03", subtitle: "Agent Skills", icon: "sparkles", color: "#a78bfa", description: "可自动触发的能力包，把脚本、模板和规范打包复用" },
  { id: "subagents", title: "04", subtitle: "子代理", icon: "users", color: "#f472b6", description: "隔离上下文的专门化 AI 助手，适合并行和委派复杂任务" },
  { id: "mcp", title: "05", subtitle: "MCP 协议", icon: "plug", color: "#fb923c", description: "Model Context Protocol 标准，连接 GitHub、数据库、文件系统等待" },
  { id: "hooks", title: "06", subtitle: "Hooks 钩子", icon: "plug", color: "#38bdf8", description: "事件驱动的自动化，在 Claude Code 事件发生时自动执行脚本" },
  { id: "plugins", title: "07", subtitle: "插件系统", icon: "puzzle", color: "#facc15", description: "把 commands、agents、MCP、hooks 打包成一条命令安装的一体化方案" },
  { id: "checkpoints", title: "08", subtitle: "检查点与回退", icon: "rewind", color: "#22d3ee", description: "保存对话快照，安全探索多种方案，从错误中快速恢复" },
  { id: "advanced-features", title: "09", subtitle: "高级功能", icon: "rocket", color: "#c084fc", description: "规划模式、扩展思考、Auto Mode、后台任务、Git Worktrees 等" },
  { id: "cli", title: "10", subtitle: "CLI 参考", icon: "terminal", color: "#34d399", description: "完整的命令行接口参考，所有参数、标志和使用场景" },
];

function escapeTemplate(str) {
  // Escape for template literal: backslash, backtick, and ${
  return str
    .replace(/\\/g, "\\\\")
    .replace(/`/g, "\\`")
    .replace(/\$\{/g, "\\${");
}

function generate() {
  const lines = [];

  lines.push(`// 自动生成文件，请勿手动修改`);
  lines.push(`// 生成时间: ${new Date().toISOString()}`);
  lines.push(``);
  lines.push(`export interface DocFile {`);
  lines.push(`  title: string;`);
  lines.push(`  slug: string;`);
  lines.push(`  content: string;`);
  lines.push(`}`);
  lines.push(``);
  lines.push(`export interface DocModule {`);
  lines.push(`  id: string;`);
  lines.push(`  title: string;`);
  lines.push(`  subtitle: string;`);
  lines.push(`  icon: string;`);
  lines.push(`  color: string;`);
  lines.push(`  description: string;`);
  lines.push(`  files: DocFile[];`);
  lines.push(`}`);
  lines.push(``);
  lines.push(`export const docsModules: DocModule[] = [`);

  for (const meta of moduleMeta) {
    const moduleKey = `${meta.title}-${meta.id}`;
    const files = moduleFileMap[moduleKey];
    if (!files) {
      console.warn(`⚠️ No files found for module: ${moduleKey}`);
      continue;
    }
    lines.push(`  {`);
    lines.push(`    id: "${meta.id}",`);
    lines.push(`    title: "${meta.title}",`);
    lines.push(`    subtitle: "${meta.subtitle}",`);
    lines.push(`    icon: "${meta.icon}",`);
    lines.push(`    color: "${meta.color}",`);
    lines.push(`    description: "${meta.description.replace(/"/g, '\\"')}",`);
    lines.push(`    files: [`);
    for (const { slug, title } of files) {
      const filePath = path.join(CONTENT_DIR, moduleKey, `${slug}.md`);
      const content = fs.readFileSync(filePath, "utf-8");
      const escaped = escapeTemplate(content);
      lines.push(`      {`);
      lines.push(`        title: "${title}",`);
      lines.push(`        slug: "${slug}",`);
      lines.push(`        content: \`${escaped}\`,`);
      lines.push(`      },`);
    }
    lines.push(`    ],`);
    lines.push(`  },`);
  }

  lines.push(`];`);
  lines.push(``);
  lines.push(`export function parseHash(hash: string): { moduleId: string; slug: string } | null {`);
  lines.push(`  if (!hash || hash === "#") return { moduleId: docsModules[0].id, slug: docsModules[0].files[0].slug };`);
  lines.push(`  const parts = hash.replace("#", "").split("/");`);
  lines.push(`  if (parts.length >= 2) return { moduleId: parts[0], slug: parts[1] };`);
  lines.push(`  if (parts.length === 1 && parts[0]) return { moduleId: parts[0], slug: docsModules[0].files[0].slug };`);
  lines.push(`  return null;`);
  lines.push(`}`);
  lines.push(``);
  lines.push(`export function buildHash(moduleId: string, slug: string): string {`);
  lines.push(`  return \`#\${moduleId}/\${slug}\`;`);
  lines.push(`}`);

  fs.writeFileSync(OUTPUT_FILE, lines.join("\n"), "utf-8");
  console.log(`✅ Generated ${OUTPUT_FILE}`);
  console.log(`📦 ${moduleMeta.length} modules, total lines: ${lines.length}`);
}

generate();
