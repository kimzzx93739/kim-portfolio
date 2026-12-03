export interface HtmlGame {
  id: string;
  title: string;
  description: string;
  cover: string;
  folder: string;
  /** 线上体验地址；留空则使用 folder 下的 index.html */
  demoUrl?: string;
}

export const htmlGames: HtmlGame[] = [
    {
    id: "game-04",
    title: "轻体 · BMI 健康助手",
    description: "响应式健康工具网页，接入大模型 API 搭建 AI 健康助手",
    cover: "/assets/playground/html-game/04/04.png",
    folder: "/assets/playground/html-game/04/",
    demoUrl: "https://www.workbuddy.link/p/OMVd8m3mWc53kWkzN9hDmA?source=2",
  },
  {
    id: "game-03",
    title: "词了个词",
    description: "独立完成玩法设计与难度节奏，考研单词堆叠消 Word Stack",
    cover: "/assets/playground/html-game/03/03.jpg",
    folder: "/assets/playground/html-game/03/",
    demoUrl: "https://workbuddy.link/p/yZ9kFQjJYdWwxX3e99d5Yw?source=2",
  },
   {
    id: "game-01",
    title: "日历待办 work and life 翻转卡片",
    description: "自研互动小游戏",
    cover: "/assets/playground/html-game/01/01.png",
    folder: "/assets/playground/html-game/01/",
  },
   {
    id: "game-02",
    title: "生日解密闯关",
    description: "生日藏宝猜谜交互游戏，点击隐藏物品答题闯关",
    cover: "/assets/playground/html-game/02/02.png",
    folder: "/assets/playground/html-game/02/",
  },
];
