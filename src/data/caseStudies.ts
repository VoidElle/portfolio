import openAulaF75ApiImage from "../assets/projects/openAulaF75Api.webp";
import expoSelfSignedHttpsImage from "../assets/projects/expoSelfSignedHttps.webp";
import dabEsyboxLocalBridgeImage from "../assets/projects/dabEsyboxLocalBridge.webp";
import hassTtsFallbackImage from "../assets/projects/hassTtsFallback.svg";
import tuscanyCupCheckerImage from "../assets/projects/tuscanyCupChecker.webp";
import zigbeeMeshHealthImage from "../assets/projects/zigbeeMeshHealth.png";
import hassLlmWatchdogImage from "../assets/projects/hassLlmWatchdog.webp";
import sossoldiImage from "../assets/projects/sossoldi.webp";
import hassOpenIalarmMkImage from "../assets/projects/hassOpenIalarmMk.webp";
import openIalarmMkLocalApiImage from "../assets/projects/openIalarmMkLocalApi.webp";
import whatIDidImage from "../assets/projects/whatIDid.webp";
import gymnalyzerImage from "../assets/projects/gymnalyzer.webp";
import openTecnosystemiImage from "../assets/projects/openTecnosystemi.webp";
import openPicoLocalApiImage from "../assets/projects/openPicoLocalApi.webp";
import openPolarisLocalApiImage from "../assets/projects/openPolarisLocalApi.webp";
import blackTheoryImage from "../assets/projects/blackTheory.webp";
import openPicoAppImage from "../assets/projects/openPicoApp.webp";
import alphonseClubImage from "../assets/projects/alphonseClub.webp";
import portfolioImage from "../assets/portfolio.webp";
import avvaleLogoLight from "../assets/projects/avvaleLogoLight.png";
import avvaleLogoDark from "../assets/projects/avvaleLogoDark.png";
import hassOpenEcovacsImage from "../assets/projects/hassOpenEcovacs.webp";
import soilcueImage from "../assets/projects/soilcue.webp";

export interface CaseStudySection {
    id: string;
    titleKey: string;
    bodyKey: string;
    bulletsKey?: string;
    calloutKey?: string;
}

export interface CaseStudy {
    slug: string;
    projectId: number;
    title: string;
    subtitleKey: string;
    roleKey: string;
    stack: string[];
    coverImg?: string;
    coverImgDark?: string;
    coverContain?: boolean;
    coverCaptionKey?: string;
    liveUrl?: string;
    sourceUrl?: string;
    sections: CaseStudySection[];
}

export const caseStudies: CaseStudy[] = [
    {
        slug: "avvale-projects",
        projectId: 15,
        title: "Avvale Projects",
        subtitleKey: "caseStudies.avvale-projects.subtitle",
        roleKey: "caseStudies.avvale-projects.role",
        stack: ["Flutter", "Dart", "React Native", "Expo", "TypeScript", "Kotlin", "Java", "Jetpack Compose", "Firebase", "Android", "iOS"],
        coverImg: avvaleLogoLight,
        coverImgDark: avvaleLogoDark,
        coverCaptionKey: "caseStudies.avvale-projects.coverCaption",
        sections: [
            {
                id: "overview",
                titleKey: "caseStudies.avvale-projects.sections.overview.title",
                bodyKey: "caseStudies.avvale-projects.sections.overview.body"
            },
            {
                id: "stack",
                titleKey: "caseStudies.avvale-projects.sections.stack.title",
                bodyKey: "caseStudies.avvale-projects.sections.stack.body",
                calloutKey: "caseStudies.avvale-projects.sections.stack.callout"
            },
            {
                id: "insurance-app",
                titleKey: "caseStudies.avvale-projects.sections.insurance-app.title",
                bodyKey: "caseStudies.avvale-projects.sections.insurance-app.body",
                bulletsKey: "caseStudies.avvale-projects.sections.insurance-app.bullets"
            },
            {
                id: "home-charging",
                titleKey: "caseStudies.avvale-projects.sections.home-charging.title",
                bodyKey: "caseStudies.avvale-projects.sections.home-charging.body",
                bulletsKey: "caseStudies.avvale-projects.sections.home-charging.bullets"
            },
            {
                id: "charging-network",
                titleKey: "caseStudies.avvale-projects.sections.charging-network.title",
                bodyKey: "caseStudies.avvale-projects.sections.charging-network.body",
                bulletsKey: "caseStudies.avvale-projects.sections.charging-network.bullets"
            },
            {
                id: "field-tool",
                titleKey: "caseStudies.avvale-projects.sections.field-tool.title",
                bodyKey: "caseStudies.avvale-projects.sections.field-tool.body",
                bulletsKey: "caseStudies.avvale-projects.sections.field-tool.bullets"
            },
            {
                id: "device-test",
                titleKey: "caseStudies.avvale-projects.sections.device-test.title",
                bodyKey: "caseStudies.avvale-projects.sections.device-test.body",
                bulletsKey: "caseStudies.avvale-projects.sections.device-test.bullets"
            },
            {
                id: "dashboards",
                titleKey: "caseStudies.avvale-projects.sections.dashboards.title",
                bodyKey: "caseStudies.avvale-projects.sections.dashboards.body",
                bulletsKey: "caseStudies.avvale-projects.sections.dashboards.bullets"
            },
            {
                id: "document-workflow",
                titleKey: "caseStudies.avvale-projects.sections.document-workflow.title",
                bodyKey: "caseStudies.avvale-projects.sections.document-workflow.body",
                bulletsKey: "caseStudies.avvale-projects.sections.document-workflow.bullets"
            },
            {
                id: "challenges",
                titleKey: "caseStudies.avvale-projects.sections.challenges.title",
                bodyKey: "caseStudies.avvale-projects.sections.challenges.body",
                bulletsKey: "caseStudies.avvale-projects.sections.challenges.bullets"
            },
            {
                id: "outcome",
                titleKey: "caseStudies.avvale-projects.sections.outcome.title",
                bodyKey: "caseStudies.avvale-projects.sections.outcome.body"
            }
        ]
    },
    {
        slug: "soilcue",
        projectId: 22,
        title: "Soilcue",
        subtitleKey: "caseStudies.soilcue.subtitle",
        roleKey: "caseStudies.soilcue.role",
        stack: ["Flutter", "Dart", "SQLite", "Android", "iOS"],
        coverImg: soilcueImage,
        coverCaptionKey: "caseStudies.soilcue.coverCaption",
        liveUrl: "https://www.soilcue.lucadelcorona.com",
        sections: [
            {
                id: "overview",
                titleKey: "caseStudies.soilcue.sections.overview.title",
                bodyKey: "caseStudies.soilcue.sections.overview.body"
            },
            {
                id: "stack",
                titleKey: "caseStudies.soilcue.sections.stack.title",
                bodyKey: "caseStudies.soilcue.sections.stack.body",
                calloutKey: "caseStudies.soilcue.sections.stack.callout"
            },
            {
                id: "how-it-works",
                titleKey: "caseStudies.soilcue.sections.how-it-works.title",
                bodyKey: "caseStudies.soilcue.sections.how-it-works.body",
                bulletsKey: "caseStudies.soilcue.sections.how-it-works.bullets"
            },
            {
                id: "challenges",
                titleKey: "caseStudies.soilcue.sections.challenges.title",
                bodyKey: "caseStudies.soilcue.sections.challenges.body",
                bulletsKey: "caseStudies.soilcue.sections.challenges.bullets"
            },
            {
                id: "outcome",
                titleKey: "caseStudies.soilcue.sections.outcome.title",
                bodyKey: "caseStudies.soilcue.sections.outcome.body"
            }
        ]
    },
    {
        slug: "hass-open-ecovacs",
        projectId: 21,
        title: "Hass Open Ecovacs",
        subtitleKey: "caseStudies.hass-open-ecovacs.subtitle",
        roleKey: "caseStudies.hass-open-ecovacs.role",
        stack: ["Python", "Home Assistant", "JavaScript"],
        coverImg: hassOpenEcovacsImage,
        coverCaptionKey: "caseStudies.hass-open-ecovacs.coverCaption",
        sourceUrl: "https://github.com/VoidElle/hass-open-ecovacs",
        sections: [
            {
                id: "overview",
                titleKey: "caseStudies.hass-open-ecovacs.sections.overview.title",
                bodyKey: "caseStudies.hass-open-ecovacs.sections.overview.body"
            },
            {
                id: "stack",
                titleKey: "caseStudies.hass-open-ecovacs.sections.stack.title",
                bodyKey: "caseStudies.hass-open-ecovacs.sections.stack.body",
                calloutKey: "caseStudies.hass-open-ecovacs.sections.stack.callout"
            },
            {
                id: "how-it-works",
                titleKey: "caseStudies.hass-open-ecovacs.sections.how-it-works.title",
                bodyKey: "caseStudies.hass-open-ecovacs.sections.how-it-works.body",
                bulletsKey: "caseStudies.hass-open-ecovacs.sections.how-it-works.bullets"
            },
            {
                id: "challenges",
                titleKey: "caseStudies.hass-open-ecovacs.sections.challenges.title",
                bodyKey: "caseStudies.hass-open-ecovacs.sections.challenges.body",
                bulletsKey: "caseStudies.hass-open-ecovacs.sections.challenges.bullets"
            },
            {
                id: "outcome",
                titleKey: "caseStudies.hass-open-ecovacs.sections.outcome.title",
                bodyKey: "caseStudies.hass-open-ecovacs.sections.outcome.body"
            }
        ]
    },
    {
        slug: "open-aula-f75-api",
        projectId: 20,
        title: "Open AULA F75 API",
        subtitleKey: "caseStudies.open-aula-f75-api.subtitle",
        roleKey: "caseStudies.open-aula-f75-api.role",
        stack: ["Python",  "USB HID",  "Bluetooth LE"],
        coverImg: openAulaF75ApiImage,
        coverCaptionKey: "caseStudies.open-aula-f75-api.coverCaption",
        sourceUrl: "https://github.com/VoidElle/open-aula-f75-api",
        sections: [
            {
                id: "overview",
                titleKey: "caseStudies.open-aula-f75-api.sections.overview.title",
                bodyKey: "caseStudies.open-aula-f75-api.sections.overview.body"
            },
            {
                id: "stack",
                titleKey: "caseStudies.open-aula-f75-api.sections.stack.title",
                bodyKey: "caseStudies.open-aula-f75-api.sections.stack.body",
                calloutKey: "caseStudies.open-aula-f75-api.sections.stack.callout"
            },
            {
                id: "how-it-works",
                titleKey: "caseStudies.open-aula-f75-api.sections.how-it-works.title",
                bodyKey: "caseStudies.open-aula-f75-api.sections.how-it-works.body",
                bulletsKey: "caseStudies.open-aula-f75-api.sections.how-it-works.bullets"
            },
            {
                id: "challenges",
                titleKey: "caseStudies.open-aula-f75-api.sections.challenges.title",
                bodyKey: "caseStudies.open-aula-f75-api.sections.challenges.body",
                bulletsKey: "caseStudies.open-aula-f75-api.sections.challenges.bullets"
            },
            {
                id: "outcome",
                titleKey: "caseStudies.open-aula-f75-api.sections.outcome.title",
                bodyKey: "caseStudies.open-aula-f75-api.sections.outcome.body"
            }
        ]
    },
    {
        slug: "expo-self-signed-https",
        projectId: 19,
        title: "Expo Self-Signed HTTPS",
        subtitleKey: "caseStudies.expo-self-signed-https.subtitle",
        roleKey: "caseStudies.expo-self-signed-https.role",
        stack: ["Expo",  "React Native",  "TypeScript",  "Swift",  "Kotlin",  "iOS",  "Android"],
        coverImg: expoSelfSignedHttpsImage,
        coverCaptionKey: "caseStudies.expo-self-signed-https.coverCaption",
        sourceUrl: "https://github.com/VoidElle/expo-self-signed-https",
        sections: [
            {
                id: "overview",
                titleKey: "caseStudies.expo-self-signed-https.sections.overview.title",
                bodyKey: "caseStudies.expo-self-signed-https.sections.overview.body"
            },
            {
                id: "stack",
                titleKey: "caseStudies.expo-self-signed-https.sections.stack.title",
                bodyKey: "caseStudies.expo-self-signed-https.sections.stack.body",
                calloutKey: "caseStudies.expo-self-signed-https.sections.stack.callout"
            },
            {
                id: "how-it-works",
                titleKey: "caseStudies.expo-self-signed-https.sections.how-it-works.title",
                bodyKey: "caseStudies.expo-self-signed-https.sections.how-it-works.body",
                bulletsKey: "caseStudies.expo-self-signed-https.sections.how-it-works.bullets"
            },
            {
                id: "challenges",
                titleKey: "caseStudies.expo-self-signed-https.sections.challenges.title",
                bodyKey: "caseStudies.expo-self-signed-https.sections.challenges.body",
                bulletsKey: "caseStudies.expo-self-signed-https.sections.challenges.bullets"
            },
            {
                id: "outcome",
                titleKey: "caseStudies.expo-self-signed-https.sections.outcome.title",
                bodyKey: "caseStudies.expo-self-signed-https.sections.outcome.body"
            }
        ]
    },
    {
        slug: "dab-esybox-local-bridge",
        projectId: 18,
        title: "DAB Esybox Local Bridge",
        subtitleKey: "caseStudies.dab-esybox-local-bridge.subtitle",
        roleKey: "caseStudies.dab-esybox-local-bridge.role",
        stack: ["ESPHome",  "ESP32",  "C++",  "Bluetooth LE",  "Home Assistant"],
        coverImg: dabEsyboxLocalBridgeImage,
        coverCaptionKey: "caseStudies.dab-esybox-local-bridge.coverCaption",
        sourceUrl: "https://github.com/VoidElle/dab-esybox-local-bridge",
        sections: [
            {
                id: "overview",
                titleKey: "caseStudies.dab-esybox-local-bridge.sections.overview.title",
                bodyKey: "caseStudies.dab-esybox-local-bridge.sections.overview.body"
            },
            {
                id: "stack",
                titleKey: "caseStudies.dab-esybox-local-bridge.sections.stack.title",
                bodyKey: "caseStudies.dab-esybox-local-bridge.sections.stack.body",
                calloutKey: "caseStudies.dab-esybox-local-bridge.sections.stack.callout"
            },
            {
                id: "how-it-works",
                titleKey: "caseStudies.dab-esybox-local-bridge.sections.how-it-works.title",
                bodyKey: "caseStudies.dab-esybox-local-bridge.sections.how-it-works.body",
                bulletsKey: "caseStudies.dab-esybox-local-bridge.sections.how-it-works.bullets"
            },
            {
                id: "challenges",
                titleKey: "caseStudies.dab-esybox-local-bridge.sections.challenges.title",
                bodyKey: "caseStudies.dab-esybox-local-bridge.sections.challenges.body",
                bulletsKey: "caseStudies.dab-esybox-local-bridge.sections.challenges.bullets"
            },
            {
                id: "outcome",
                titleKey: "caseStudies.dab-esybox-local-bridge.sections.outcome.title",
                bodyKey: "caseStudies.dab-esybox-local-bridge.sections.outcome.body"
            }
        ]
    },
    {
        slug: "hass-tts-fallback",
        projectId: 17,
        title: "Hass TTS Fallback",
        subtitleKey: "caseStudies.hass-tts-fallback.subtitle",
        roleKey: "caseStudies.hass-tts-fallback.role",
        stack: ["Python",  "Home Assistant"],
        coverImg: hassTtsFallbackImage,
        coverContain: true,
        coverCaptionKey: "caseStudies.hass-tts-fallback.coverCaption",
        sourceUrl: "https://github.com/VoidElle/hass-tts-fallback",
        sections: [
            {
                id: "overview",
                titleKey: "caseStudies.hass-tts-fallback.sections.overview.title",
                bodyKey: "caseStudies.hass-tts-fallback.sections.overview.body"
            },
            {
                id: "stack",
                titleKey: "caseStudies.hass-tts-fallback.sections.stack.title",
                bodyKey: "caseStudies.hass-tts-fallback.sections.stack.body",
                calloutKey: "caseStudies.hass-tts-fallback.sections.stack.callout"
            },
            {
                id: "how-it-works",
                titleKey: "caseStudies.hass-tts-fallback.sections.how-it-works.title",
                bodyKey: "caseStudies.hass-tts-fallback.sections.how-it-works.body",
                bulletsKey: "caseStudies.hass-tts-fallback.sections.how-it-works.bullets"
            },
            {
                id: "challenges",
                titleKey: "caseStudies.hass-tts-fallback.sections.challenges.title",
                bodyKey: "caseStudies.hass-tts-fallback.sections.challenges.body",
                bulletsKey: "caseStudies.hass-tts-fallback.sections.challenges.bullets"
            },
            {
                id: "outcome",
                titleKey: "caseStudies.hass-tts-fallback.sections.outcome.title",
                bodyKey: "caseStudies.hass-tts-fallback.sections.outcome.body"
            }
        ]
    },
    {
        slug: "tuscany-cup-periodic-checker",
        projectId: 16,
        title: "Tuscany CUP Periodic Checker",
        subtitleKey: "caseStudies.tuscany-cup-periodic-checker.subtitle",
        roleKey: "caseStudies.tuscany-cup-periodic-checker.role",
        stack: ["Python",  "Telegram",  "Docker",  "Home Assistant"],
        coverImg: tuscanyCupCheckerImage,
        coverCaptionKey: "caseStudies.tuscany-cup-periodic-checker.coverCaption",
        sourceUrl: "https://github.com/VoidElle/tuscany-CUP-periodic-checker",
        sections: [
            {
                id: "overview",
                titleKey: "caseStudies.tuscany-cup-periodic-checker.sections.overview.title",
                bodyKey: "caseStudies.tuscany-cup-periodic-checker.sections.overview.body"
            },
            {
                id: "stack",
                titleKey: "caseStudies.tuscany-cup-periodic-checker.sections.stack.title",
                bodyKey: "caseStudies.tuscany-cup-periodic-checker.sections.stack.body",
                calloutKey: "caseStudies.tuscany-cup-periodic-checker.sections.stack.callout"
            },
            {
                id: "how-it-works",
                titleKey: "caseStudies.tuscany-cup-periodic-checker.sections.how-it-works.title",
                bodyKey: "caseStudies.tuscany-cup-periodic-checker.sections.how-it-works.body",
                bulletsKey: "caseStudies.tuscany-cup-periodic-checker.sections.how-it-works.bullets"
            },
            {
                id: "challenges",
                titleKey: "caseStudies.tuscany-cup-periodic-checker.sections.challenges.title",
                bodyKey: "caseStudies.tuscany-cup-periodic-checker.sections.challenges.body",
                bulletsKey: "caseStudies.tuscany-cup-periodic-checker.sections.challenges.bullets"
            },
            {
                id: "outcome",
                titleKey: "caseStudies.tuscany-cup-periodic-checker.sections.outcome.title",
                bodyKey: "caseStudies.tuscany-cup-periodic-checker.sections.outcome.body"
            }
        ]
    },
    {
        slug: "zigbee-mesh-health",
        projectId: 14,
        title: "Zigbee Mesh Health",
        subtitleKey: "caseStudies.zigbee-mesh-health.subtitle",
        roleKey: "caseStudies.zigbee-mesh-health.role",
        stack: ["JavaScript", "Zigbee2MQTT"],
        coverImg: zigbeeMeshHealthImage,
        coverCaptionKey: "caseStudies.zigbee-mesh-health.coverCaption",
        sourceUrl: "https://github.com/VoidElle/zigbee-mesh-health",
        sections: [
            {
                id: "overview",
                titleKey: "caseStudies.zigbee-mesh-health.sections.overview.title",
                bodyKey: "caseStudies.zigbee-mesh-health.sections.overview.body"
            },
            {
                id: "stack",
                titleKey: "caseStudies.zigbee-mesh-health.sections.stack.title",
                bodyKey: "caseStudies.zigbee-mesh-health.sections.stack.body",
                calloutKey: "caseStudies.zigbee-mesh-health.sections.stack.callout"
            },
            {
                id: "how-it-works",
                titleKey: "caseStudies.zigbee-mesh-health.sections.how-it-works.title",
                bodyKey: "caseStudies.zigbee-mesh-health.sections.how-it-works.body",
                bulletsKey: "caseStudies.zigbee-mesh-health.sections.how-it-works.bullets"
            },
            {
                id: "challenges",
                titleKey: "caseStudies.zigbee-mesh-health.sections.challenges.title",
                bodyKey: "caseStudies.zigbee-mesh-health.sections.challenges.body",
                bulletsKey: "caseStudies.zigbee-mesh-health.sections.challenges.bullets"
            },
            {
                id: "outcome",
                titleKey: "caseStudies.zigbee-mesh-health.sections.outcome.title",
                bodyKey: "caseStudies.zigbee-mesh-health.sections.outcome.body"
            }
        ]
    },
    {
        slug: "hass-llm-watchdog",
        projectId: 12,
        title: "Hass LLM Watchdog",
        subtitleKey: "caseStudies.hass-llm-watchdog.subtitle",
        roleKey: "caseStudies.hass-llm-watchdog.role",
        stack: ["Python", "Home Assistant"],
        coverImg: hassLlmWatchdogImage,
        coverCaptionKey: "caseStudies.hass-llm-watchdog.coverCaption",
        sourceUrl: "https://github.com/VoidElle/hass-llm-watchdog",
        sections: [
            {
                id: "overview",
                titleKey: "caseStudies.hass-llm-watchdog.sections.overview.title",
                bodyKey: "caseStudies.hass-llm-watchdog.sections.overview.body"
            },
            {
                id: "stack",
                titleKey: "caseStudies.hass-llm-watchdog.sections.stack.title",
                bodyKey: "caseStudies.hass-llm-watchdog.sections.stack.body",
                calloutKey: "caseStudies.hass-llm-watchdog.sections.stack.callout"
            },
            {
                id: "how-it-works",
                titleKey: "caseStudies.hass-llm-watchdog.sections.how-it-works.title",
                bodyKey: "caseStudies.hass-llm-watchdog.sections.how-it-works.body",
                bulletsKey: "caseStudies.hass-llm-watchdog.sections.how-it-works.bullets"
            },
            {
                id: "challenges",
                titleKey: "caseStudies.hass-llm-watchdog.sections.challenges.title",
                bodyKey: "caseStudies.hass-llm-watchdog.sections.challenges.body",
                bulletsKey: "caseStudies.hass-llm-watchdog.sections.challenges.bullets"
            },
            {
                id: "outcome",
                titleKey: "caseStudies.hass-llm-watchdog.sections.outcome.title",
                bodyKey: "caseStudies.hass-llm-watchdog.sections.outcome.body"
            }
        ]
    },
    {
        slug: "sossoldi",
        projectId: 1,
        title: "Sossoldi",
        subtitleKey: "caseStudies.sossoldi.subtitle",
        roleKey: "caseStudies.sossoldi.role",
        stack: ["Flutter", "Dart", "Android", "iOS"],
        coverImg: sossoldiImage,
        coverCaptionKey: "caseStudies.sossoldi.coverCaption",
        liveUrl: "https://rip-comm.github.io/sossoldi/",
        sourceUrl: "https://github.com/RIP-Comm/sossoldi",
        sections: [
            {
                id: "overview",
                titleKey: "caseStudies.sossoldi.sections.overview.title",
                bodyKey: "caseStudies.sossoldi.sections.overview.body"
            },
            {
                id: "stack",
                titleKey: "caseStudies.sossoldi.sections.stack.title",
                bodyKey: "caseStudies.sossoldi.sections.stack.body",
                calloutKey: "caseStudies.sossoldi.sections.stack.callout"
            },
            {
                id: "how-it-works",
                titleKey: "caseStudies.sossoldi.sections.how-it-works.title",
                bodyKey: "caseStudies.sossoldi.sections.how-it-works.body",
                bulletsKey: "caseStudies.sossoldi.sections.how-it-works.bullets"
            },
            {
                id: "challenges",
                titleKey: "caseStudies.sossoldi.sections.challenges.title",
                bodyKey: "caseStudies.sossoldi.sections.challenges.body",
                bulletsKey: "caseStudies.sossoldi.sections.challenges.bullets"
            },
            {
                id: "outcome",
                titleKey: "caseStudies.sossoldi.sections.outcome.title",
                bodyKey: "caseStudies.sossoldi.sections.outcome.body"
            }
        ]
    },
    {
        slug: "jira-standup-skill",
        projectId: 13,
        title: "Jira Standup Skill",
        subtitleKey: "caseStudies.jira-standup-skill.subtitle",
        roleKey: "caseStudies.jira-standup-skill.role",
        stack: ["MCP", "AI"],
        sourceUrl: "https://github.com/VoidElle/jira-standup-skill",
        sections: [
            {
                id: "overview",
                titleKey: "caseStudies.jira-standup-skill.sections.overview.title",
                bodyKey: "caseStudies.jira-standup-skill.sections.overview.body"
            },
            {
                id: "stack",
                titleKey: "caseStudies.jira-standup-skill.sections.stack.title",
                bodyKey: "caseStudies.jira-standup-skill.sections.stack.body",
                calloutKey: "caseStudies.jira-standup-skill.sections.stack.callout"
            },
            {
                id: "how-it-works",
                titleKey: "caseStudies.jira-standup-skill.sections.how-it-works.title",
                bodyKey: "caseStudies.jira-standup-skill.sections.how-it-works.body",
                bulletsKey: "caseStudies.jira-standup-skill.sections.how-it-works.bullets"
            },
            {
                id: "challenges",
                titleKey: "caseStudies.jira-standup-skill.sections.challenges.title",
                bodyKey: "caseStudies.jira-standup-skill.sections.challenges.body",
                bulletsKey: "caseStudies.jira-standup-skill.sections.challenges.bullets"
            },
            {
                id: "outcome",
                titleKey: "caseStudies.jira-standup-skill.sections.outcome.title",
                bodyKey: "caseStudies.jira-standup-skill.sections.outcome.body"
            }
        ]
    },
    {
        slug: "hass-open-ialarm-mk",
        projectId: 11,
        title: "Hass Open iAlarm MK",
        subtitleKey: "caseStudies.hass-open-ialarm-mk.subtitle",
        roleKey: "caseStudies.hass-open-ialarm-mk.role",
        stack: ["Python", "Home Assistant"],
        coverImg: hassOpenIalarmMkImage,
        coverCaptionKey: "caseStudies.hass-open-ialarm-mk.coverCaption",
        sourceUrl: "https://github.com/VoidElle/hass-open-ialarm-mk",
        sections: [
            {
                id: "overview",
                titleKey: "caseStudies.hass-open-ialarm-mk.sections.overview.title",
                bodyKey: "caseStudies.hass-open-ialarm-mk.sections.overview.body"
            },
            {
                id: "stack",
                titleKey: "caseStudies.hass-open-ialarm-mk.sections.stack.title",
                bodyKey: "caseStudies.hass-open-ialarm-mk.sections.stack.body",
                calloutKey: "caseStudies.hass-open-ialarm-mk.sections.stack.callout"
            },
            {
                id: "how-it-works",
                titleKey: "caseStudies.hass-open-ialarm-mk.sections.how-it-works.title",
                bodyKey: "caseStudies.hass-open-ialarm-mk.sections.how-it-works.body",
                bulletsKey: "caseStudies.hass-open-ialarm-mk.sections.how-it-works.bullets"
            },
            {
                id: "challenges",
                titleKey: "caseStudies.hass-open-ialarm-mk.sections.challenges.title",
                bodyKey: "caseStudies.hass-open-ialarm-mk.sections.challenges.body",
                bulletsKey: "caseStudies.hass-open-ialarm-mk.sections.challenges.bullets"
            },
            {
                id: "outcome",
                titleKey: "caseStudies.hass-open-ialarm-mk.sections.outcome.title",
                bodyKey: "caseStudies.hass-open-ialarm-mk.sections.outcome.body"
            }
        ]
    },
    {
        slug: "open-ialarm-mk-local-api",
        projectId: 10,
        title: "Open iAlarm MK Local API",
        subtitleKey: "caseStudies.open-ialarm-mk-local-api.subtitle",
        roleKey: "caseStudies.open-ialarm-mk-local-api.role",
        stack: ["Python", "TCP"],
        coverImg: openIalarmMkLocalApiImage,
        coverCaptionKey: "caseStudies.open-ialarm-mk-local-api.coverCaption",
        sourceUrl: "https://github.com/VoidElle/open-ialarm-mk-local-api",
        sections: [
            {
                id: "overview",
                titleKey: "caseStudies.open-ialarm-mk-local-api.sections.overview.title",
                bodyKey: "caseStudies.open-ialarm-mk-local-api.sections.overview.body"
            },
            {
                id: "stack",
                titleKey: "caseStudies.open-ialarm-mk-local-api.sections.stack.title",
                bodyKey: "caseStudies.open-ialarm-mk-local-api.sections.stack.body",
                calloutKey: "caseStudies.open-ialarm-mk-local-api.sections.stack.callout"
            },
            {
                id: "how-it-works",
                titleKey: "caseStudies.open-ialarm-mk-local-api.sections.how-it-works.title",
                bodyKey: "caseStudies.open-ialarm-mk-local-api.sections.how-it-works.body",
                bulletsKey: "caseStudies.open-ialarm-mk-local-api.sections.how-it-works.bullets"
            },
            {
                id: "challenges",
                titleKey: "caseStudies.open-ialarm-mk-local-api.sections.challenges.title",
                bodyKey: "caseStudies.open-ialarm-mk-local-api.sections.challenges.body",
                bulletsKey: "caseStudies.open-ialarm-mk-local-api.sections.challenges.bullets"
            },
            {
                id: "outcome",
                titleKey: "caseStudies.open-ialarm-mk-local-api.sections.outcome.title",
                bodyKey: "caseStudies.open-ialarm-mk-local-api.sections.outcome.body"
            }
        ]
    },
    {
        slug: "what-i-did",
        projectId: 9,
        title: "What I Did",
        subtitleKey: "caseStudies.what-i-did.subtitle",
        roleKey: "caseStudies.what-i-did.role",
        stack: ["TypeScript", "Tauri"],
        coverImg: whatIDidImage,
        coverCaptionKey: "caseStudies.what-i-did.coverCaption",
        sourceUrl: "https://github.com/VoidElle/what-i-did",
        sections: [
            {
                id: "overview",
                titleKey: "caseStudies.what-i-did.sections.overview.title",
                bodyKey: "caseStudies.what-i-did.sections.overview.body"
            },
            {
                id: "stack",
                titleKey: "caseStudies.what-i-did.sections.stack.title",
                bodyKey: "caseStudies.what-i-did.sections.stack.body",
                calloutKey: "caseStudies.what-i-did.sections.stack.callout"
            },
            {
                id: "how-it-works",
                titleKey: "caseStudies.what-i-did.sections.how-it-works.title",
                bodyKey: "caseStudies.what-i-did.sections.how-it-works.body",
                bulletsKey: "caseStudies.what-i-did.sections.how-it-works.bullets"
            },
            {
                id: "challenges",
                titleKey: "caseStudies.what-i-did.sections.challenges.title",
                bodyKey: "caseStudies.what-i-did.sections.challenges.body",
                bulletsKey: "caseStudies.what-i-did.sections.challenges.bullets"
            },
            {
                id: "outcome",
                titleKey: "caseStudies.what-i-did.sections.outcome.title",
                bodyKey: "caseStudies.what-i-did.sections.outcome.body"
            }
        ]
    },
    {
        slug: "gymnalyzer",
        projectId: 8,
        title: "Gymnalyzer",
        subtitleKey: "caseStudies.gymnalyzer.subtitle",
        roleKey: "caseStudies.gymnalyzer.role",
        stack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL"],
        coverImg: gymnalyzerImage,
        coverCaptionKey: "caseStudies.gymnalyzer.coverCaption",
        liveUrl: "https://www.gymnalyzer.com",
        sections: [
            {
                id: "overview",
                titleKey: "caseStudies.gymnalyzer.sections.overview.title",
                bodyKey: "caseStudies.gymnalyzer.sections.overview.body"
            },
            {
                id: "stack",
                titleKey: "caseStudies.gymnalyzer.sections.stack.title",
                bodyKey: "caseStudies.gymnalyzer.sections.stack.body",
                calloutKey: "caseStudies.gymnalyzer.sections.stack.callout"
            },
            {
                id: "how-it-works",
                titleKey: "caseStudies.gymnalyzer.sections.how-it-works.title",
                bodyKey: "caseStudies.gymnalyzer.sections.how-it-works.body",
                bulletsKey: "caseStudies.gymnalyzer.sections.how-it-works.bullets"
            },
            {
                id: "challenges",
                titleKey: "caseStudies.gymnalyzer.sections.challenges.title",
                bodyKey: "caseStudies.gymnalyzer.sections.challenges.body",
                bulletsKey: "caseStudies.gymnalyzer.sections.challenges.bullets"
            },
            {
                id: "outcome",
                titleKey: "caseStudies.gymnalyzer.sections.outcome.title",
                bodyKey: "caseStudies.gymnalyzer.sections.outcome.body"
            }
        ]
    },
    {
        slug: "open-tecnosystemi",
        projectId: 7,
        title: "Open Tecnosystemi",
        subtitleKey: "caseStudies.open-tecnosystemi.subtitle",
        roleKey: "caseStudies.open-tecnosystemi.role",
        stack: ["Python", "Home Assistant"],
        coverImg: openTecnosystemiImage,
        coverCaptionKey: "caseStudies.open-tecnosystemi.coverCaption",
        sourceUrl: "https://github.com/VoidElle/hass-open-tecnosystemi",
        sections: [
            {
                id: "overview",
                titleKey: "caseStudies.open-tecnosystemi.sections.overview.title",
                bodyKey: "caseStudies.open-tecnosystemi.sections.overview.body"
            },
            {
                id: "stack",
                titleKey: "caseStudies.open-tecnosystemi.sections.stack.title",
                bodyKey: "caseStudies.open-tecnosystemi.sections.stack.body",
                calloutKey: "caseStudies.open-tecnosystemi.sections.stack.callout"
            },
            {
                id: "how-it-works",
                titleKey: "caseStudies.open-tecnosystemi.sections.how-it-works.title",
                bodyKey: "caseStudies.open-tecnosystemi.sections.how-it-works.body",
                bulletsKey: "caseStudies.open-tecnosystemi.sections.how-it-works.bullets"
            },
            {
                id: "challenges",
                titleKey: "caseStudies.open-tecnosystemi.sections.challenges.title",
                bodyKey: "caseStudies.open-tecnosystemi.sections.challenges.body",
                bulletsKey: "caseStudies.open-tecnosystemi.sections.challenges.bullets"
            },
            {
                id: "outcome",
                titleKey: "caseStudies.open-tecnosystemi.sections.outcome.title",
                bodyKey: "caseStudies.open-tecnosystemi.sections.outcome.body"
            }
        ]
    },
    {
        slug: "open-pico-local-api",
        projectId: 6,
        title: "Open Pico Local API",
        subtitleKey: "caseStudies.open-pico-local-api.subtitle",
        roleKey: "caseStudies.open-pico-local-api.role",
        stack: ["Python", "UDP"],
        coverImg: openPicoLocalApiImage,
        coverCaptionKey: "caseStudies.open-pico-local-api.coverCaption",
        sourceUrl: "https://github.com/VoidElle/open-pico-local-api",
        sections: [
            {
                id: "overview",
                titleKey: "caseStudies.open-pico-local-api.sections.overview.title",
                bodyKey: "caseStudies.open-pico-local-api.sections.overview.body"
            },
            {
                id: "stack",
                titleKey: "caseStudies.open-pico-local-api.sections.stack.title",
                bodyKey: "caseStudies.open-pico-local-api.sections.stack.body",
                calloutKey: "caseStudies.open-pico-local-api.sections.stack.callout"
            },
            {
                id: "how-it-works",
                titleKey: "caseStudies.open-pico-local-api.sections.how-it-works.title",
                bodyKey: "caseStudies.open-pico-local-api.sections.how-it-works.body",
                bulletsKey: "caseStudies.open-pico-local-api.sections.how-it-works.bullets"
            },
            {
                id: "challenges",
                titleKey: "caseStudies.open-pico-local-api.sections.challenges.title",
                bodyKey: "caseStudies.open-pico-local-api.sections.challenges.body",
                bulletsKey: "caseStudies.open-pico-local-api.sections.challenges.bullets"
            },
            {
                id: "outcome",
                titleKey: "caseStudies.open-pico-local-api.sections.outcome.title",
                bodyKey: "caseStudies.open-pico-local-api.sections.outcome.body"
            }
        ]
    },
    {
        slug: "open-polaris-local-api",
        projectId: 5,
        title: "Open Polaris Local API",
        subtitleKey: "caseStudies.open-polaris-local-api.subtitle",
        roleKey: "caseStudies.open-polaris-local-api.role",
        stack: ["Python", "TCP"],
        coverImg: openPolarisLocalApiImage,
        coverCaptionKey: "caseStudies.open-polaris-local-api.coverCaption",
        sourceUrl: "https://github.com/VoidElle/open-polaris-local-api",
        sections: [
            {
                id: "overview",
                titleKey: "caseStudies.open-polaris-local-api.sections.overview.title",
                bodyKey: "caseStudies.open-polaris-local-api.sections.overview.body"
            },
            {
                id: "stack",
                titleKey: "caseStudies.open-polaris-local-api.sections.stack.title",
                bodyKey: "caseStudies.open-polaris-local-api.sections.stack.body",
                calloutKey: "caseStudies.open-polaris-local-api.sections.stack.callout"
            },
            {
                id: "how-it-works",
                titleKey: "caseStudies.open-polaris-local-api.sections.how-it-works.title",
                bodyKey: "caseStudies.open-polaris-local-api.sections.how-it-works.body",
                bulletsKey: "caseStudies.open-polaris-local-api.sections.how-it-works.bullets"
            },
            {
                id: "challenges",
                titleKey: "caseStudies.open-polaris-local-api.sections.challenges.title",
                bodyKey: "caseStudies.open-polaris-local-api.sections.challenges.body",
                bulletsKey: "caseStudies.open-polaris-local-api.sections.challenges.bullets"
            },
            {
                id: "outcome",
                titleKey: "caseStudies.open-polaris-local-api.sections.outcome.title",
                bodyKey: "caseStudies.open-polaris-local-api.sections.outcome.body"
            }
        ]
    },
    {
        slug: "black-theory",
        projectId: 4,
        title: "Black Theory",
        subtitleKey: "caseStudies.black-theory.subtitle",
        roleKey: "caseStudies.black-theory.role",
        stack: ["Flutter", "Dart", "Android", "iOS"],
        coverImg: blackTheoryImage,
        coverCaptionKey: "caseStudies.black-theory.coverCaption",
        sourceUrl: "https://github.com/VoidElle/black-theory",
        sections: [
            {
                id: "overview",
                titleKey: "caseStudies.black-theory.sections.overview.title",
                bodyKey: "caseStudies.black-theory.sections.overview.body"
            },
            {
                id: "stack",
                titleKey: "caseStudies.black-theory.sections.stack.title",
                bodyKey: "caseStudies.black-theory.sections.stack.body",
                calloutKey: "caseStudies.black-theory.sections.stack.callout"
            },
            {
                id: "how-it-works",
                titleKey: "caseStudies.black-theory.sections.how-it-works.title",
                bodyKey: "caseStudies.black-theory.sections.how-it-works.body",
                bulletsKey: "caseStudies.black-theory.sections.how-it-works.bullets"
            },
            {
                id: "challenges",
                titleKey: "caseStudies.black-theory.sections.challenges.title",
                bodyKey: "caseStudies.black-theory.sections.challenges.body",
                bulletsKey: "caseStudies.black-theory.sections.challenges.bullets"
            },
            {
                id: "outcome",
                titleKey: "caseStudies.black-theory.sections.outcome.title",
                bodyKey: "caseStudies.black-theory.sections.outcome.body"
            }
        ]
    },
    {
        slug: "open-pico-app",
        projectId: 3,
        title: "Open Pico App",
        subtitleKey: "caseStudies.open-pico-app.subtitle",
        roleKey: "caseStudies.open-pico-app.role",
        stack: ["Flutter", "Dart", "Android", "iOS"],
        coverImg: openPicoAppImage,
        coverCaptionKey: "caseStudies.open-pico-app.coverCaption",
        sourceUrl: "https://github.com/VoidElle/open-pico-app",
        sections: [
            {
                id: "overview",
                titleKey: "caseStudies.open-pico-app.sections.overview.title",
                bodyKey: "caseStudies.open-pico-app.sections.overview.body"
            },
            {
                id: "stack",
                titleKey: "caseStudies.open-pico-app.sections.stack.title",
                bodyKey: "caseStudies.open-pico-app.sections.stack.body",
                calloutKey: "caseStudies.open-pico-app.sections.stack.callout"
            },
            {
                id: "how-it-works",
                titleKey: "caseStudies.open-pico-app.sections.how-it-works.title",
                bodyKey: "caseStudies.open-pico-app.sections.how-it-works.body",
                bulletsKey: "caseStudies.open-pico-app.sections.how-it-works.bullets"
            },
            {
                id: "challenges",
                titleKey: "caseStudies.open-pico-app.sections.challenges.title",
                bodyKey: "caseStudies.open-pico-app.sections.challenges.body",
                bulletsKey: "caseStudies.open-pico-app.sections.challenges.bullets"
            },
            {
                id: "outcome",
                titleKey: "caseStudies.open-pico-app.sections.outcome.title",
                bodyKey: "caseStudies.open-pico-app.sections.outcome.body"
            }
        ]
    },
    {
        slug: "alphonse-club",
        projectId: 2,
        title: "Alphonse Club",
        subtitleKey: "caseStudies.alphonse-club.subtitle",
        roleKey: "caseStudies.alphonse-club.role",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Clerk"],
        coverImg: alphonseClubImage,
        coverCaptionKey: "caseStudies.alphonse-club.coverCaption",
        sections: [
            {
                id: "overview",
                titleKey: "caseStudies.alphonse-club.sections.overview.title",
                bodyKey: "caseStudies.alphonse-club.sections.overview.body"
            },
            {
                id: "stack",
                titleKey: "caseStudies.alphonse-club.sections.stack.title",
                bodyKey: "caseStudies.alphonse-club.sections.stack.body",
                calloutKey: "caseStudies.alphonse-club.sections.stack.callout"
            },
            {
                id: "how-it-works",
                titleKey: "caseStudies.alphonse-club.sections.how-it-works.title",
                bodyKey: "caseStudies.alphonse-club.sections.how-it-works.body",
                bulletsKey: "caseStudies.alphonse-club.sections.how-it-works.bullets"
            },
            {
                id: "challenges",
                titleKey: "caseStudies.alphonse-club.sections.challenges.title",
                bodyKey: "caseStudies.alphonse-club.sections.challenges.body",
                bulletsKey: "caseStudies.alphonse-club.sections.challenges.bullets"
            },
            {
                id: "outcome",
                titleKey: "caseStudies.alphonse-club.sections.outcome.title",
                bodyKey: "caseStudies.alphonse-club.sections.outcome.body"
            }
        ]
    },
    {
        slug: "portfolio",
        projectId: 0,
        title: "Portfolio",
        subtitleKey: "caseStudies.portfolio.subtitle",
        roleKey: "caseStudies.portfolio.role",
        stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
        coverImg: portfolioImage,
        coverCaptionKey: "caseStudies.portfolio.coverCaption",
        sourceUrl: "https://github.com/VoidElle/Portfolio",
        sections: [
            {
                id: "overview",
                titleKey: "caseStudies.portfolio.sections.overview.title",
                bodyKey: "caseStudies.portfolio.sections.overview.body"
            },
            {
                id: "stack",
                titleKey: "caseStudies.portfolio.sections.stack.title",
                bodyKey: "caseStudies.portfolio.sections.stack.body",
                calloutKey: "caseStudies.portfolio.sections.stack.callout"
            },
            {
                id: "how-it-works",
                titleKey: "caseStudies.portfolio.sections.how-it-works.title",
                bodyKey: "caseStudies.portfolio.sections.how-it-works.body",
                bulletsKey: "caseStudies.portfolio.sections.how-it-works.bullets"
            },
            {
                id: "challenges",
                titleKey: "caseStudies.portfolio.sections.challenges.title",
                bodyKey: "caseStudies.portfolio.sections.challenges.body",
                bulletsKey: "caseStudies.portfolio.sections.challenges.bullets"
            },
            {
                id: "outcome",
                titleKey: "caseStudies.portfolio.sections.outcome.title",
                bodyKey: "caseStudies.portfolio.sections.outcome.body"
            }
        ]
    }
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
    return caseStudies.find((c) => c.slug === slug);
}
