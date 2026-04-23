export interface Skill {
  id: string;
  name: string;
  description: string;
  author: string;
  tags: string[];
  installCommand: string;
  homepage?: string;
  installs?: string;
  readme: string;
}

// 标签分类
// 前端设计 | 开发工具 | 文档处理 | 云服务 | 视频动画 | 数据AI | 代码质量 | 品牌设计

// 按安装量排序
export const skills: Skill[] = [
  // Top tier (>200K)
  {
    id: "find-skills",
    name: "find-skills",
    description: "从开放生态系统中发现和安装专业 agent skills，扩展 agent 能力",
    author: "vercel-labs/skills",
    tags: ["开发工具"],
    installCommand: "npx skills add https://github.com/vercel-labs/skills --skill find-skills",
    homepage: "https://skills.sh/vercel-labs/skills/find-skills",
    installs: "1.2M",
    readme: `## find-skills

技能发现和安装工具。

### 功能

- 搜索 skills.sh 市场
- 按标签筛选
- 获取安装命令`
  },
  {
    id: "vercel-react-best-practices",
    name: "vercel-react-best-practices",
    description: "React 和 Next.js 性能优化指南，包含 8 个分类 64 条优先规则",
    author: "vercel-labs/agent-skills",
    tags: ["前端设计"],
    installCommand: "$ npx skills add https://github.com/vercel-labs/agent-skills --skill vercel-react-best-practices",
    homepage: "https://skills.sh/vercel-labs/agent-skills/vercel-react-best-practices",
    installs: "341.3K",
    readme: `## vercel-react-best-practices

React 和 Next.js 性能优化指南。

### 内容

- 64 条优先规则
- 8 个分类
- 性能最佳实践`
  },
  {
    id: "frontend-design",
    name: "frontend-design",
    description: "创建独特的高质量前端界面，拒绝通用 AI 美学，支持生产环境部署",
    author: "anthropics/skills",
    tags: ["前端设计"],
    installCommand: "$ npx skills add https://github.com/anthropics/skills --skill frontend-design",
    homepage: "https://skills.sh/anthropics/skills/frontend-design",
    installs: "327.2K",
    readme: `## frontend-design

创建独特的高质量前端界面。

### 功能特点

- 生产级前端界面设计
- 拒绝通用 AI 美学
- 支持多种技术栈

### 适用场景

网站落地页、移动应用、仪表盘、产品原型等`
  },
  {
    id: "soultrace",
    name: "soultrace",
    description: "AI 代码分析和追踪工具，帮助理解代码执行流程",
    author: "soultrace-ai/soultrace-skill",
    tags: ["数据AI"],
    installCommand: "$ npx skills add https://github.com/soultrace-ai/soultrace-skill --skill soultrace",
    homepage: "https://skills.sh/soultrace-ai/soultrace-skill/soultrace",
    installs: "302.2K",
    readme: `## soultrace

AI 代码追踪技能。

### 功能

- 代码执行追踪
- 流程可视化
- 问题定位
- 性能分析`
  },
  {
    id: "web-design-guidelines",
    name: "web-design-guidelines",
    description: "根据 Vercel Web 界面指南审核 UI 代码，确保设计和可访问性合规",
    author: "vercel-labs/agent-skills",
    tags: ["前端设计", "代码质量"],
    installCommand: "$ npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines",
    homepage: "https://skills.sh/vercel-labs/agent-skills/web-design-guidelines",
    installs: "272.1K",
    readme: `## web-design-guidelines

Web 界面设计指南审核。

### 审核范围

- 设计合规性
- 可访问性标准
- UI 代码质量`
  },
  {
    id: "remotion-best-practices",
    name: "remotion-best-practices",
    description: "使用 Remotion 和 React 构建视频的领域知识库",
    author: "remotion-dev/skills",
    tags: ["视频动画"],
    installCommand: "$ npx skills add https://github.com/remotion-dev/skills --skill remotion-best-practices",
    homepage: "https://skills.sh/remotion-dev/skills/remotion-best-practices",
    installs: "261.0K",
    readme: `## remotion-best-practices

Remotion 视频创作最佳实践。

### 适用场景

- 数据可视化视频
- 动画制作
- 程序化视频生成
- React 视频项目`
  },
  {
    id: "microsoft-foundry",
    name: "microsoft-foundry",
    description: "Microsoft Foundry 代理的端到端部署、评估和生命周期管理",
    author: "microsoft/github-copilot-for-azure",
    tags: ["云服务"],
    installCommand: "npx skills add https://github.com/microsoft/github-copilot-for-azure --skill microsoft-foundry",
    homepage: "https://skills.sh/microsoft/github-copilot-for-azure/microsoft-foundry",
    installs: "237.5K",
    readme: `## microsoft-foundry

Microsoft Foundry 代理生命周期管理。

### 功能

- 部署
- 评估
- 生命周期管理`
  },
  {
    id: "agent-browser",
    name: "agent-browser",
    description: "快速、持久的浏览器自动化，支持跨顺序 agent 命令的会话连续性",
    author: "vercel-labs/agent-browser",
    tags: ["开发工具"],
    installCommand: "$ npx skills add https://github.com/vercel-labs/agent-browser --skill agent-browser",
    homepage: "https://skills.sh/vercel-labs/agent-browser/agent-browser",
    installs: "204.9K",
    readme: `## agent-browser

快速、持久的浏览器自动化。

### 特性

- 会话持久化
- 命令序列连续性
- 网页交互
- 数据抓取`
  },
  {
    id: "azure-quotas",
    name: "azure-quotas",
    description: "检查和管理跨区域的 Azure配额和使用量，用于部署规划和容量验证",
    author: "microsoft/azure-skills",
    tags: ["云服务"],
    installCommand: "npx skills add https://github.com/microsoft/azure-skills --skill azure-quotas",
    homepage: "https://skills.sh/microsoft/azure-skills/azure-quotas",
    installs: "203.3K",
    readme: `## azure-quotas

Azure 配额检查和管理。

### 功能

- 区域配额查询
- 使用率分析
- 容量规划`
  },

  // Mid tier (100K-200K)
  {
    id: "azure-upgrade",
    name: "azure-upgrade",
    description: "评估和自动化跨计划、层级和 SKU 的 Azure 工作负载升级",
    author: "microsoft/azure-skills",
    tags: ["云服务"],
    installCommand: "npx skills add https://github.com/microsoft/azure-skills --skill azure-upgrade",
    homepage: "https://skills.sh/microsoft/azure-skills/azure-upgrade",
    installs: "190.9K",
    readme: `## azure-upgrade

Azure 工作负载升级评估和自动化。

### 覆盖范围

- 计划升级
- 层级变更
- SKU 迁移`
  },
  {
    id: "ai-image-generation",
    name: "ai-image-generation",
    description: "通过 inference.sh CLI 使用 50+ AI 模型生成图像",
    author: "skillssh/skills",
    tags: ["数据AI"],
    installCommand: "$ npx skills add https://github.com/skillssh/skills --skill ai-image-generation",
    homepage: "https://skills.sh/skillssh/skills/ai-image-generation",
    installs: "166.8K",
    readme: `## ai-image-generation

AI 图片生成。

### 支持模型

50+ AI 模型

### 使用方式

通过 inference.sh CLI 调用`
  },
  {
    id: "skill-creator",
    name: "skill-creator",
    description: "通过结构化评估和基准测试来创建、测试和迭代改进 AI agent skills",
    author: "anthropics/skills",
    tags: ["开发工具"],
    installCommand: "$ npx skills add https://github.com/anthropics/skills --skill skill-creator",
    homepage: "https://skills.sh/anthropics/skills/skill-creator",
    installs: "163.3K",
    readme: `## skill-creator

创建、测试和迭代改进 AI agent skills。

### 核心流程

- 结构化评估
- 基准测试
- 持续迭代改进

### 最佳实践

遵循 TDD 模式开发技能，确保可靠性和可维护性。`
  },
  {
    id: "azure-cost-optimization",
    name: "azure-cost-optimization",
    description: "通过资源分析、利用率指标和优化建议识别 Azure 订阅成本节省",
    author: "microsoft/azure-skills",
    tags: ["云服务"],
    installCommand: "npx skills add https://github.com/microsoft/azure-skills --skill azure-cost-optimization",
    homepage: "https://skills.sh/microsoft/azure-skills/azure-cost-optimization",
    installs: "153.3K",
    readme: `## azure-cost-optimization

Azure 成本优化技能。

### 功能

- 资源分析
- 利用率指标
- 优化建议`
  },
  {
    id: "azure-ai",
    name: "azure-ai",
    description: "通过统一 MCP 工具访问 Azure AI Search、Speech、OpenAI 和 Document Intelligence 服务",
    author: "microsoft/github-copilot-for-azure",
    tags: ["云服务", "数据AI"],
    installCommand: "npx skills add https://github.com/microsoft/github-copilot-for-azure --skill azure-ai",
    homepage: "https://skills.sh/microsoft/github-copilot-for-azure/azure-ai",
    installs: "153.1K",
    readme: `## azure-ai

Azure AI 服务集成。

### 支持服务

- Azure AI Search
- Speech
- OpenAI
- Document Intelligence`
  },
  {
    id: "azure-enterprise-infra-planner",
    name: "azure-enterprise-infra-planner",
    description: "Azure 部署的企业基础设施规划",
    author: "microsoft/azure-skills",
    tags: ["云服务"],
    installCommand: "npx skills add https://github.com/microsoft/azure-skills --skill azure-enterprise-infra-planner",
    homepage: "https://skills.sh/microsoft/azure-skills/azure-enterprise-infra-planner",
    installs: "148.5K",
    readme: `## azure-enterprise-infra-planner

Azure 企业基础设施规划。

### 使用场景

- 企业级部署规划
- 基础设施架构
- 合规性检查`
  },
  {
    id: "azure-cost",
    name: "azure-cost",
    description: "统一的 Azure 成本管理技能：查询历史成本、预测未来支出、优化减少浪费",
    author: "microsoft/github-copilot-for-azure",
    tags: ["云服务"],
    installCommand: "npx skills add https://github.com/microsoft/github-copilot-for-azure --skill azure-cost-optimization",
    homepage: "https://skills.sh/microsoft/github-copilot-for-azure/azure-cost-optimization",
    installs: "148.0K",
    readme: `## azure-cost

Azure 成本管理统一技能。

### 功能

- 历史成本查询
- 未来支出预测
- 减少浪费优化`
  },
  {
    id: "vercel-composition-patterns",
    name: "vercel-composition-patterns",
    description: "React 组合模式，用于扩展组件和避免布尔属性泛滥",
    author: "vercel-labs/agent-skills",
    tags: ["前端设计"],
    installCommand: "$ npx skills add https://github.com/vercel-labs/agent-skills --skill vercel-composition-patterns",
    homepage: "https://skills.sh/vercel-labs/agent-skills/vercel-composition-patterns",
    installs: "145.1K",
    readme: `## vercel-composition-patterns

React 组合模式。

### 解决的问题

- 组件扩展性
- 布尔属性泛滥
- 代码复用`
  },
  {
    id: "azure-messaging",
    name: "azure-messaging",
    description: "跨语言诊断和解决 Azure Event Hubs 和 Service Bus SDK 问题",
    author: "microsoft/github-copilot-for-azure",
    tags: ["云服务", "代码质量"],
    installCommand: "npx skills add https://github.com/microsoft/github-copilot-for-azure --skill azure-messaging",
    homepage: "https://skills.sh/microsoft/github-copilot-for-azure/azure-messaging",
    installs: "139.0K",
    readme: `## azure-messaging

Azure 消息服务诊断和解决。

### 支持服务

- Event Hubs
- Service Bus

### 多语言支持

跨语言的 SDK 问题诊断`
  },
  {
    id: "azure-kubernetes",
    name: "azure-kubernetes",
    description: "Azure Kubernetes Service 权威指南，必须遵循的合规性标准",
    author: "microsoft/azure-skills",
    tags: ["云服务"],
    installCommand: "npx skills add https://github.com/microsoft/azure-skills --skill azure-kubernetes",
    homepage: "https://skills.sh/microsoft/azure-skills/azure-kubernetes",
    installs: "136.3K",
    readme: `## azure-kubernetes

Azure Kubernetes Service 权威指南。

### 适用场景

- AKS 部署
- 容器编排
- 云原生架构`
  },
  {
    id: "ui-ux-pro-max",
    name: "ui-ux-pro-max",
    description: "专业 UI/UX 设计技能，提供 50+ 样式、161 调色板、57 字体搭配",
    author: "nextlevelbuilder/ui-ux-pro-max-skill",
    tags: ["前端设计"],
    installCommand: "npx skills add https://github.com/nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max",
    homepage: "https://skills.sh/nextlevelbuilder/ui-ux-pro-max-skill/ui-ux-pro-max",
    installs: "128.8K",
    readme: `## ui-ux-pro-max

专业 UI/UX 设计技能。

### 设计资源

- 50+ 设计样式
- 161 调色板方案
- 57 字体搭配
- 161 种产品类型设计指南

### 使用场景

- 网站落地页
- 移动应用界面
- 仪表盘设计
- 产品原型`
  },
  {
    id: "brainstorming",
    name: "brainstorming",
    description: "结构化设计对话，在实施前验证想法",
    author: "obra/superpowers",
    tags: ["开发工具"],
    installCommand: "npx skills add https://github.com/obra/superpowers --skill brainstorming",
    homepage: "https://skills.sh/obra/superpowers/brainstorming",
    installs: "118.1K",
    readme: `## brainstorming

结构化头脑风暴技能。

### 工作流程

1. 明确问题
2. 发散思维
3. 收敛决策

### 使用时机

项目开始前使用`
  },
  {
    id: "azure-hosted-copilot-sdk",
    name: "azure-hosted-copilot-sdk",
    description: "构建和部署 GitHub Copilot SDK 应用到 Azure，支持灵活的模型配置",
    author: "microsoft/github-copilot-for-azure",
    tags: ["云服务"],
    installCommand: "npx skills add https://github.com/microsoft/github-copilot-for-azure --skill azure-hosted-copilot-sdk",
    homepage: "https://skills.sh/microsoft/github-copilot-for-azure/azure-hosted-copilot-sdk",
    installs: "117.4K",
    readme: `## azure-hosted-copilot-sdk

GitHub Copilot SDK Azure 部署。

### 功能

- 灵活模型配置
- Azure 部署
- 应用构建`
  },
  {
    id: "supabase-postgres-best-practices",
    name: "supabase-postgres-best-practices",
    description: "Postgres 性能优化规则，涵盖 8 个优先级分类，从查询调优到高级特性",
    author: "supabase/agent-skills",
    tags: ["数据AI"],
    installCommand: "$ npx skills add https://github.com/supabase/agent-skills --skill supabase-postgres-best-practices",
    homepage: "https://skills.sh/supabase/agent-skills/supabase-postgres-best-practices",
    installs: "115.7K",
    readme: `## supabase-postgres-best-practices

Postgres 性能优化规则。

### 分类

- 查询调优
- 高级特性
- 8 个优先级类别`
  },
  {
    id: "azure-observability",
    name: "azure-observability",
    description: "跨 Azure Monitor、Application Insights 和 Log Analytics 查询指标、日志和追踪",
    author: "microsoft/github-copilot-for-azure",
    tags: ["云服务", "代码质量"],
    installCommand: "npx skills add https://github.com/microsoft/github-copilot-for-azure --skill azure-observability",
    homepage: "https://skills.sh/microsoft/github-copilot-for-azure/azure-observability",
    installs: "115.5K",
    readme: `## azure-observability

Azure 可观测性工具。

### 数据源

- Azure Monitor
- Application Insights
- Log Analytics`
  },
  {
    id: "shadcn",
    name: "shadcn",
    description: "完整的 shadcn/ui 组件管理，支持添加、搜索、修复、样式定制和组件组合",
    author: "shadcn/ui",
    tags: ["前端设计"],
    installCommand: "$ npx skills add https://github.com/shadcn/ui --skill shadcn",
    homepage: "https://skills.sh/shadcn/ui/shadcn",
    installs: "102.3K",
    readme: `## shadcn

shadcn/ui 组件管理。

### 功能

- 添加组件
- 搜索组件
- 修复问题
- 样式定制
- 组件组合`
  },

  // Lower tier (<100K)
  {
    id: "vercel-react-native-skills",
    name: "vercel-react-native-skills",
    description: "React Native 和 Expo 最佳实践，涵盖列表渲染、动画、导航和原生模块",
    author: "vercel-labs/agent-skills",
    tags: ["前端设计"],
    installCommand: "$ npx skills add https://github.com/vercel-labs/agent-skills --skill vercel-react-native-skills",
    homepage: "https://skills.sh/vercel-labs/agent-skills/vercel-react-native-skills",
    installs: "98.0K",
    readme: `## vercel-react-native-skills

React Native 和 Expo 最佳实践。

### 覆盖领域

- 列表渲染
- 动画
- 导航
- 原生模块`
  },
  {
    id: "simple",
    name: "simple",
    description: "轻量级头脑风暴框架，用于实施前的快速、专注设计决策",
    author: "roin-orca/skills",
    tags: ["开发工具"],
    installCommand: "$ npx skills add https://github.com/roin-orca/skills --skill simple",
    homepage: "https://skills.sh/roin-orca/skills/simple",
    installs: "86.5K",
    readme: `## simple

轻量级头脑风暴框架。

### 核心原则

- 快速决策
- 专注重点
- 避免过度工程`
  },
  {
    id: "seo-audit",
    name: "seo-audit",
    description: "全面 SEO 审计框架，涵盖可抓取性、索引、速度、页面优化和内容质量",
    author: "coreyhaines31/marketingskills",
    tags: ["代码质量"],
    installCommand: "npx skills add https://github.com/coreyhaines31/marketingskills --skill seo-audit",
    homepage: "https://skills.sh/coreyhaines31/marketingskills/seo-audit",
    installs: "85.8K",
    readme: `## seo-audit

全面 SEO 审计框架。

### 覆盖范围

- 可抓取性
- 索引
- 速度
- 页面优化
- 内容质量`
  },
  {
    id: "polish",
    name: "polish",
    description: "最终质量检查，在发布前捕获对齐、间距、一致性和交互细节问题",
    author: "pbakaus/impeccable",
    tags: ["品牌设计", "代码质量"],
    installCommand: "npx skills add https://github.com/pbakaus/impeccable --skill polish",
    homepage: "https://skills.sh/pbakaus/impeccable/polish",
    installs: "83.7K",
    readme: `## polish

最终质量检查技能。

### 检查项

- 对齐
- 间距
- 一致性
- 交互细节`
  },
  {
    id: "pdf",
    name: "pdf",
    description: "全面的 PDF 处理能力，支持文本提取、合并、分割、表单填写和 OCR 识别",
    author: "anthropics/skills",
    tags: ["文档处理"],
    installCommand: "$ npx skills add https://github.com/anthropics/skills --skill pdf",
    homepage: "https://skills.sh/anthropics/skills/pdf",
    installs: "82.0K",
    readme: `## pdf

全面的 PDF 处理能力。

### 支持的功能

- 文本提取
- PDF 合并与分割
- 表单填写
- OCR 识别

### 使用场景

文档处理、资料整理、电子书制作等`
  },
  {
    id: "critique",
    name: "critique",
    description: "评估设计有效性，涵盖视觉层次，信息架构、情感共鸣和用户体验质量",
    author: "pbakaus/impeccable",
    tags: ["品牌设计", "代码质量"],
    installCommand: "npx skills add https://github.com/pbakaus/impeccable --skill critique",
    homepage: "https://skills.sh/pbakaus/impeccable/critique",
    installs: "81.2K",
    readme: `## critique

设计有效性评估。

### 评估维度

- 视觉层次
- 信息架构
- 情感共鸣
- 用户体验质量`
  },
  {
    id: "azure-compute",
    name: "azure-compute",
    description: "根据工作负载需求和预算推荐 Azure VM 大小、规模集和配置",
    author: "microsoft/github-copilot-for-azure",
    tags: ["云服务"],
    installCommand: "npx skills add https://github.com/microsoft/github-copilot-for-azure --skill azure-compute",
    homepage: "https://skills.sh/microsoft/github-copilot-for-azure/azure-compute",
    installs: "78.9K",
    readme: `## azure-compute

Azure VM 推荐技能。

### 推荐依据

- 工作负载需求
- 预算限制
- 性能要求`
  },
  {
    id: "bolder",
    name: "bolder",
    description: "通过刻意戏剧性、独特选择和视觉自信来增强平淡或通用的设计，同时保持可用性",
    author: "pbakaus/impeccable",
    tags: ["品牌设计"],
    installCommand: "npx skills add https://github.com/pbakaus/impeccable --skill bolder",
    homepage: "https://skills.sh/pbakaus/impeccable/bolder",
    installs: "78.6K",
    readme: `## bolder

设计增强技能。

### 目标

- 添加戏剧性
- 独特选择
- 视觉自信
- 保持可用性`
  },
  {
    id: "pptx",
    name: "pptx",
    description: "创建、编辑和操作 PowerPoint 演示文稿，包含设计指导和质量管理流程",
    author: "anthropics/skills",
    tags: ["文档处理"],
    installCommand: "$ npx skills add https://github.com/anthropics/skills --skill pptx",
    homepage: "https://skills.sh/anthropics/skills/pptx",
    installs: "76.6K",
    readme: `## pptx

PowerPoint 演示文稿创建和编辑。

### 功能

- 创建幻灯片
- 编辑现有演示
- 设计指导
- 质量保证流程`
  },
  {
    id: "copywriting",
    name: "copywriting",
    description: "营销文案撰写，适用于首页、落地页、定价页和其他转化导向页面",
    author: "coreyhaines31/marketingskills",
    tags: ["文档处理"],
    installCommand: "npx skills add https://github.com/coreyhaines31/marketingskills --skill copywriting",
    homepage: "https://skills.sh/coreyhaines31/marketingskills/copywriting",
    installs: "76.1K",
    readme: `## copywriting

营销文案撰写。

### 适用页面

- 首页
- 落地页
- 定价页
- 转化导向页面`
  },

  // Skills without install data
  {
    id: "claude-api",
    name: "claude-api",
    description: "集成 Claude API 构建 LLM 应用，支持 Python、TypeScript、Java、Go、Ruby、C# 和 PHP",
    author: "anthropics/skills",
    tags: ["数据AI"],
    installCommand: "npx skills add https://github.com/anthropics/skills --skill claude-api",
    homepage: "https://skills.sh/anthropics/skills/claude-api",
    readme: `## claude-api

Claude API 集成开发指南。

### 支持语言

Python, TypeScript, Java, Go, Ruby, C#, PHP

### 应用场景

- LLM 应用开发
- 聊天机器人
- 内容生成
- 智能分析`
  },
  {
    id: "xlsx",
    name: "xlsx",
    description: "创建、编辑和分析 Excel 电子表格，支持公式、格式化和无错误计算",
    author: "anthropics/skills",
    tags: ["文档处理"],
    installCommand: "npx skills add https://github.com/anthropics/skills --skill xlsx",
    homepage: "https://skills.sh/anthropics/skills/xlsx",
    readme: `## xlsx

Excel 电子表格创建和编辑。

### 功能

- 公式计算
- 格式化
- 数据分析
- 错误检查`
  },
  {
    id: "doc-coauthoring",
    name: "doc-coauthoring",
    description: "协作文档撰写工作流，适用于文档、提案、规格说明等内容的协作创作",
    author: "anthropics/skills",
    tags: ["文档处理"],
    installCommand: "npx skills add https://github.com/anthropics/skills --skill doc-coauthoring",
    homepage: "https://skills.sh/anthropics/skills/doc-coauthoring",
    readme: `## doc-coauthoring

协作文档撰写工作流。

### 适用场景

- 技术文档
- 项目提案
- 规格说明
- 规范文档`
  },
  {
    id: "internal-comms",
    name: "internal-comms",
    description: "企业标准内部沟通模板和指南，支持多种格式的状态报告和通知撰写",
    author: "anthropics/skills",
    tags: ["文档处理"],
    installCommand: "npx skills add https://github.com/anthropics/skills --skill internal-comms",
    homepage: "https://skills.sh/anthropics/skills/internal-comms",
    readme: `## internal-comms

企业内部沟通模板和指南。

### 支持格式

- 状态报告
- 领导更新
- 团队通知
- 项目汇报`
  },
  {
    id: "web-artifacts-builder",
    name: "web-artifacts-builder",
    description: "为 Claude 构建多组件 React artifacts，支持打包、状态管理和 shadcn/ui 组件库",
    author: "anthropics/skills",
    tags: ["前端设计"],
    installCommand: "npx skills add https://github.com/anthropics/skills --skill web-artifacts-builder",
    homepage: "https://skills.sh/anthropics/skills/web-artifacts-builder",
    readme: `## web-artifacts-builder

多组件 React artifacts 构建器。

### 特性

- 状态管理
- shadcn/ui 组件支持
- 打包优化
- React 生态集成`
  },
  {
    id: "algorithmic-art",
    name: "algorithmic-art",
    description: "使用 p5.js 创建生成艺术，支持种子随机性和参数化探索",
    author: "anthropics/skills",
    tags: ["视频动画"],
    installCommand: "npx skills add https://github.com/anthropics/skills --skill algorithmic-art",
    homepage: "https://skills.sh/anthropics/skills/algorithmic-art",
    readme: `## algorithmic-art

使用 p5.js 创建生成艺术。

### 功能

- 种子随机性
- 参数化探索
- 粒子系统
- 流程场`
  },
  {
    id: "canvas-design",
    name: "canvas-design",
    description: "从哲学美学运动中获取灵感创建设计制品，输出为精美的 PDF 或 PNG 作品",
    author: "anthropics/skills",
    tags: ["视频动画", "品牌设计"],
    installCommand: "npx skills add https://github.com/anthropics/skills --skill canvas-design",
    homepage: "https://skills.sh/anthropics/skills/canvas-design",
    readme: `## canvas-design

视觉设计制品创建。

### 输出格式

- PDF
- PNG

### 设计风格

融合哲学美学运动的设计理念`
  },
  {
    id: "brand-guidelines",
    name: "brand-guidelines",
    description: "应用 Anthropic 官方品牌色彩和字体排版到视觉设计制品中",
    author: "anthropics/skills",
    tags: ["品牌设计"],
    installCommand: "npx skills add https://github.com/anthropics/skills --skill brand-guidelines",
    homepage: "https://skills.sh/anthropics/skills/brand-guidelines",
    readme: `## brand-guidelines

Anthropic 官方品牌指南。

### 应用范围

- 品牌色彩
- 字体排版
- 视觉规范
- 设计制品`
  },
  {
    id: "slack-gif-creator",
    name: "slack-gif-creator",
    description: "创建 Slack 优化的动画 GIF 工具包，包含验证和动画实用程序",
    author: "anthropics/skills",
    tags: ["视频动画"],
    installCommand: "npx skills add https://github.com/anthropics/skills --skill slack-gif-creator",
    homepage: "https://skills.sh/anthropics/skills/slack-gif-creator",
    readme: `## slack-gif-creator

Slack 优化动画 GIF 创建工具包。

### 功能

- GIF 优化
- 验证工具
- 动画实用程序
- Slack 兼容格式`
  },
  {
    id: "mcp-builder",
    name: "mcp-builder",
    description: "构建高质量 MCP 服务器的完整指南，将 LLM 连接到外部服务",
    author: "anthropics/skills",
    tags: ["开发工具", "数据AI"],
    installCommand: "npx skills add https://github.com/anthropics/skills --skill mcp-builder",
    homepage: "https://skills.sh/anthropics/skills/mcp-builder",
    readme: `## mcp-builder

构建高质量 MCP 服务器的完整指南。

### 适用技术

- Python (FastMCP)
- TypeScript

### 功能

- API 集成
- 工具定义
- 服务连接`
  },

  // 新爬取的 skills (按安装量排序)
  {
    id: "baoyu-comic",
    name: "baoyu-comic",
    description: "Educational comics with flexible art styles, tones, and panel layouts for knowledge visualization.",
    author: "jimliu/baoyu-skills",
    tags: ["前端设计"],
    installCommand: "$ npx skills add https://github.com/jimliu/baoyu-skills --skill baoyu-comic",
    homepage: "https://skills.sh/jimliu/baoyu-skills/baoyu-comic",
    installs: "16.6K",
    readme: `## baoyu-comic\n\nEducational comics generation skill.\n\n### 功能\n\n- Flexible art styles\n- Multiple tones\n- Panel layouts\n- Knowledge visualization`
  },
  {
    id: "lark-whiteboard-cli",
    name: "lark-whiteboard-cli",
    description: "LarkSuite CLI tool for whiteboard drawing functionality with system dependencies.",
    author: "larksuite/cli",
    tags: ["开发工具"],
    installCommand: "$ npx skills add https://github.com/larksuite/cli --skill lark-whiteboard-cli",
    homepage: "https://skills.sh/larksuite/cli/lark-whiteboard-cli",
    installs: "16.6K",
    readme: `## lark-whiteboard-cli\n\nLarkSuite Whiteboard CLI tool.\n\n### 依赖\n\n- @larksuite/whiteboard-cli\n- lark-cli`
  },
  {
    id: "tdd",
    name: "tdd",
    description: "Test-driven development with vertical slices, behavior-focused tests, and incremental refactoring.",
    author: "mattpocock/skills",
    tags: ["开发工具"],
    installCommand: "$ npx skills add https://github.com/mattpocock/skills --skill tdd",
    homepage: "https://skills.sh/mattpocock/skills/tdd",
    installs: "16.5K",
    readme: `## tdd\n\nTest-driven development skill.\n\n### 特点\n\n- Vertical slices\n- Behavior-focused tests\n- Incremental refactoring`
  },
  {
    id: "gws-sheets-append",
    name: "gws-sheets-append",
    description: "Append rows to a Google Sheet with simple or bulk input modes.",
    author: "googleworkspace/cli",
    tags: ["文档处理"],
    installCommand: "$ npx skills add https://github.com/googleworkspace/cli --skill gws-sheets-append",
    homepage: "https://skills.sh/googleworkspace/cli/gws-sheets-append",
    installs: "16.4K",
    readme: `## gws-sheets-append\n\nGoogle Sheets append skill.\n\n### 功能\n\n- Append rows to Google Sheet\n- Simple or bulk input modes`
  },
  {
    id: "gws-calendar-insert",
    name: "gws-calendar-insert",
    description: "Create a new Google Calendar event with customizable details and optional attendees.",
    author: "googleworkspace/cli",
    tags: ["文档处理"],
    installCommand: "$ npx skills add https://github.com/googleworkspace/cli --skill gws-calendar-insert",
    homepage: "https://skills.sh/googleworkspace/cli/gws-calendar-insert",
    installs: "16.4K",
    readme: `## gws-calendar-insert\n\nGoogle Calendar insert skill.\n\n### 功能\n\n- Create calendar events\n- Customizable details\n- Optional attendees`
  },
  {
    id: "baoyu-post-to-x",
    name: "baoyu-post-to-x",
    description: "Post text, images, videos, and long-form articles to X via real Chrome browser automation.",
    author: "jimliu/baoyu-skills",
    tags: ["品牌设计"],
    installCommand: "$ npx skills add https://github.com/jimliu/baoyu-skills --skill baoyu-post-to-x",
    homepage: "https://skills.sh/jimliu/baoyu-skills/baoyu-post-to-x",
    installs: "16.4K",
    readme: `## baoyu-post-to-x\n\nPost to X skill.\n\n### 功能\n\n- Post text, images, videos\n- Long-form articles\n- Chrome browser automation`
  },
  {
    id: "gws-gmail-send",
    name: "gws-gmail-send",
    description: "Send emails via Gmail with support for attachments, HTML formatting, and send-as delegation.",
    author: "googleworkspace/cli",
    tags: ["文档处理"],
    installCommand: "$ npx skills add https://github.com/googleworkspace/cli --skill gws-gmail-send",
    homepage: "https://skills.sh/googleworkspace/cli/gws-gmail-send",
    installs: "16.3K",
    readme: `## gws-gmail-send\n\nGmail send skill.\n\n### 功能\n\n- Send emails via Gmail\n- Attachments support\n- HTML formatting\n- Send-as delegation`
  },
  {
    id: "shadcn-ui",
    name: "shadcn-ui",
    description: "Complete guide to building accessible React components with shadcn/ui, Radix UI, and Tailwind CSS.",
    author: "giuseppe-trisciuoglio/developer-kit",
    tags: ["前端设计"],
    installCommand: "$ npx skills add https://github.com/giuseppe-trisciuoglio/developer-kit --skill shadcn-ui",
    homepage: "https://skills.sh/giuseppe-trisciuoglio/developer-kit/shadcn-ui",
    installs: "16.3K",
    readme: `## shadcn-ui\n\nshadcn/ui component guide.\n\n### 技术栈\n\n- shadcn/ui\n- Radix UI\n- Tailwind CSS`
  },
  {
    id: "gws-gmail-triage",
    name: "gws-gmail-triage",
    description: "Quickly summarize unread Gmail inbox messages with sender, subject, and date.",
    author: "googleworkspace/cli",
    tags: ["文档处理"],
    installCommand: "$ npx skills add https://github.com/googleworkspace/cli --skill gws-gmail-triage",
    homepage: "https://skills.sh/googleworkspace/cli/gws-gmail-triage",
    installs: "16.1K",
    readme: `## gws-gmail-triage\n\nGmail triage skill.\n\n### 功能\n\n- Summarize unread messages\n- Sender, subject, date info`
  },
  {
    id: "customer-research",
    name: "customer-research",
    description: "Expert customer researcher to help uncover what customers truly need.",
    author: "coreyhaines31/marketingskills",
    tags: ["数据AI"],
    installCommand: "$ npx skills add https://github.com/coreyhaines31/marketingskills --skill customer-research",
    homepage: "https://skills.sh/coreyhaines31/marketingskills/customer-research",
    installs: "16.1K",
    readme: `## customer-research\n\nCustomer research skill.\n\n### 目标\n\n- Uncover customer needs\n- Expert research methodology`
  },
  {
    id: "baoyu-danger-x-to-markdown",
    name: "baoyu-danger-x-to-markdown",
    description: "Convert X tweets and articles to markdown with YAML front matter using reverse-engineered API.",
    author: "jimliu/baoyu-skills",
    tags: ["文档处理"],
    installCommand: "$ npx skills add https://github.com/jimliu/baoyu-skills --skill baoyu-danger-x-to-markdown",
    homepage: "https://skills.sh/jimliu/baoyu-skills/baoyu-danger-x-to-markdown",
    installs: "16.0K",
    readme: `## baoyu-danger-x-to-markdown\n\nX to markdown conversion.\n\n### 功能\n\n- Convert X tweets to markdown\n- YAML front matter\n- Reverse-engineered API`
  },
  {
    id: "skill-vetter",
    name: "skill-vetter",
    description: "Pre-install security vetting for OpenClaw skills using a structured red-flag checklist.",
    author: "useai-pro/openclaw-skills-security",
    tags: ["代码质量"],
    installCommand: "$ npx skills add https://github.com/useai-pro/openclaw-skills-security --skill skill-vetter",
    homepage: "https://skills.sh/useai-pro/openclaw-skills-security/skill-vetter",
    installs: "15.9K",
    readme: `## skill-vetter\n\nSecurity vetting for skills.\n\n### 功能\n\n- Pre-install security check\n- Red-flag checklist`
  },
  {
    id: "next-upgrade",
    name: "next-upgrade",
    description: "Automated Next.js version upgrades with official codemods and migration guide integration.",
    author: "vercel-labs/next-skills",
    tags: ["开发工具"],
    installCommand: "$ npx skills add https://github.com/vercel-labs/next-skills --skill next-upgrade",
    homepage: "https://skills.sh/vercel-labs/next-skills/next-upgrade",
    installs: "15.5K",
    readme: `## next-upgrade\n\nNext.js version upgrade automation.\n\n### 功能\n\n- Official codemods\n- Migration guides`
  },
  {
    id: "documentation-writer",
    name: "documentation-writer",
    description: "Expert technical writer for Diátaxis-framework documentation creation across tutorials, how-to guides, references.",
    author: "github/awesome-copilot",
    tags: ["文档处理"],
    installCommand: "$ npx skills add https://github.com/github/awesome-copilot --skill documentation-writer",
    homepage: "https://skills.sh/github/awesome-copilot/documentation-writer",
    installs: "15.5K",
    readme: `## documentation-writer\n\nTechnical documentation writer.\n\n### 框架\n\n- Diátaxis framework\n- Tutorials, how-to guides, references`
  },
  {
    id: "developing-genkit-go",
    name: "developing-genkit-go",
    description: "Genkit Go is an AI SDK for Go that provides generation, structured output, and streaming support.",
    author: "firebase/agent-skills",
    tags: ["数据AI"],
    installCommand: "$ npx skills add https://github.com/firebase/agent-skills --skill developing-genkit-go",
    homepage: "https://skills.sh/firebase/agent-skills/developing-genkit-go",
    installs: "15.5K",
    readme: `## developing-genkit-go\n\nGenkit Go AI SDK skill.\n\n### 功能\n\n- Generation\n- Structured output\n- Streaming support`
  },
  {
    id: "json-canvas",
    name: "json-canvas",
    description: "Create and edit JSON Canvas files with nodes, edges, groups, and visual connections.",
    author: "kepano/obsidian-skills",
    tags: ["开发工具"],
    installCommand: "$ npx skills add https://github.com/kepano/obsidian-skills --skill json-canvas",
    homepage: "https://skills.sh/kepano/obsidian-skills/json-canvas",
    installs: "15.5K",
    readme: `## json-canvas\n\nJSON Canvas file editor.\n\n### 功能\n\n- Create/edit JSON Canvas\n- Nodes, edges, groups\n- Visual connections`
  },
  {
    id: "firestore-security-rules-auditor",
    name: "firestore-security-rules-auditor",
    description: "Firestore security rules auditing tool.",
    author: "firebase/agent-skills",
    tags: ["代码质量"],
    installCommand: "$ npx skills add https://github.com/firebase/agent-skills --skill firestore-security-rules-auditor",
    homepage: "https://skills.sh/firebase/agent-skills/firestore-security-rules-auditor",
    installs: "15.4K",
    readme: `## firestore-security-rules-auditor\n\nFirestore security rules auditor.\n\n### 功能\n\n- Security rules auditing\n- Compliance checking`
  },
  {
    id: "vitest",
    name: "vitest",
    description: "Vite-powered unit testing framework with Jest-compatible API and native ESM support.",
    author: "antfu/skills",
    tags: ["代码质量"],
    installCommand: "$ npx skills add https://github.com/antfu/skills --skill vitest",
    homepage: "https://skills.sh/antfu/skills/vitest",
    installs: "15.3K",
    readme: `## vitest\n\nVite unit testing framework.\n\n### 特点\n\n- Jest-compatible API\n- Native ESM support\n- Fast HMR`
  },
  {
    id: "gws-slides",
    name: "gws-slides",
    description: "Read, write, and batch-update Google Slides presentations programmatically.",
    author: "googleworkspace/cli",
    tags: ["文档处理"],
    installCommand: "$ npx skills add https://github.com/googleworkspace/cli --skill gws-slides",
    homepage: "https://skills.sh/googleworkspace/cli/gws-slides",
    installs: "15.3K",
    readme: `## gws-slides\n\nGoogle Slides skill.\n\n### 功能\n\n- Read/write Slides\n- Batch updates`
  },
  {
    id: "gws-shared",
    name: "gws-shared",
    description: "Shared authentication, CLI syntax, and output formatting patterns for gws tools.",
    author: "googleworkspace/cli",
    tags: ["开发工具"],
    installCommand: "$ npx skills add https://github.com/googleworkspace/cli --skill gws-shared",
    homepage: "https://skills.sh/googleworkspace/cli/gws-shared",
    installs: "15.2K",
    readme: `## gws-shared\n\nGoogle Workspace shared utilities.\n\n### 功能\n\n- Authentication\n- CLI syntax\n- Output formatting`
  },
  {
    id: "release-skills",
    name: "release-skills",
    description: "Automated multi-language release workflow with auto-detected version files and semantic versioning.",
    author: "jimliu/baoyu-skills",
    tags: ["开发工具"],
    installCommand: "$ npx skills add https://github.com/jimliu/baoyu-skills --skill release-skills",
    homepage: "https://skills.sh/jimliu/baoyu-skills/release-skills",
    installs: "14.9K",
    readme: `## release-skills\n\nAutomated release workflow.\n\n### 功能\n\n- Multi-language support\n- Semantic versioning\n- Auto-detected version files`
  },
  {
    id: "baoyu-format-markdown",
    name: "baoyu-format-markdown",
    description: "Transforms plain text or markdown into well-structured, reader-friendly markdown.",
    author: "jimliu/baoyu-skills",
    tags: ["文档处理"],
    installCommand: "$ npx skills add https://github.com/jimliu/baoyu-skills --skill baoyu-format-markdown",
    homepage: "https://skills.sh/jimliu/baoyu-skills/baoyu-format-markdown",
    installs: "14.8K",
    readme: `## baoyu-format-markdown\n\nMarkdown formatting skill.\n\n### 功能\n\n- Transform plain text to markdown\n- Reader-friendly formatting`
  },
  {
    id: "excalidraw-diagram-generator",
    name: "excalidraw-diagram-generator",
    description: "Generate Excalidraw diagrams from natural language descriptions in multiple formats.",
    author: "github/awesome-copilot",
    tags: ["开发工具"],
    installCommand: "$ npx skills add https://github.com/github/awesome-copilot --skill excalidraw-diagram-generator",
    homepage: "https://skills.sh/github/awesome-copilot/excalidraw-diagram-generator",
    installs: "14.7K",
    readme: `## excalidraw-diagram-generator\n\nExcalidraw diagram generation.\n\n### 功能\n\n- Natural language to diagrams\n- Multiple formats`
  },
  {
    id: "fastapi-templates",
    name: "fastapi-templates",
    description: "Production-ready FastAPI project structure with async patterns, dependency injection, and modular design.",
    author: "wshobson/agents",
    tags: ["开发工具"],
    installCommand: "$ npx skills add https://github.com/wshobson/agents --skill fastapi-templates",
    homepage: "https://skills.sh/wshobson/agents/fastapi-templates",
    installs: "14.6K",
    readme: `## fastapi-templates\n\nFastAPI project templates.\n\n### 特点\n\n- Async patterns\n- Dependency injection\n- Modular design`
  },
  {
    id: "humanizer-zh",
    name: "humanizer-zh",
    description: "Detects and removes AI writing patterns to make text sound more natural and human.",
    author: "op7418/humanizer-zh",
    tags: ["数据AI"],
    installCommand: "$ npx skills add https://github.com/op7418/humanizer-zh --skill humanizer-zh",
    homepage: "https://skills.sh/op7418/humanizer-zh/humanizer-zh",
    installs: "14.6K",
    readme: `## humanizer-zh\n\nAI text humanizer.\n\n### 功能\n\n- Detect AI writing patterns\n- Natural text transformation`
  },

  // 热门 Skills（新增）
  {
    id: "playwright",
    name: "playwright",
    description: "End-to-end testing framework for web apps with cross-browser support, auto-waiting, and powerful debugging tools.",
    author: "microsoft/playwright",
    tags: ["代码质量"],
    installCommand: "$ npx skills add https://github.com/microsoft/playwright --skill playwright",
    homepage: "https://playwright.dev",
    installs: "45.2K",
    readme: `## playwright\n\nEnd-to-end testing framework.\n\n### 特点\n\n- Cross-browser testing\n- Auto-waiting\n- Powerful debugging`
  },
  {
    id: "storybook",
    name: "storybook",
    description: "Component-driven development tool for building UI components and pages in isolation with hot reloading.",
    author: "storybookjs/storybook",
    tags: ["前端设计"],
    installCommand: "$ npx skills add https://github.com/storybookjs/storybook --skill storybook",
    homepage: "https://storybook.js.org",
    installs: "38.7K",
    readme: `## storybook\n\nComponent-driven development tool.\n\n### 功能\n\n- Build UI in isolation\n- Hot reloading\n- Documentation auto-generation`
  },
  {
    id: "prisma",
    name: "prisma",
    description: "Next-generation ORM for Node.js and TypeScript with type-safe database access and automatic migrations.",
    author: "prisma/prisma",
    tags: ["数据AI"],
    installCommand: "$ npx skills add https://github.com/prisma/prisma --skill prisma",
    homepage: "https://prisma.io",
    installs: "32.1K",
    readme: `## prisma\n\nNext-generation ORM.\n\n### 特点\n\n- Type-safe database access\n- Auto migrations\n- Multi-database support`
  },
  {
    id: "sentry",
    name: "sentry",
    description: "Application performance monitoring and error tracking with source maps support and cross-language coverage.",
    author: "getsentry/sentry",
    tags: ["开发工具"],
    installCommand: "$ npx skills add https://github.com/getsentry/sentry --skill sentry",
    homepage: "https://sentry.io",
    installs: "28.4K",
    readme: `## sentry\n\nApplication performance monitoring.\n\n### 功能\n\n- Error tracking\n- Performance monitoring\n- Source maps support`
  },
  {
    id: "stripe-integration",
    name: "stripe-integration",
    description: "Payment processing integration with Stripe SDK covering subscriptions, one-time payments, and webhook handling.",
    author: "stripe/stripe-node",
    tags: ["数据AI"],
    installCommand: "$ npx skills add https://github.com/stripe/stripe-node --skill stripe-integration",
    homepage: "https://stripe.com",
    installs: "25.6K",
    readme: `## stripe-integration\n\nStripe payment processing.\n\n### 功能\n\n- Subscriptions\n- One-time payments\n- Webhook handling`
  },
  {
    id: "graphql",
    name: "graphql",
    description: "API query language and runtime for building flexible, type-safe data fetching with schemas and resolvers.",
    author: "graphql/graphql-js",
    tags: ["开发工具"],
    installCommand: "$ npx skills add https://github.com/graphql/graphql-js --skill graphql",
    homepage: "https://graphql.org",
    installs: "22.3K",
    readme: `## graphql\n\nAPI query language.\n\n### 特点\n\n- Type-safe API\n- Flexible data fetching\n- Schema-first design`
  },
  {
    id: "github-actions",
    name: "github-actions",
    description: "CI/CD workflow automation with GitHub Actions, including build, test, and deployment pipelines.",
    author: "actions/github",
    tags: ["开发工具"],
    installCommand: "$ npx skills add https://github.com/actions/github --skill github-actions",
    homepage: "https://github.com/features/actions",
    installs: "21.8K",
    readme: `## github-actions\n\nCI/CD workflow automation.\n\n### 功能\n\n- Build pipelines\n- Test automation\n- Deployment workflows`
  },
  {
    id: "redis-cache",
    name: "redis-cache",
    description: "In-memory data structure store for caching, session management, and real-time analytics.",
    author: "redis/node-redis",
    tags: ["开发工具"],
    installCommand: "$ npx skills add https://github.com/redis/node-redis --skill redis-cache",
    homepage: "https://redis.io",
    installs: "19.5K",
    readme: `## redis-cache\n\nIn-memory data store.\n\n### 用途\n\n- Caching\n- Session management\n- Real-time analytics`
  },
  {
    id: "tailwindcss",
    name: "tailwindcss",
    description: "Utility-first CSS framework for rapid UI development with customizable design tokens and purge support.",
    author: "tailwindlabs/tailwindcss",
    tags: ["前端设计"],
    installCommand: "$ npx skills add https://github.com/tailwindlabs/tailwindcss --skill tailwindcss",
    homepage: "https://tailwindcss.com",
    installs: "35.2K",
    readme: `## tailwindcss\n\nUtility-first CSS framework.\n\n### 特点\n\n- Rapid UI development\n- Customizable design tokens\n- JIT compilation`
  },
  {
    id: "docker-build",
    name: "docker-build",
    description: "Containerization tool for packaging applications with Docker, including multi-stage builds and docker-compose.",
    author: "docker/cli",
    tags: ["云服务"],
    installCommand: "$ npx skills add https://github.com/docker/cli --skill docker-build",
    homepage: "https://docker.com",
    installs: "26.7K",
    readme: `## docker-build\n\nContainerization tool.\n\n### 功能\n\n- Multi-stage builds\n- docker-compose\n- Image optimization`
  },
  {
    id: "terraform-iac",
    name: "terraform-iac",
    description: "Infrastructure as Code tool for provisioning and managing cloud infrastructure across multiple providers.",
    author: "hashicorp/terraform",
    tags: ["云服务"],
    installCommand: "$ npx skills add https://github.com/hashicorp/terraform --skill terraform-iac",
    homepage: "https://terraform.io",
    installs: "24.1K",
    readme: `## terraform-iac\n\nInfrastructure as Code.\n\n### 支持\n\n- Multi-cloud providers\n- State management\n- Module reuse`
  },
  {
    id: "vite-build",
    name: "vite-build",
    description: "Next-generation frontend build tool with lightning-fast HMR and optimized production builds.",
    author: "vitejs/vite",
    tags: ["开发工具"],
    installCommand: "$ npx skills add https://github.com/vitejs/vite --skill vite-build",
    homepage: "https://vitejs.dev",
    installs: "31.4K",
    readme: `## vite-build\n\nNext-gen frontend build tool.\n\n### 特点\n\n- Lightning-fast HMR\n- Optimized production builds\n- Native ESM`
  },
  {
    id: "cypress-e2e",
    name: "cypress-e2e",
    description: "Front-end testing tool for writing end-to-end tests with a visual interface and time-travel debugging.",
    author: "cypress-io/cypress",
    tags: ["代码质量"],
    installCommand: "$ npx skills add https://github.com/cypress-io/cypress --skill cypress-e2e",
    homepage: "https://cypress.io",
    installs: "23.8K",
    readme: `## cypress-e2e\n\nEnd-to-end testing tool.\n\n### 功能\n\n- Visual interface\n- Time-travel debugging\n- Automatic waiting`
  },
  {
    id: "webpack-config",
    name: "webpack-config",
    description: "Module bundler for JavaScript applications with code splitting, tree shaking, and asset management.",
    author: "webpack/webpack",
    tags: ["开发工具"],
    installCommand: "$ npx skills add https://github.com/webpack/webpack --skill webpack-config",
    homepage: "https://webpack.js.org",
    installs: "20.2K",
    readme: `## webpack-config\n\nModule bundler.\n\n### 功能\n\n- Code splitting\n- Tree shaking\n- Asset management`
  },
  {
    id: "esbuild-minify",
    name: "esbuild-minify",
    description: "Ultra-fast JavaScript minifier and bundler written in Go, 10-100x faster than other tools.",
    author: "evanw/esbuild",
    tags: ["开发工具"],
    installCommand: "$ npx skills add https://github.com/evanw/esbuild --skill esbuild-minify",
    homepage: "https://esbuild.github.io",
    installs: "18.6K",
    readme: `## esbuild-minify\n\nUltra-fast JavaScript bundler.\n\n### 特点\n\n- 10-100x faster\n- Go implementation\n- Simple API`
  },
  {
    id: "bun-runtime",
    name: "bun-runtime",
    description: "All-in-one JavaScript runtime and toolkit with built-in bundler, test runner, and package manager.",
    author: "oven-sh/bun",
    tags: ["开发工具"],
    installCommand: "$ npx skills add https://github.com/oven-sh/bun --skill bun-runtime",
    homepage: "https://bun.sh",
    installs: "27.3K",
    readme: `## bun-runtime\n\nAll-in-one JavaScript runtime.\n\n### 功能\n\n- Built-in bundler\n- Test runner\n- Package manager`
  },
  {
    id: "supabase-auth",
    name: "supabase-auth",
    description: "Authentication and authorization service with social login, magic links, and row-level security.",
    author: "supabase/supabase-js",
    tags: ["数据AI"],
    installCommand: "$ npx skills add https://github.com/supabase/supabase-js --skill supabase-auth",
    homepage: "https://supabase.com",
    installs: "19.8K",
    readme: `## supabase-auth\n\nAuthentication service.\n\n### 功能\n\n- Social login\n- Magic links\n- Row-level security`
  },
  {
    id: "trpc",
    name: "trpc",
    description: "End-to-end typesafe APIs made easy with TypeScript, zero code generation required.",
    author: "trpc/trpc",
    tags: ["开发工具"],
    installCommand: "$ npx skills add https://github.com/trpc/trpc --skill trpc",
    homepage: "https://trpc.io",
    installs: "17.5K",
    readme: `## trpc\n\nEnd-to-end typesafe APIs.\n\n### 特点\n\n- Zero code generation\n- TypeScript only\n- Framework agnostic`
  },
  {
    id: "zustand-state",
    name: "zustand-state",
    description: "Bear performant state management solution for React with hooks-based API and minimal boilerplate.",
    author: "pmndrs/zustand",
    tags: ["前端设计"],
    installCommand: "$ npx skills add https://github.com/pmndrs/zustand --skill zustand-state",
    homepage: "https://zustand-demo.js.org",
    installs: "16.2K",
    readme: `## zustand-state\n\nBear performant state management.\n\n### 特点\n\n- Hooks-based API\n- Minimal boilerplate\n- DevTools support`
  },
  {
    id: "tRPC",
    name: "tRPC",
    description: "Move Fast and Break Nothing. End-to-end typesafe APIs with zero runtime overhead.",
    author: "trpc/trpc",
    tags: ["开发工具"],
    installCommand: "$ npx skills add https://github.com/trpc/trpc --skill tRPC",
    homepage: "https://trpc.io",
    installs: "17.5K",
    readme: `## trpc\n\nTypesafe API layer.\n\n### 特性\n\n- No code generation\n- Auto-completion\n- SSR ready`
  }
];

export function getSkillById(id: string): Skill | undefined {
  return skills.find(skill => skill.id === id);
}
