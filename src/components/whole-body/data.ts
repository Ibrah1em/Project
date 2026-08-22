import {
  Brain,
  HeartPulse,
  ShieldPlus,
  Waves,
  Wind,
  Scale,
  Sparkles,
  Baby,
  PersonStanding,
  HandHeart,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";

export type SystemItem = {
  id: string;
  label: string;
  body: string;
  icon: LucideIcon;
  side: "left" | "right";
};

export const systems: SystemItem[] = [
  {
    id: "brain",
    label: "Brain Health",
    body: "Oral inflammation has been linked to cognitive decline and a higher risk of neurodegenerative diseases.",
    icon: Brain,
    side: "left",
  },
  {
    id: "heart",
    label: "Heart Health",
    body: "Gum disease is linked to an increased risk of heart disease, stroke, and high blood pressure.",
    icon: HeartPulse,
    side: "left",
  },
  {
    id: "immune",
    label: "Immune System",
    body: "Chronic oral infections can weaken your immune response and trigger body-wide inflammation.",
    icon: ShieldPlus,
    side: "left",
  },
  {
    id: "digestive",
    label: "Digestive Health",
    body: "Poor oral health can disrupt your gut microbiome and affect how well you absorb nutrients.",
    icon: Waves,
    side: "left",
  },
  {
    id: "respiratory",
    label: "Respiratory Health",
    body: "Bacteria from the mouth can be inhaled into the lungs, increasing the risk of respiratory infections and illness.",
    icon: Wind,
    side: "right",
  },
  {
    id: "hormonal",
    label: "Hormonal Balance",
    body: "Oral inflammation can impact hormone levels and is linked to conditions like PCOS and diabetes.",
    icon: Scale,
    side: "right",
  },
  {
    id: "skin",
    label: "Skin Health",
    body: "Bacteria and inflammation can contribute to acne, rosacea, and premature aging.",
    icon: Sparkles,
    side: "right",
  },
  {
    id: "pregnancy",
    label: "Pregnancy Health",
    body: "Gum disease is linked to preterm birth, low birth weight, and other pregnancy complications.",
    icon: Baby,
    side: "right",
  },
];

export const outcomes = [
  {
    id: "longevity",
    label: "Longevity",
    body: "Good oral health reduces chronic inflammation and supports a stronger immune system — key factors in living longer.",
    icon: PersonStanding,
  },
  {
    id: "quality",
    label: "Quality of Life",
    body: "A healthy mouth improves comfort, confidence, nutrition, sleep, and overall well-being so you can enjoy life to the fullest.",
    icon: HandHeart,
  },
  {
    id: "tooth-loss",
    label: "Tooth Loss",
    body: "Untreated gum disease is the leading cause of tooth loss, which can lead to difficulty eating, poor nutrition, decreased self-esteem, and reduced quality of life.",
    icon: TriangleAlert,
  },
];
