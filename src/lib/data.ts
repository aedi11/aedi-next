import {
  Settings, Brain, Layers, Code, Cpu,
  Battery, Plane, Car, Speaker,
  Timer, Wrench, Factory, Zap,
  Award, GraduationCap, BarChart3, Briefcase,
} from "lucide-react";

// ─── Colors ─────────────────────────────────────
export const ACCENT = {
  gold: "#EAC97C",
  goldDark: "#826015",
  teal: "#0E7490",
  emerald: "#059669",
  text1: "#B7AA91",
  text2: "#C8BAA6",
  text3: "#8F7E5E",
  panel: "#514733",
};

// ─── Workflow Steps ──────────────────────────────
export const WORKFLOW_STEPS = [
  {
    label: "Engineers & Reviewers",
    description: "Human experts define requirements and review outputs",
    accent: "#EAC97C",
    Icon: Settings,
  },
  {
    label: "AI-Based Reasoning Layer",
    description: "Design-time assistant powered by large reasoning models",
    accent: "#0E7490",
    Icon: Brain,
  },
  {
    label: "Design Artifacts",
    description: "",
    accent: "#059669",
    Icon: Layers,
    bullets: [
      "Requirements Analysis & Validation",
      "Architecture Models & Hardware Design",
      "Code Skeletons",
      "In-loop Verification & Validation through Simulation",
      "Test Cases",
      "Safety Analyses",
    ],
  },
  {
    label: "Embedded Software",
    description: "Deterministic, verified firmware ready for deployment",
    accent: "#EAC97C",
    Icon: Code,
  },
  {
    label: "Target Hardware / HIL",
    description: "Hardware-in-the-loop testing and final target deployment",
    accent: "#0E7490",
    Icon: Cpu,
  },
];

// ─── Scope Items ─────────────────────────────────
export const SCOPE_ITEMS = [
  {
    Icon: Battery,
    image: "/images/BMS.png",
    title: "Battery & Mobility Systems",
    description:
      "AEDI automates mechanical, thermal, and electronic (BMS) battery designs for portable packs, two-wheelers, and three-wheelers.",
    accent: "#059669",
  },
  {
    Icon: Plane,
    image: "/images/DroneCircuit.jpg",
    title: "Aerospace & Defence",
    description:
      "Our designs power drones, night vision devices, and radar systems.",
    accent: "#0E7490",
  },
  {
    Icon: Car,
    image: "/images/automotive.jpg",
    title: "Automotive Integration",
    description:
      "We build optimized simple as well as complex controllers for various interdependent automotive applications.",
    accent: "#EAC97C",
  },
  {
    Icon: Speaker,
    image: "/images/ESS.png",
    title: "Industrial & Consumer Power Electronics",
    description:
      "AEDI solutions to automate telecom power, home power storage systems, renewable energy systems, ESS...",
    accent: "#059669",
  },
];

// ─── Impact Stats ────────────────────────────────
export const IMPACT_STATS = [
  {
    Icon: Timer,
    stat: ">60%",
    title: "Massive Time Savings",
    description: "Experience greater than 60% reduction in design and iteration time.",
    accent: "#0E7490",
    small: false,
  },
  {
    Icon: Wrench,
    stat: "~70%",
    title: "Development Cost Reduction",
    description: "AEDI drives up to 70% reduction in engineering efforts.",
    accent: "#EAC97C",
    small: false,
  },
  {
    Icon: Factory,
    stat: "Optimized Designs",
    title: "Automated Customization",
    description:
      "Cost and time optimized, rule-based design developments with reduced judgment and bias errors.",
    accent: "#059669",
    small: true,
  },
  {
    Icon: Zap,
    stat: "Dynamic Solutions",
    title: "3-5X logic path variants",
    description:
      "Multiple logic path concurrence based decisions to ensure Robustness, Reliability & Safety.",
    accent: "#0E7490",
    small: true,
  },
];

// ─── Team Members ────────────────────────────────
export const TEAM_MEMBERS = [
  {
    Icon: Award,
    image: "/images/bhim_singh.jpg",
    name: "Prof. Bhim Singh",
    dept: "Dept. of Electrical Engineering, IIT Delhi",
    role: "Mentor, Shareholder",
    accent: "#EAC97C",
    bio: [
      "ANRF National Science Chair & Emeritus Professor. FNAE, FNA, FNASc, FASc, FTWAS, FIEEE, FIET, FIETE, FIE(I)",
      "Dean, Academics at IIT Delhi. August 2016 - August 2019.",
      "72 patents granted + 37 patents filed. Executed >90 sponsored consultancy projects. Published 1326 research papers. Guided 134 Ph.D. dissertations and 183 M.E./M.Tech./M.S.(R) theses.",
      "Recipient of Rashtriya Vigyan Puraskar — Vigyan Shri by the President of India, 2024.",
      "Co-authored: Power Quality Problems and Mitigation Techniques (John Wiley & Sons Ltd. 2015).",
    ],
  },
  {
    Icon: GraduationCap,
    image: "/images/amit_gupta.png",
    name: "Prof. Amit Gupta",
    dept: "Dept. of Mechanical Engineering, IIT Delhi",
    role: "Mentor, Shareholder",
    accent: "#EAC97C",
    bio: [
      "Holds the Mehra Chair as a Professor in Mechanical Engineering at IIT Delhi. Also serving as Associate Dean (Infrastructure) since September 2024.",
      "Formerly held the NTPC Chair Professorship from January 2019 till December 2023.",
      "Post-doctoral research fellow at GM/UM Advanced Battery Coalition for Drivetrains (ABCD), University of Michigan.",
      "M.S. & Ph.D. at the University of Central Florida (UCF); B.Tech. from IIT Delhi in 2004.",
      "Research interests: Lithium-based technologies, microfluidics and flapping wing aerodynamics.",
    ],
  },
  {
    Icon: Brain,
    image: "/images/santanu_chaudhury.png",
    name: "Prof. Santanu Chaudhury",
    dept: "Dean & Professor, Vachani School of Advanced Computing, Ashoka University",
    role: "Master System Architect, Shareholder",
    accent: "#EAC97C",
    bio: [
      "Dean & Professor, Vachani School of Advanced Computing, Ashoka University.",
      "Retired from Electrical Engineering, IIT Delhi on 31 January 2026. Former Director, IIT Jodhpur and Director CSIR-CEERI.",
      "Former Dean, Undergraduate Studies, IIT Delhi.",
      "Awarded INSA medal for young scientists in 1993.",
      "Fellow of INAE, NASI and International Association of Pattern Recognition (IAPR).",
      "Expertise in Computer Vision, AI, and Digital Heritage.",
      ">350 publications. 15 patents with technologies commercialized by global industries.",
      "B.Tech (1984) and Ph.D (1989) from I.I.T, Kharagpur, India.",
    ],
  },

  {
    Icon: Settings,
    image: "/images/anupam_lodha.jpg",
    name: "Anupam Lodha",
    role: "Engineering Operations Leader",
    accent: "#EAC97C",
    bio: [
      "Brings a unique blend of technical expertise, business acumen, and leadership experience.",
      "Strong background in technology strategy, digital transformation, and enterprise solutions at Oracle, British Telecom, Ericsson, CSC and Toyota Financial Services (India and USA).",
      "Has successfully led initiatives that improve efficiency, enhance customer experiences, and accelerate business outcomes.",
      "MBA from Phoenix University, USA; Bachelor's in Engineering from MBM Engineering College.",
    ],
  },
  {
    Icon: Cpu,
    image: "/images/sanjay_gupta.jpg",
    name: "Sanjay Gupta",
    role: "SME - Embedded Electronics & Telecommunication Systems",
    accent: "#EAC97C",
    bio: [
      "39 years of experience in designing, building, and deploying large Embedded Electronics and Wireless Communication Systems.",
      "20 years as Principal System Architect — hardware, embedded software, FPGAs, and ASICs.",
      "Led a team of Embedded Software Engineers designing baseband ASICs for wireless communications for Analog Devices, USA.",
      "As System Integration and Network Solution Architecture lead at HFCL, designed and implemented mission-critical telecom networks engineered for 99.999% availability on India's Dedicated Freight Corridor (DFCC) - Railways, Mauritius Metro and Dhaka Metro.",
      "B.Tech in Electronics and MS by Research, IIT Madras.",
    ],
  },
  {
    Icon: Briefcase,
    image: "/images/anupam_sharma.jpg",
    name: "Anupam Sharma",
    role: "Business Development - Automotive",
    accent: "#EAC97C",
    bio: [
      "Business and Technology leader with 30+ years of experience across Technology, Automotive Industry, Manufacturing, Consulting Services and Enterprise Software, including nearly 20 years with IBM.",
      "Experienced in building new businesses, expanding strategic accounts and translating industry needs into technology-enabled services.",
      "At IBM, initiated and scaled Connected Vehicle Services as a significant business for automotive OEMs in India and international markets, bringing together IoT platforms, data and analytics, and cloud infrastructure.",
    ],
  },

  {
    Icon: Code,
    image: "/images/tanay.jpg",
    name: "Tanay",
    dept: "Dept. of Computer Science & Engineering, IIT Delhi",
    role: "AI Engineer - Intern",
    accent: "#826015",
    bio: [
      "Currently a 2nd-year Computer Science & Engineering undergraduate at IIT Delhi, maintaining a strong focus on the theoretical foundations of the field",
      "Deeply proficient in algorithms and probability, utilizing these mathematical frameworks to solve complex computational problems and optimize system performance.",
      "Passionate about the intersection of software and hardware, specifically exploring Electronic Design Automation (EDA) to build tools that streamline and automate the digital design lifecycle.",
    ],
  },
  {
    Icon: Code,
    image: "/images/saksham.jpg",
    objectPosition: "center 20%",
    name: "Saksham",
    dept: "Dept. of Electrical Engineering, DTU",
    role: "Circuitry & Simulation - Intern",
    accent: "#826015",
    bio: [
      "Currently pursuing a degree in Electrical Engineering at Delhi Technological University (DTU).",
      "Passionate about circuitry design and simulation, with hands-on experience in electronic systems.",
    ],
  },

  {
    Icon: Zap,
    image: "/images/aryaman.jpg",
    name: "Aryaman",
    dept: "Dept. of Electrical Engineering, IIT-BHU Varanasi",
    role: "Power Electronics - Intern",
    accent: "#826015",
    bio: [
      "Electrical Engineering student at IIT-BHU, Varanasi.",
      "Works on power electronics at AEDI.",
    ],
  },
  {
    Icon: Code,
    image: "/images/sahil.jpg",
    name: "Sahil",
    dept: "Dept. of Electrical Engineering, DTU",
    role: "Circuitry & Verifications - Intern",
    accent: "#826015",
    bio: [
      "Electrical Engineering student at Delhi Technological University (DTU).",
      "Works on circuitry and verification at AEDI.",
    ],
  },
  {
    Icon: Code,
    image: "/images/duke.jpg",
    name: "Duke Jain",
    dept: "Dept. of Biotechnology & Biochemical Engineering, IIT Delhi",
    role: "AI Engineer - Intern",
    accent: "#826015",
    bio: [
      "Currently pursuing a B.Tech in Biotechnology & Biochemical Engineering (1st year) at IIT Delhi",
      "Hands-on experience with OpenCV and computer vision pipelines",
      "Founder & Developer of IITD Connect (iitdconnect.in), a full-stack, IITD-verified closed social platform",
    ],
  },
  {
    Icon: Code,
    image: "/images/bhanu.jpg",
    name: "Bhanu Pratap Singh",
    dept: "Dept. of Biochemical Engineering and Biotechnology, IIT Delhi",
    role: "AI Engineer - Intern",
    accent: "#826015",
    bio: [
      "Currently pursuing B.Tech in Biochemical Engineering and Biotechnology (1st year) at IIT Delhi",
      "Research enthusiast",
      "Undertaking research projects in AI/ML and computational Biology",
    ],
  },
];

// ─── Demo Prompts ────────────────────────────────
export const DEMO_PROMPTS = [
  {
    label: "48V 100Ah Rack-Mount LiFePO4 Battery Pack",
    prompt:
      "Design a 48V 100Ah rack-mount LiFePO4 battery pack for telecom backup power (BTS/tower application). The pack must have integrated BMS with 100A continuous discharge, MCB protection (125A), WiFi remote monitoring capability, LCD display interface, and 19-inch rack-mount enclosure. Target use: outdoor telecom cabinets requiring -48V DC UPS backup",
  },
  {
    label: "72V Heavy-Duty Motorcycle",
    prompt:
      "Design a 72V battery pack and BMS for a heavy-duty electric motorcycle targeting 150+ km highway range. The powertrain uses an 8.0 kW nominal motor with peak surges up to 18 kW for overtaking. The battery requires ~6.0 kWh energy capacity. Total pack weight must remain under 35 kg. Use forced air cooling with aluminum heatsink fins. BMS must support continuous discharge at 8.0 kW nominal and brief 18 kW peak bursts (≤5 seconds). Include CAN bus communication for vehicle ECU integration.",
  },
  {
    label: "48V Delivery Scooter",
    prompt:
      "Design a 48V swappable battery pack and BMS for a light-duty delivery electric scooter targeting 80 km urban range. The powertrain uses a 1.5 kW nominal hub motor with peak load up to 3.5 kW on inclines. The battery requires ~2.0 kWh energy capacity. Total pack weight must remain strictly under 12 kg for easy manual swapping. Use passive cooling only. BMS must handle continuous 1.5 kW discharge with 3.5 kW peaks during hill climbs.",
  },
];

// ─── Variant Config ──────────────────────────────
export const VARIANT_CONFIG: Record<
  string,
  { color: string; bg: string; ring: string; glow: string }
> = {
  "Cost Optimized": {
    color: "#EAC97C",
    bg: "rgba(130,96,21,0.12)",
    ring: "rgba(130,96,21,0.4)",
    glow: "0 0 20px rgba(130,96,21,0.15)",
  },
  "Performance Optimized": {
    color: "#0E7490",
    bg: "rgba(14,116,144,0.08)",
    ring: "rgba(14,116,144,0.4)",
    glow: "0 0 20px rgba(14,116,144,0.15)",
  },
  "Space Optimized": {
    color: "#059669",
    bg: "rgba(5,150,105,0.08)",
    ring: "rgba(5,150,105,0.4)",
    glow: "0 0 20px rgba(5,150,105,0.15)",
  },
};
