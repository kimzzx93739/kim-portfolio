export type ContentItemType = "photo" | "video" | "game" | "workflow" | "text";

export interface PlaygroundItem {
  id: string;
  title: string;
  subtitle: string;
  type: ContentItemType;
  color: string;
  icon: string;
  description: string;
  details: string[];
  tags: string[];
  assetDir?: string;
  story?: string;
  location?: string;
  date?: string;
  device?: string;
  thoughts?: string;
  overview?: string;
  timeline?: { year: string; steps: string[] };
  storyPhases?: { title: string; content: string }[];
  highlights?: string[];
  reflection?: string;
  demoUrl?: string;
  mediaMode?: "default" | "web-only";
  /** 是否展示内置的 HTML 游戏选择器（读取 html.ts 中的 htmlGames） */
  gameGallery?: boolean;
  /** 列表封面图；不填则回退到 assetDir 扫描结果 */
  cover?: string;
}

export const playgroundItems: PlaygroundItem[] = [
  {
    id: "ai-workflow",
    title: "AI Workflow",
    subtitle: "ComfyUI · Prompt · 自动化",
    type: "workflow",
    color: "#E8D5F0",
    icon: "Sparkles",
    description:
      "利用 ComfyUI、ChatGPT 等 AI 工具构建个人工作流，探索图片生成、视频生成、Prompt Engineering 在真实场景中的应用。",
    details: [
      "ComfyUI 图片生成工作流",
      "ChatGPT 辅助文案与代码",
      "AI 视频生成与后期",
      "Prompt Engineering 最佳实践",
      "工作自动化流程设计",
    ],
    tags: ["ComfyUI", "ChatGPT", "Prompt", "Automation"],
    assetDir: "/assets/playground/ai-workflow",
  },
  {
    id: "html-games",
    title: "HTML Games",
    subtitle: "自研互动网页",
    type: "game",
    color: "#D5E8D4",
    icon: "Gamepad2",
    description:
      "独立完成需求定义与产品设计，借助 AI 编程工具实现并迭代",
    details: [
      "需求定义·玩法设计",
      "大模型 API 接入与流式对话",
      "交互动画与音效",
      "提示词工程与安全边界",
    ],
    tags: ["HTML", "CSS", "JavaScript", "Game"],
    assetDir: "/assets/playground/html-game",
    cover: "/assets/playground/html-game/04/04.png",
    gameGallery: true,
    mediaMode: "web-only",
    overview:
      "独立完成需求定义与产品设计，借助 AI 编程工具实现并迭代。\n\n隐藏密钥就必须引入服务端，把 Key 设了额度上限并做了随时吊销的准备",
  },
  {
    id: "video-editing",
    title: "Video Editing",
    subtitle: "爆款视频 · 155.8w 使用",
    type: "video",
    color: "#D4DEE8",
    icon: "Film",
    description:
      "\"糖葫芦\" 视频成为爆款，视频号引用 100+ 次，抖音 155.8w 人使用该音乐。",
    details: [
      "剪映专业剪辑",
      "节奏控制与转场设计",
      "音乐搭配与卡点",
      "多平台分发策略",
    ],
    tags: ["剪映", "视频号", "抖音", "爆款"],
    assetDir: "/assets/playground/video-editing",
  },
  {
    id: "interesting-tools",
    title: "Interesting Tools",
    subtitle: "探索与收藏",
    type: "workflow",
    color: "#D0D8E8",
    icon: "Wrench",
    description:
      "日常探索发现的有趣工具和效率应用，持续更新中。",
    details: [
      "效率工具推荐",
      "设计资源收藏",
      "开发辅助工具",
      "AI 工具测评",
    ],
    tags: ["Tools", "Efficiency", "Discovery"],
  },
  {
    id: "phone-photography",
    title: "Phone Photography Companion",
    subtitle: "手机陪拍｜从 0 到 1",
    type: "workflow",
    color: "#E8D5D0",
    icon: "Camera",
    description:
      "大学期间敏锐洞察手机摄影陪拍的市场需求，从想法到变现的完整创业实践。",
    details: [
      "小红书内容验证",
      "私域流量搭建",
      "服务标准化流程",
      "持续盈利模式",
    ],
    tags: ["Entrepreneurship", "Marketing", "Photography", "Content Creation", "Service Design", "Growth", "Validation"],
    assetDir: "/assets/playground/phone-photography",
  },
];
