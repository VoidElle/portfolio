import portfolioImage from "../assets/portfolio.webp";
import sossoldiImage from "../assets/projects/sossoldi.webp";
import alphonseClubImage from "../assets/projects/alphonseClub.webp";
import openTecnosystemi from "../assets/projects/openTecnosystemi.webp";
import openPicoApp from "../assets/projects/openPicoApp.webp";
import openPicoLocalApi from "../assets/projects/openPicoLocalApi.webp";
import openPolarisLocalApi from "../assets/projects/openPolarisLocalApi.webp";
import blackTheoryImage from "../assets/projects/blackTheory.webp";
import gymnalyzerImage from "../assets/projects/gymnalyzer.webp";
import hassLlmWatchdogImage from "../assets/projects/hassLlmWatchdog.webp";
import hassOpenIalarmMkImage from "../assets/projects/hassOpenIalarmMk.webp";
import openIalarmMkLocalApiImage from "../assets/projects/openIalarmMkLocalApi.webp";
import whatIDidImage from "../assets/projects/whatIDid.webp";
import zigbeeMeshHealthImage from "../assets/projects/zigbeeMeshHealth.png";
import jiraStandupSkillImage from "../assets/projects/jiraStandupSkill.svg";
import openAulaF75ApiImage from "../assets/projects/openAulaF75Api.webp";
import expoSelfSignedHttpsImage from "../assets/projects/expoSelfSignedHttps.webp";
import dabEsyboxLocalBridgeImage from "../assets/projects/dabEsyboxLocalBridge.webp";
import hassTtsFallbackImage from "../assets/projects/hassTtsFallback.svg";
import tuscanyCupCheckerImage from "../assets/projects/tuscanyCupChecker.webp";
import avvaleLogomark from "../assets/projects/avvaleLogomark.png";
import hassOpenEcovacsImage from "../assets/projects/hassOpenEcovacs.webp";
import soilcueImage from "../assets/projects/soilcue.webp";

// Display order of the groups on the all-projects page.
export const PROJECT_CATEGORIES = ['mobile', 'smart-home', 'libraries', 'web', 'tools'] as const;
export type ProjectCategory = typeof PROJECT_CATEGORIES[number];

export interface Project {
    id: number;
    title: string;
    category: ProjectCategory;
    imgUrl?: string;
    imgDarkUrl?: string;
    imgContain?: boolean;
    stack: string[];
    link?: string;
    source?: string;
    caseStudy?: string;
}

const portfolio: Project[] = [
    {
        id: 15,
        title: "Avvale Projects",
        category: "mobile",
        imgUrl: avvaleLogomark,
        imgContain: true,
        stack: ["Flutter", "Dart", "React Native", "Expo", "TypeScript", "Kotlin", "Java", "Jetpack Compose", "Firebase", "Android", "iOS"],
        caseStudy: "avvale-projects"
    },
    {
        id: 22,
        title: "Soilcue",
        category: "mobile",
        imgUrl: soilcueImage,
        stack: ["Flutter", "Dart", "SQLite", "Android", "iOS"],
        link: "https://www.soilcue.lucadelcorona.com",
        caseStudy: "soilcue"
    },
    {
        id: 21,
        title: "Hass Open Ecovacs",
        category: "smart-home",
        imgUrl: hassOpenEcovacsImage,
        stack: ["Python", "Home Assistant", "JavaScript"],
        link: "https://github.com/VoidElle/hass-open-ecovacs",
        caseStudy: "hass-open-ecovacs"
    },
    {
        id: 20,
        title: "Open AULA F75 API",
        category: "libraries",
        imgUrl: openAulaF75ApiImage,
        stack: ["Python", "USB HID", "Bluetooth LE"],
        link: "https://github.com/VoidElle/open-aula-f75-api",
        caseStudy: "open-aula-f75-api"
    },
    {
        id: 19,
        title: "Expo Self-Signed HTTPS",
        category: "libraries",
        imgUrl: expoSelfSignedHttpsImage,
        stack: ["Expo", "React Native", "TypeScript", "Swift", "Kotlin", "iOS", "Android"],
        link: "https://github.com/VoidElle/expo-self-signed-https",
        caseStudy: "expo-self-signed-https"
    },
    {
        id: 18,
        title: "DAB Esybox Local Bridge",
        category: "smart-home",
        imgUrl: dabEsyboxLocalBridgeImage,
        stack: ["ESPHome", "ESP32", "C++", "Bluetooth LE", "Home Assistant"],
        link: "https://github.com/VoidElle/dab-esybox-local-bridge",
        caseStudy: "dab-esybox-local-bridge"
    },
    {
        id: 17,
        title: "Hass TTS Fallback",
        category: "smart-home",
        imgUrl: hassTtsFallbackImage,
        imgContain: true,
        stack: ["Python", "Home Assistant"],
        link: "https://github.com/VoidElle/hass-tts-fallback",
        caseStudy: "hass-tts-fallback"
    },
    {
        id: 16,
        title: "Tuscany CUP Periodic Checker",
        category: "tools",
        imgUrl: tuscanyCupCheckerImage,
        stack: ["Python", "Telegram", "Docker", "Home Assistant"],
        link: "https://github.com/VoidElle/tuscany-CUP-periodic-checker",
        caseStudy: "tuscany-cup-periodic-checker"
    },
    {
        id: 14,
        title: "Zigbee Mesh Health",
        category: "smart-home",
        imgUrl: zigbeeMeshHealthImage,
        imgContain: true,
        stack: ["JavaScript", "Zigbee2MQTT"],
        link: "https://github.com/VoidElle/zigbee-mesh-health",
        caseStudy: "zigbee-mesh-health"
    },
    {
        id: 13,
        title: "Jira Standup Skill",
        category: "tools",
        imgUrl: jiraStandupSkillImage,
        imgContain: true,
        stack: ["MCP", "AI"],
        link: "https://github.com/VoidElle/jira-standup-skill",
        caseStudy: "jira-standup-skill"
    },
    {
        id: 12,
        title: "Hass LLM Watchdog",
        category: "smart-home",
        imgUrl: hassLlmWatchdogImage,
        imgContain: true,
        stack: ["Python", "Home Assistant"],
        link: "https://github.com/VoidElle/hass-llm-watchdog",
        caseStudy: "hass-llm-watchdog"
    },
    {
        id: 11,
        title: "Hass Open iAlarm MK",
        category: "smart-home",
        imgUrl: hassOpenIalarmMkImage,
        stack: ["Python", "Home Assistant"],
        link: "https://github.com/VoidElle/hass-open-ialarm-mk",
        caseStudy: "hass-open-ialarm-mk"
    },
    {
        id: 10,
        title: "Open iAlarm MK Local API",
        category: "libraries",
        imgUrl: openIalarmMkLocalApiImage,
        stack: ["Python", "TCP"],
        link: "https://github.com/VoidElle/open-ialarm-mk-local-api",
        caseStudy: "open-ialarm-mk-local-api"
    },
    {
        id: 9,
        title: "What I Did",
        category: "web",
        imgUrl: whatIDidImage,
        stack: ["TypeScript", "Tauri"],
        link: "https://github.com/VoidElle/what-i-did",
        caseStudy: "what-i-did"
    },
    {
        id: 8,
        title: "Gymnalyzer",
        category: "web",
        imgUrl: gymnalyzerImage,
        stack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL"],
        link: "https://www.gymnalyzer.com",
        caseStudy: "gymnalyzer"
    },
    {
        id: 7,
        title: "Open Tecnosystemi",
        category: "smart-home",
        imgUrl: openTecnosystemi,
        stack: ["Python", "Home assistant"],
        link: "https://github.com/VoidElle/hass-open-tecnosystemi",
        caseStudy: "open-tecnosystemi"
    },
    {
        id: 6,
        title: "Open Pico Local API",
        category: "libraries",
        imgUrl: openPicoLocalApi,
        stack: ["Python", "UDP"],
        link: "https://github.com/VoidElle/open-pico-local-api",
        caseStudy: "open-pico-local-api"
    },
    {
        id: 5,
        title: "Open Polaris Local API",
        category: "libraries",
        imgUrl: openPolarisLocalApi,
        stack: ["Python", "TCP"],
        link: "https://github.com/VoidElle/open-polaris-local-api",
        caseStudy: "open-polaris-local-api"
    },
    {
        id: 4,
        title: "Black Theory",
        category: "mobile",
        imgUrl: blackTheoryImage,
        stack: ["Flutter", "Dart", "Android", "iOS"],
        link: "https://github.com/VoidElle/black-theory",
        caseStudy: "black-theory"
    },
    {
        id: 3,
        title: "Open Pico App",
        category: "mobile",
        imgUrl: openPicoApp,
        stack: ["Flutter", "Dart", "Android", "iOS"],
        link: "https://github.com/VoidElle/open-pico-app",
        caseStudy: "open-pico-app"
    },
    {
        id: 2,
        title: "Alphonse Club",
        category: "web",
        imgUrl: alphonseClubImage,
        stack: ["Next.js", "React", "Typescript", "Tailwind CSS", "Supabase", "Clerk"],
        caseStudy: "alphonse-club"
    },
    {
        id: 1,
        title: "Sossoldi",
        category: "mobile",
        imgUrl: sossoldiImage,
        stack: ["Flutter", "Dart", "Android", "iOS"],
        link: "https://rip-comm.github.io/sossoldi/",
        source: "https://github.com/RIP-Comm/sossoldi",
        caseStudy: "sossoldi"
    },
    {
        id: 0,
        title: "Portfolio",
        category: "web",
        imgUrl: portfolioImage,
        stack: ["React", "Javascript", "Tailwind CSS"],
        link: "https://github.com/VoidElle/Portfolio",
        caseStudy: "portfolio"
    },
];

// Shown on the home page, in this order: Avvale, the most popular projects, then the newest.
const FEATURED_IDS = [15, 7, 6, 5, 22, 21];
export const featuredProjects = FEATURED_IDS.map((id) => {
    const project = portfolio.find((p) => p.id === id);
    if (!project) throw new Error(`Featured project ${id} not found`);
    return project;
});

export default portfolio;
