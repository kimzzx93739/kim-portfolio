export type ProjectCategory =
  | "internship"
  | "project"
  | "competition"
  | "research"
  | "part-time"
  | "teaching";

export interface ProjectSkill {
  name: string;
  level: number;
}

export interface ProjectImages {
  cover?: string;
  gallery?: string[];
  certificate?: string;
  document?: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  company: string;
  category: ProjectCategory;
  time: string;
  description: string;
  highlights: string[];
  tags: string[];
  skills: ProjectSkill[];
  images: ProjectImages;
  assetDir?: string;
  capabilityMap: ProjectSkill[];
  explorerPerspective?: {
    behindTheScenes: string;
    interestingStory: string;
    lessonsLearned: string;
    whatILearned: string;
  };
}

export interface ProjectCategoryDef {
  id: ProjectCategory;
  label: string;
}

export const projectCategories: ProjectCategoryDef[] = [
  { id: "internship", label: "Internship" },
  { id: "project", label: "Project" },
  { id: "competition", label: "Competition" },
  { id: "research", label: "Research" },
  { id: "part-time", label: "Part-time" },
  { id: "teaching", label: "Teaching" },
];

export const projects: Project[] = [
  {
    id: "gmd-linear",
    title: "GMD-Linear",
    subtitle: "第二作者 · EI 检索",
    company: "GMD-Linear",
    category: "research",
    time: "2025.02",
    description: "EI 检索论文发表，实验设计与数据可视化，数学建模与算法优化，论文写作与学术规范。",
    highlights: [
      "EI 检索论文发表",
      "实验设计与数据可视化",
      "数学建模与算法优化",
      "论文写作与学术规范",
    ],
    tags: ["EI", "论文", "数学建模", "数据可视化"],
    skills: [
      { name: "Research", level: 4 },
      { name: "Mathematical Modeling", level: 4 },
      { name: "Data Visualization", level: 5 },
      { name: "Academic Writing", level: 4 },
      { name: "Experiment Design", level: 4 },
    ],
    images: {},
    assetDir: "/assets/projects/research",
    capabilityMap: [
      { name: "Mathematical Modeling", level: 4 },
      { name: "Data Visualization", level: 5 },
      { name: "Academic Writing", level: 4 },
      { name: "Experiment Design", level: 4 },
    ],
    explorerPerspective: {
      behindTheScenes: "这是我的第一篇学术论文。从零开始学习文献综述、实验设计、数据可视化的全过程。",
      interestingStory: "论文投稿被拒过一次，根据审稿意见重做了整个数据分析部分后重新提交，最终被 EI 期刊收录。",
      lessonsLearned: "学术写作最重要的不是文笔，而是逻辑。每一句话都要有数据支撑。",
      whatILearned: "学会了用数学建模的方法解决实际问题，也理解了学术发表的完整流程。",
    },
  },
  {
    id: "mowei",
    title: "深圳模微半导体",
    subtitle: "产品助理",
    company: "深圳模微半导体",
    category: "internship",
    time: "2026.03 — 至今",
    description: "负责 Apple Find My 认证产品线管理，对接 6 家客户，推进 13 个认证项目，协调芯片方案选型与客户端需求匹配。",
    highlights: [
      "负责 Apple Find My 认证产品线管理以及功能测试",
      "对接 6 家客户，推进 13 个认证项目",
      "建立 9 套认证流程与模板，解决送检前卡点问题",
    ],
    tags: ["Apple Find My", "项目管理", "认证", "测试"],
    skills: [
      { name: "Product", level: 4 },
      { name: "Communication", level: 4 },
      { name: "Hardware", level: 3 },
      { name: "Firmware", level: 4 },
      { name: "Project Management", level: 5 },
      { name: "Requirement Analysis", level: 4 },
    ],
    images: {},
    assetDir: "/assets/projects/semimodule",
    capabilityMap: [
      { name: "Product", level: 4 },
      { name: "Communication", level: 4 },
      { name: "Hardware", level: 3 },
      { name: "Firmware", level: 4 },
      { name: "Project Management", level: 5 },
      { name: "Requirement Analysis", level: 4 },
    ],
    explorerPerspective: {
      behindTheScenes: "第一次接触 Apple 认证体系时，完全不知道 MFi、Find My 这些术语是什么意思。花了两周时间把 Apple 的技术文档全部读了一遍。",
      interestingStory: "有一个客户的产品反复认证失败，我逐帧分析了 Apple 的测试报告，最终发现是天线布局的问题。",
      lessonsLearned: "做产品不只是画原型图，更多的是理解技术约束和客户需求之间的平衡。",
      whatILearned: "硬件产品的认证流程比软件复杂得多，每个细节都可能影响最终结果。",
    },
  },
  {
    id: "lanboyi",
    title: "江西澜柏屹传媒",
    subtitle: "数据分析助理",
    company: "江西澜柏屹传媒科技",
    category: "internship",
    time: "2025.10 — 2025.12",
    description: "搭建 Python 爬虫系统，采集 1000+ 条用户评论，基于评论数据生成营销策略 Roadmap，数据可视化报告辅助品牌决策。",
    highlights: [
      "搭建 Python 爬虫系统，采集 1000+ 条用户评论",
      "基于评论数据生成营销策略 Roadmap",
      "数据可视化报告辅助品牌决策",
    ],
    tags: ["Python", "数据爬虫", "营销策略"],
    skills: [
      { name: "Data Analysis", level: 5 },
      { name: "Python", level: 4 },
      { name: "Web Scraping", level: 4 },
      { name: "Marketing", level: 3 },
      { name: "Visualization", level: 4 },
      { name: "Business Thinking", level: 3 },
    ],
    images: {},
    assetDir: "/assets/projects/lanboyi",
    capabilityMap: [
      { name: "Data Analysis", level: 5 },
      { name: "Python", level: 4 },
      { name: "Web Scraping", level: 4 },
      { name: "Marketing", level: 3 },
      { name: "Visualization", level: 4 },
      { name: "Business Thinking", level: 3 },
    ],
    explorerPerspective: {
      behindTheScenes: "这是我第一次用 Python 做真实商业项目。之前只是在教程里写过爬虫，这次要处理反爬、数据清洗、可视化一整套流程。",
      interestingStory: "爬虫上线第一天就被目标网站封了 IP，紧急加了代理池和随机 User-Agent 后才稳定运行。",
      lessonsLearned: "数据的价值不在于量多，而在于你能不能从中找到能指导决策的 insight。",
      whatILearned: "从 raw data 到 actionable insight 的完整链路，是数据分析最有魅力的地方。",
    },
  },
  {
    id: "meijia",
    title: "美嘉小鹿科技",
    subtitle: "产品助理",
    company: "上海美嘉小鹿科技",
    category: "internship",
    time: "2025.06 — 2025.10",
    description: "运用 DOE 实验设计方法提升产品指标 20%，输出标准化 SOP 操作流程文档，推动签约转化率提升 20%。",
    highlights: [
      "运用 DOE 实验设计方法提升产品指标 20%",
      "输出标准化 SOP 操作流程文档",
      "推动签约转化率提升 20%",
    ],
    tags: ["DOE", "SOP", "转化优化"],
    skills: [
      { name: "Product", level: 5 },
      { name: "SOP", level: 4 },
      { name: "DOE", level: 4 },
      { name: "Data Analysis", level: 3 },
      { name: "Cross-team Collaboration", level: 4 },
    ],
    images: {},
    assetDir: "/assets/projects/meijia",
    capabilityMap: [
      { name: "Product", level: 5 },
      { name: "SOP", level: 4 },
      { name: "DOE", level: 4 },
      { name: "Data Analysis", level: 3 },
      { name: "Cross-team Collaboration", level: 4 },
    ],
    explorerPerspective: {
      behindTheScenes: "DOE（实验设计）是我入职后学到的第一个方法论。之前从没听说过，是从一篇博客开始自学的。",
      interestingStory: "用 DOE 方法做了一次 A/B 测试，结果和直觉完全相反——用户行为真的不能靠猜。",
      lessonsLearned: "SOP 不是官僚主义，它是把经验变成可复制流程的最佳方式。",
      whatILearned: "产品决策应该用数据说话，而不是凭感觉。这是我在美嘉学到最重要的一课。",
    },
  },
  {
    id: "youzhimaque",
    title: "有只麻雀教育",
    subtitle: "项目指导老师",
    company: "南昌有只麻雀教育",
    category: "teaching",
    time: "2024.09 — 2025.06",
    description: "设计并交付物理启蒙系列课程，累计指导 30 名学生完成课程学习，课程满意度与续报率均达预期。",
    highlights: [
      "设计并交付物理启蒙系列课程",
      "累计指导 30 名学生完成课程学习",
      "课程满意度与续报率均达预期",
    ],
    tags: ["课程设计", "教学", "物理启蒙"],
    skills: [
      { name: "Course Design", level: 4 },
      { name: "Teaching", level: 4 },
      { name: "Communication", level: 4 },
      { name: "Content Creation", level: 3 },
    ],
    images: {},
    assetDir: "/assets/projects/teaching",
    capabilityMap: [
      { name: "Course Design", level: 4 },
      { name: "Teaching", level: 4 },
      { name: "Communication", level: 4 },
      { name: "Content Creation", level: 3 },
    ],
    explorerPerspective: {
      behindTheScenes: "第一次站在讲台上面对 30 个学生时，有一些紧张。但第二节课后就找到了节奏。",
      interestingStory: "有个学生一开始对物理完全没兴趣，后来因为一个实验操作动手操作爱上了这门课。",
      lessonsLearned: "教别人是最好的学习方式。为了回答学生的问题，我把很多知识点重新梳理了一遍。",
      whatILearned: "好的教学不是灌输知识，而是点燃好奇心。",
    },
  },
  {
    id: "stm32",
    title: "基于STM32 多功能闹钟",
    subtitle: "项目负责人",
    company: "基于STM32 多功能闹钟",
    category: "project",
    time: "2025.04 — 2025.05",
    description: "基于 STM32 的低功耗多功能闹钟设计，负责硬件选型、电路设计与固件开发，整机功耗控制在 0.5mW 以下。",
    highlights: [
      "基于 STM32 的低功耗多功能闹钟设计",
      "负责硬件选型、电路设计与固件开发",
      "整机功耗控制在 0.5mW 以下",
    ],
    tags: ["STM32", "硬件", "低功耗"],
    skills: [
      { name: "Embedded Systems", level: 5 },
      { name: "C Programming", level: 4 },
      { name: "Hardware Design", level: 4 },
      { name: "Low Power Design", level: 3 },
      { name: "PCB Layout", level: 4 },
    ],
    images: {},
    assetDir: "/assets/projects/stm32",
    capabilityMap: [
      { name: "Embedded Systems", level: 5 },
      { name: "C Programming", level: 4 },
      { name: "Hardware Design", level: 4 },
      { name: "Low Power Design", level: 3 },
      { name: "PCB Layout", level: 4 },
    ],
    explorerPerspective: {
      behindTheScenes: "学校只系统学习了 51 单片机，但想要再深入学习一下。",
      interestingStory: "功耗一直降不下来，排查了三天发现是一个 GPIO 没配置成输入模式，漏了 0.3mA。",
      lessonsLearned: "硬件调试和软件不一样，不能设断点。要学会用万用表和示波器'看到'电流。",
      whatILearned: "低功耗设计不是选个低功耗芯片就行，而是每个引脚、每行代码都要考虑功耗。",
    },
  },
  {
    id: "jianlibao",
    title: "健力宝校园产品推广",
    subtitle: "项目负责人",
    company: "健力宝校园产品推广",
    category: "project",
    time: "2025.03 — 2025.03",
    description: "策划并执行校园品牌推广方案，完成 500 份问卷调研与数据分析，新媒体内容获 2000+ 阅读量。",
    highlights: [
      "策划并执行校园品牌推广方案",
      "完成 500 份问卷调研与数据分析",
      "新媒体内容获 2000+ 阅读量",
    ],
    tags: ["品牌推广", "问卷调研", "新媒体"],
    skills: [
      { name: "Marketing", level: 4 },
      { name: "Data Analysis", level: 4 },
      { name: "Content Creation", level: 4 },
      { name: "Project Management", level: 3 },
      { name: "Survey Design", level: 4 },
    ],
    images: {},
    assetDir: "/assets/projects/jianlibao",
    capabilityMap: [
      { name: "Marketing", level: 4 },
      { name: "Data Analysis", level: 4 },
      { name: "Content Creation", level: 4 },
      { name: "Project Management", level: 3 },
      { name: "Survey Design", level: 4 },
    ],
    explorerPerspective: {
      behindTheScenes: "这是我第一次做校园推广。从零开始做问卷设计、数据分析、内容策划，虽然团队只有几个人，但麻雀虽小五脏俱全。",
      interestingStory: "新媒体内容发布后第二天早上醒来发现阅读量破了 2000，那种兴奋感至今记得。",
      lessonsLearned: "推广的核心不是曝光量，而是精准触达目标用户。500 份有效问卷比 5000 次无效曝光更有价值。",
      whatILearned: "品牌推广需要数据驱动，不是拍脑袋想创意。",
    },
  },
];

export const skillCategories = {
  title: "Skills",
  subtitle: "硬技能 · 认证 · 软技能",
  categories: [
    {
      title: "硬技能",
      icon: "Monitor",
      items: ["Office", "Visio", "PS", "Lightroom", "Python", "C", "ComfUI AI", "STM32", "爬虫", "数据可视化"],
    },
    {
      title: "认证",
      icon: "Award",
      items: ["HarmonyOS 应用开发者", "鲸鸿动能广告营销", "CET-4"],
    },
    {
      title: "软技能",
      icon: "Users",
      items: ["用户沟通", "社群运营", "团队协作", "数据驱动", "快速学习", "审美与文字功底"],
    },
  ],
};
