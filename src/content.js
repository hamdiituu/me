import cura from "./assets/cura.jpg";
import cvmakes from "./assets/cvmakes.jpg";
import cvmakesSite from "./assets/cvmakes-site.jpg";
import dialoglearn from "./assets/dialoglearn.jpg";
import focus25 from "./assets/focus25.jpg";
import legiflareSite from "./assets/legiflare-site.jpg";
import mewhoSite from "./assets/mewho-site.jpg";
import notepen from "./assets/notepen.jpg";
import wirepadSite from "./assets/wirepad-site.jpg";

const appStore = (id) => `https://apps.apple.com/app/id${id}`;
const googlePlay = (id) => `https://play.google.com/store/apps/details?id=${id}`;

export const apps = [
  {
    name: "Notepen",
    icon: notepen,
    description: "Handwritten notes, sketches and planning on iPad and iPhone.",
    appStore: appStore("6816737179"),
  },
  {
    name: "Focus25",
    icon: focus25,
    description: "A calm Pomodoro timer with a candle that melts while you work.",
    appStore: appStore("6827022181"),
    googlePlay: googlePlay("com.hamdi.focus25"),
  },
  {
    name: "CV Makes",
    icon: cvmakes,
    description: "An AI resume builder that also checks your ATS score.",
    appStore: appStore("6761494635"),
    googlePlay: googlePlay("com.hamditugmobil.cvmakesmobile"),
  },
  {
    name: "Dialog Learn",
    icon: dialoglearn,
    description: "Learn English through short, everyday conversations.",
    appStore: appStore("6852718091"),
  },
  {
    name: "Cura",
    icon: cura,
    description: "Simple medication reminders and daily tracking.",
    appStore: appStore("6762407851"),
  },
];

export const websites = [
  {
    name: "cvmakes.com",
    href: "https://cvmakes.com",
    preview: cvmakesSite,
    description: "Free online resume builder with ATS-friendly templates.",
  },
  {
    name: "legiflare.com",
    href: "https://legiflare.com",
    preview: legiflareSite,
    description: "Create privacy policies and terms with AI, and host them for free.",
  },
  {
    name: "wirepad.app",
    href: "https://wirepad.app",
    preview: wirepadSite,
    description: "Draw app wireframes and turn them into prompts for AI coding tools.",
  },
  {
    name: "mewho.party",
    href: "https://mewho.party",
    preview: mewhoSite,
    description: "Friendship quizzes and live party games to play together.",
  },
];
