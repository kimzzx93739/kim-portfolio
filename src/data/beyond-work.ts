export interface BeyondWorkItem {
  id: string;
  title: string;
  subtitle: string;
  type: string;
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
}

export const beyondWorkStats = [
  { label: "摄影作品", value: "200+" },
  { label: "打卡城市", value: "12" },
  { label: "户外活动", value: "50+" },
];

export const beyondWorkItems: BeyondWorkItem[] = [
  {
    id: "photography",
    title: "Photography",
    subtitle: "城市 · 自然 · 人像",
    type: "photo",
    color: "#D6D0E8",
    icon: "Camera",
    description:
      "个人摄影作品，用镜头记录城市的呼吸与自然的节奏。",
    details: [],
    tags: ["摄影", "Lightroom", "构图", "光影"],
    assetDir: "/assets/beyond-work/photography",
    story:
      "摄影对我来说不只是按下快门，而是一种观察世界的方式。我喜欢在城市中寻找光影的交汇点，在自然里捕捉季节的更替。",
    location: "深圳",
    date: "2024",
    device: "iPhone / Canon",
    thoughts: "最好的相机是你随身带的那台。",
  },
  {
    id: "travel",
    title: "Travel",
    subtitle: "12 座城市 · 持续探索",
    type: "photo",
    color: "#E8D5C8",
    icon: "Plane",
    description:
      "用脚步丈量世界，每座城市都是一本打开的书。",
    details: [],
    tags: ["旅行", "城市", "文化", "美食"],
    assetDir: "/assets/beyond-work/travel",
    story:
      "每次旅行都像是给大脑做一次 reset。走进不同的街道，尝不同的食物，听不同的口音——这些都在悄悄拓宽我对「生活」的定义。",
    location: "12 座城市",
    date: "2023 — 2024",
    thoughts: "旅行的意义不是到达，而是在路上的那些瞬间。",
  },
  {
    id: "outdoor",
    title: "Outdoor",
    subtitle: "徒步 · 爬山 · 户外探索",
    type: "photo",
    color: "#C8DFD5",
    icon: "Mountain",
    description:
      "累计 50+ 次户外运动，在山野间找到内心的平静。",
    details: [],
    tags: ["爬山", "户外", "运动", "自然"],
    assetDir: "/assets/beyond-work/outdoor",
    story:
      "每次爬到山顶的那一刻，所有的疲惫都变成了值得。大自然是最好的老师——它教会我耐心，教会我敬畏，也教会我什么时候该停下来。",
    location: "深圳周边山脉",
    date: "持续进行中",
    thoughts: "山在那里，路在脚下。",
  },
  {
    id: "gallery",
    title: "Gallery",
    subtitle: "精选作品 · 喜欢的瞬间",
    type: "photo",
    color: "#E0D5E8",
    icon: "Image",
    description:
      "从 200+ 张作品中精选出最有故事感的瞬间。",
    details: [],
    tags: ["精选", "作品集", "瞬间", "审美"],
    assetDir: "/assets/beyond-work/gallery",
    story:
      "Gallery 里每一张照片背后都有一个故事。有些是等待了很久的光线，有些是转角遇到的惊喜，有些是和朋友一起创造的回忆。",
    location: "各地",
    date: "2023 — 2024",
    thoughts: "好的照片会说话。",
  },
];
