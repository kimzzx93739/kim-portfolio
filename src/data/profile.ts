export interface Profile {
  name: string;
  subtitle: string;
  handle: string;
  status: string;
  age: string;
  avatar: {
    large: string;
    small: string;
  };
  contact: {
    phone: string;
    email: string;
    xiaohongshu: string;
    location: string;
  };
  resume: {
    image: string;
    pdfCn: string;
    pdfEn: string;
  };
  sidebar: {
    label: string;
    greeting: string;
    subtitle: string;
  };
  navItems: {
    id: string;
    label: string;
    icon: string;
  }[];
  profileCard: {
    statusItems: {
      icon: string;
      text: string;
    }[];
  };
  aboutMe: {
    operatingMode: {
      label: string;
      description: string;
      relatedProjects: string[];
      relatedSkills: string[];
    };
    currentMission: string;
    currentLearning: string[];
  };
}

export const profile: Profile = {
  name: "张子轩",
  subtitle: "Curious Builder.",
  handle: "Kim",
  status: "Available",
  age: "23",
  avatar: {
    large: "",
    small: "",
  },
  contact: {
    phone: "16679081541",
    email: "1595552802@qq.com",
    xiaohongshu: "@Chen_Kii",
    location: "Shenzhen",
  },
  resume: {
    image: "/assets/resume/01.jpg",
    pdfCn: "/assets/resume/张子轩_项目_产品简历.pdf",
    pdfEn: "",
  },
  sidebar: {
    label: "Portfolio",
    greeting: "张子轩",
    subtitle: "Curious Builder.",
  },
  navItems: [
    { id: "projects", label: "Projects", icon: "Briefcase" },
    { id: "capability-map", label: "Capability Map", icon: "GitBranch" },
    { id: "playground", label: "Playground", icon: "FlaskConical" },
    { id: "life", label: "Beyond Work", icon: "BookHeart" },
  ],
  profileCard: {
    statusItems: [
      { icon: "📍", text: "Shenzhen" },
      { icon: "🔨", text: "Curious Builder" },
      { icon: "🌱", text: "Always Learning" },
    ],
  },
  aboutMe: {
    operatingMode: {
      label: "INTJ",
      description:
        "Strategic thinker who builds systems, not just products. I approach problems by decomposing them into manageable parts, designing the architecture first, then executing with precision. This mindset drives how I plan projects, design products, and write code.",
      relatedProjects: ["gmd-linear", "stm32", "mowei"],
      relatedSkills: ["product-thinking", "research", "problem-solving"],
    },
    currentMission: "Building Better Products.",
    currentLearning: ["Three.js", "Next.js", "Motion"],
  },
};
