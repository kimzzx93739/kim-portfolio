export type CapabilityCategory =
  | "technical"
  | "business"
  | "creative"
  | "research"
  | "communication"
  | "leadership";

export interface CapabilityGrowthStep {
  label: string;
}

export interface CapabilityProjectLink {
  projectId: string;
  projectName: string;
  details: string[];
}

export interface CapabilityPageLink {
  page: "projects" | "playground" | "life";
  label: string;
}

export interface Capability {
  id: string;
  name: string;
  level: number;
  category: CapabilityCategory;
  description: string;
  icon: string;
  relatedProjects: string[];
  growthPath: CapabilityGrowthStep[];
  projectLinks: CapabilityProjectLink[];
  pageLinks: CapabilityPageLink[];
  explorerPerspective?: {
    whyStart: string;
    firstContact: string;
    biggestChallenge: string;
    whichProjectMastered: string;
  };
}

export const capabilityCategoryLabels: Record<CapabilityCategory, string> = {
  technical: "Technical",
  business: "Business",
  creative: "Creative",
  research: "Research",
  communication: "Communication",
  leadership: "Leadership",
};

export const capabilityCategoryOrder: CapabilityCategory[] = [
  "technical",
  "business",
  "creative",
  "research",
  "communication",
  "leadership",
];

export const capabilities: Capability[] = [
  {
    id: "product-thinking",
    name: "Product Thinking",
    level: 4,
    category: "business",
    description:
      "理解用户需求，定义产品目标，协调资源，推动产品落地。从需求洞察到产品交付的全链路能力。",
    icon: "/assets/capability/Product.png",
    relatedProjects: ["mowei", "meijia"],
    growthPath: [
      { label: "Apple Find My Product Certification" },
      { label: "Customer Requirement Analysis" },
      { label: "Product Lifecycle" },
      { label: "Competitive Analysis" },
    ],
    projectLinks: [
      {
        projectId: "mowei",
        projectName: "深圳模微半导体",
        details: [
          "Apple Find My 认证产品线管理",
          "客户需求分析与产品方案匹配",
        ],
      },
      {
        projectId: "meijia",
        projectName: "美嘉小鹿科技",
        details: ["DOE 实验设计", "SOP 标准化输出", "签约转化率提升 20%"],
      },
    ],
    pageLinks: [],
    explorerPerspective: { whyStart: "一直对'为什么这个产品是这样'这个问题着迷。", firstContact: "在模微半导体第一次接触产品认证流程时真正理解了产品思维。", biggestChallenge: "学会在用户需求和技术可行性之间找到平衡点。", whichProjectMastered: "Apple Find My 认证项目让我真正掌握了产品管理的全链路。" },
  },
  {
    id: "requirement-analysis",
    name: "Requirement Analysis",
    level: 4,
    category: "business",
    description:
      "从客户反馈、市场数据和业务场景中提取核心需求，转化为可执行的产品方案。",
    icon: "/assets/capability/Product.png",
    relatedProjects: ["mowei"],
    growthPath: [
      { label: "客户需求梳理" },
      { label: "竞品调研" },
      { label: "需求优先级排序" },
      { label: "PRD 撰写" },
    ],
    projectLinks: [
      {
        projectId: "mowei",
        projectName: "深圳模微半导体",
        details: ["对接 6 家客户，推进 13 个认证项目"],
      },
    ],
    pageLinks: [],
  },
  {
    id: "data-analysis",
    name: "Data Analysis",
    level: 4,
    category: "technical",
    description:
      "利用数据驱动决策，从采集、清洗、分析到可视化的完整数据能力。",
    icon: "/assets/capability/DataAnalysis.png",
    relatedProjects: ["lanboyi", "jianlibao"],
    growthPath: [
      { label: "Python 数据处理" },
      { label: "爬虫数据采集" },
      { label: "统计分析" },
      { label: "数据可视化" },
    ],
    projectLinks: [
      {
        projectId: "lanboyi",
        projectName: "江西澜柏屹传媒",
        details: [
          "采集 1000+ 条用户评论",
          "营销策略 Roadmap",
          "数据可视化报告",
        ],
      },
      {
        projectId: "jianlibao",
        projectName: "健力宝校园推广",
        details: ["500 份问卷调研与数据分析"],
      },
    ],
    pageLinks: [],
  },
  {
    id: "python",
    name: "Python",
    level: 3,
    category: "technical",
    description:
      "Python 编程能力，覆盖数据处理、自动化脚本、爬虫开发和 AI 工具集成。",
    icon: "/assets/capability/Python.png",
    relatedProjects: ["lanboyi"],
    growthPath: [
      { label: "基础语法" },
      { label: "数据处理 (pandas)" },
      { label: "爬虫 (requests/selenium)" },
      { label: "自动化脚本" },
    ],
    projectLinks: [
      {
        projectId: "lanboyi",
        projectName: "江西澜柏屹传媒",
        details: ["搭建 Python 爬虫系统", "数据采集与处理"],
      },
    ],
    pageLinks: [],
  },
  {
    id: "communication",
    name: "Communication",
    level: 5,
    category: "communication",
    description:
      "跨角色、跨团队的高效沟通能力，能清晰表达技术方案与产品需求。",
    icon: "/assets/capability/Communication.png",
    relatedProjects: ["mowei", "zhimaque"],
    growthPath: [
      { label: "客户沟通" },
      { label: "跨团队协作" },
      { label: "技术方案汇报" },
      { label: "社群运营" },
    ],
    projectLinks: [
      {
        projectId: "mowei",
        projectName: "深圳模微半导体",
        details: ["对接 6 家客户", "协调芯片方案选型"],
      },
      {
        projectId: "zhimaque",
        projectName: "只麻雀教育",
        details: ["指导 30 名学生", "课程沟通与反馈"],
      },
    ],
    pageLinks: [],
  },
  {
    id: "firmware",
    name: "Firmware",
    level: 4,
    category: "technical",
    description:
      "嵌入式固件开发能力，熟悉 STM32 平台，掌握低功耗设计与硬件调试。",
    icon: "/assets/capability/Firmware.png",
    relatedProjects: ["stm32", "mowei"],
    growthPath: [
      { label: "STM32 开发" },
      { label: "C 语言编程" },
      { label: "低功耗设计" },
      { label: "硬件调试" },
    ],
    projectLinks: [
      {
        projectId: "stm32",
        projectName: "STM32 多功能闹钟",
        details: ["固件开发", "功耗控制 < 0.5mW"],
      },
      {
        projectId: "mowei",
        projectName: "深圳模微半导体",
        details: ["芯片方案选型", "产品认证协调"],
      },
    ],
    pageLinks: [],
  },
  {
    id: "hardware",
    name: "Hardware Design",
    level: 4,
    category: "technical",
    description:
      "硬件设计能力，包括电路设计、PCB 布局、元器件选型和硬件测试。",
    icon: "/assets/capability/Hardware.png",
    relatedProjects: ["stm32"],
    growthPath: [
      { label: "电路设计" },
      { label: "PCB Layout" },
      { label: "元器件选型" },
      { label: "硬件测试" },
    ],
    projectLinks: [
      {
        projectId: "stm32",
        projectName: "STM32 多功能闹钟",
        details: ["硬件选型", "电路设计", "PCB 布局"],
      },
    ],
    pageLinks: [],
  },
  {
    id: "ai-workflow",
    name: "AI Workflow",
    level: 4,
    category: "technical",
    description:
      "利用 AI 工具提升工作效率，构建个人自动化工作流，探索 AI 在产品和内容中的应用。",
    icon: "/assets/capability/AI.png",
    relatedProjects: ["mowei"],
    growthPath: [
      { label: "ComfyUI" },
      { label: "ChatGPT" },
      { label: "AI 图片生成" },
      { label: "Prompt Engineering" },
      { label: "工作自动化" },
    ],
    projectLinks: [
      {
        projectId: "mowei",
        projectName: "深圳模微半导体",
        details: [
          "AI 自动生成 User Manual",
          "AI 图片生成",
          "Prompt Workflow",
        ],
      },
    ],
    pageLinks: [
      { page: "playground", label: "ComfyUI AI 创作" },
    ],
  },
  {
    id: "project-management",
    name: "Project Management",
    level: 4,
    category: "leadership",
    description:
      "项目规划、进度控制、资源协调和风险管理，确保项目按时高质量交付。",
    icon: "/assets/capability/Product.png",
    relatedProjects: ["mowei", "jianlibao"],
    growthPath: [
      { label: "项目规划" },
      { label: "进度控制" },
      { label: "资源协调" },
      { label: "风险管理" },
    ],
    projectLinks: [
      {
        projectId: "mowei",
        projectName: "深圳模微半导体",
        details: ["推进 13 个认证项目"],
      },
      {
        projectId: "jianlibao",
        projectName: "健力宝校园推广",
        details: ["策划并执行校园品牌推广方案"],
      },
    ],
    pageLinks: [],
  },
  {
    id: "marketing",
    name: "Marketing",
    level: 3.5,
    category: "business",
    description:
      "品牌推广、内容营销和用户增长策略，从调研到执行的全链路营销能力。",
    icon: "/assets/capability/Marketing.png",
    relatedProjects: ["lanboyi", "jianlibao"],
    growthPath: [
      { label: "品牌策略" },
      { label: "内容营销" },
      { label: "用户增长" },
      { label: "社群运营" },
    ],
    projectLinks: [
      {
        projectId: "lanboyi",
        projectName: "江西澜柏屹传媒",
        details: ["营销策略 Roadmap", "品牌决策辅助"],
      },
      {
        projectId: "jianlibao",
        projectName: "健力宝校园推广",
        details: ["校园品牌推广", "新媒体内容 2000+ 阅读"],
      },
    ],
    pageLinks: [],
  },
  {
    id: "visualization",
    name: "Data Visualization",
    level: 4,
    category: "technical",
    description:
      "将复杂数据转化为直观图表和可视化报告，辅助决策和信息传达。",
    icon: "/assets/capability/DataAnalysis.png",
    relatedProjects: ["lanboyi"],
    growthPath: [
      { label: "图表设计" },
      { label: "Python 可视化" },
      { label: "报告设计" },
      { label: "交互式可视化" },
    ],
    projectLinks: [
      {
        projectId: "lanboyi",
        projectName: "江西澜柏屹传媒",
        details: ["数据可视化报告辅助品牌决策"],
      },
    ],
    pageLinks: [],
  },
  {
    id: "photography",
    name: "Photography",
    level: 4.5,
    category: "creative",
    description:
      "个人摄影作品创作，涵盖城市、自然、人像题材，使用 Lightroom 后期处理。",
    icon: "/assets/capability/Photography.png",
    relatedProjects: [],
    growthPath: [
      { label: "摄影构图" },
      { label: "光影控制" },
      { label: "Lightroom 修图" },
      { label: "作品展示" },
    ],
    projectLinks: [],
    pageLinks: [
      { page: "life", label: "摄影作品展示" },
    ],
  },
  {
    id: "video-editing",
    name: "Video Editing",
    level: 4,
    category: "creative",
    description:
      "视频剪辑与内容创作，掌握剪映等工具，有爆款视频制作经验。",
    icon: "/assets/capability/Video.png",
    relatedProjects: [],
    growthPath: [
      { label: "剪映" },
      { label: "节奏控制" },
      { label: "特效与转场" },
      { label: "音乐搭配" },
    ],
    projectLinks: [],
    pageLinks: [
      { page: "playground", label: "视频剪辑作品" },
    ],
  },
  {
    id: "web-scraping",
    name: "Web Scraping",
    level: 3.5,
    category: "technical",
    description:
      "网络数据采集能力，使用 Python 搭建自动化爬虫系统。",
    icon: "/assets/capability/Python.png",
    relatedProjects: ["lanboyi"],
    growthPath: [
      { label: "requests / selenium" },
      { label: "数据清洗" },
      { label: "反爬策略" },
      { label: "批量采集" },
    ],
    projectLinks: [
      {
        projectId: "lanboyi",
        projectName: "江西澜柏屹传媒",
        details: ["搭建爬虫系统，采集 1000+ 条评论"],
      },
    ],
    pageLinks: [],
  },
  {
    id: "teaching",
    name: "Teaching",
    level: 4,
    category: "communication",
    description:
      "课程设计与教学交付能力，能将复杂知识拆解为易懂内容。",
    icon: "/assets/capability/Communication.png",
    relatedProjects: ["zhimaque"],
    growthPath: [
      { label: "课程设计" },
      { label: "知识拆解" },
      { label: "互动教学" },
      { label: "效果评估" },
    ],
    projectLinks: [
      {
        projectId: "zhimaque",
        projectName: "只麻雀教育",
        details: [
          "物理启蒙系列课程设计",
          "指导 30 名学生",
        ],
      },
    ],
    pageLinks: [],
  },
  {
    id: "research",
    name: "Research",
    level: 4,
    category: "research",
    description:
      "学术研究能力，包括实验设计、数学建模、论文写作和数据可视化。",
    icon: "/assets/capability/Product.png",
    relatedProjects: ["gmd-linear"],
    growthPath: [
      { label: "Experiment Design" },
      { label: "Mathematical Modeling" },
      { label: "Academic Writing" },
      { label: "Data Visualization" },
    ],
    projectLinks: [
      {
        projectId: "gmd-linear",
        projectName: "GMD-Linear",
        details: [
          "EI 检索 · 第二作者",
          "实验设计与数据可视化",
        ],
      },
    ],
    pageLinks: [],
  },
  {
    id: "sop",
    name: "SOP",
    level: 4,
    category: "business",
    description:
      "标准化流程文档编写能力，将实践经验沉淀为可复用的操作规范。",
    icon: "/assets/capability/Product.png",
    relatedProjects: ["meijia", "mowei"],
    growthPath: [
      { label: "流程梳理" },
      { label: "文档标准化" },
      { label: "SOP 输出" },
      { label: "流程优化" },
    ],
    projectLinks: [
      {
        projectId: "meijia",
        projectName: "美嘉小鹿科技",
        details: ["输出标准化 SOP 操作流程文档"],
      },
      {
        projectId: "mowei",
        projectName: "深圳模微半导体",
        details: ["认证流程标准化", "客户对接 SOP"],
      },
    ],
    pageLinks: [],
  },
  {
    id: "cross-team",
    name: "Cross-team Collaboration",
    level: 4,
    category: "leadership",
    description:
      "跨部门协作能力，协调不同职能团队共同推进项目目标。",
    icon: "/assets/capability/Communication.png",
    relatedProjects: ["meijia"],
    growthPath: [
      { label: "跨部门沟通" },
      { label: "目标对齐" },
      { label: "资源协调" },
      { label: "冲突解决" },
    ],
    projectLinks: [
      {
        projectId: "meijia",
        projectName: "美嘉小鹿科技",
        details: ["推动签约转化率提升 20%"],
      },
    ],
    pageLinks: [],
  },
  {
    id: "problem-solving",
    name: "Problem Solving",
    level: 4,
    category: "technical",
    description:
      "分析问题根因、设计解决方案、迭代验证的系统性问题解决能力。",
    icon: "/assets/capability/Product.png",
    relatedProjects: ["stm32", "mowei"],
    growthPath: [
      { label: "问题定义" },
      { label: "根因分析" },
      { label: "方案设计" },
      { label: "迭代验证" },
    ],
    projectLinks: [
      {
        projectId: "stm32",
        projectName: "STM32 多功能闹钟",
        details: ["低功耗方案设计", "功耗 < 0.5mW"],
      },
      {
        projectId: "mowei",
        projectName: "深圳模微半导体",
        details: ["芯片方案选型与问题排查"],
      },
    ],
    pageLinks: [],
  },
];

export function getCapabilitiesByCategory(): Record<CapabilityCategory, Capability[]> {
  const grouped: Record<CapabilityCategory, Capability[]> = {
    technical: [],
    business: [],
    creative: [],
    research: [],
    communication: [],
    leadership: [],
  };
  capabilities.forEach((c) => {
    grouped[c.category].push(c);
  });
  return grouped;
}

export function getCapabilityById(id: string): Capability | undefined {
  return capabilities.find((c) => c.id === id);
}
