import type { Metadata } from "next";
import MediaCardGrid, { type MediaCardItem } from "@/components/MediaCardGrid";

export const metadata: Metadata = {
  title: "Research · Ritvik Ellendula",
  description:
    "GRASP work on a multimodal printer nozzle and a 128-pixel line sensor, plus earlier writing on EEG, redlining, muscular dystrophy, and remote-work wages.",
};

const RESEARCH: MediaCardItem[] = [
  {
    id: "grasp-printer",
    type: "affiliated",
    eyebrow: "GRASP · AddLab",
    title: "Multimodal 3D Printer",
    blurb:
      "I'm working on motion control for a rotating nozzle: a geared NEMA 17, an A4988, and an AS5600. The sketch is split into stepper, encoder, and PID files. The screen still does not show the shaft angle.",
    href: "/projects/multimodal-3d-printer",
    tags: ["AddLab", "AS5600", "A4988", "Stepper"],
    media: {
      kind: "image",
      src: "/projects/multimodal-3d-printer/toolhead.jpg",
      alt: "Rotating toolhead on the AddLab Aerotech printer",
    },
  },
  {
    id: "grasp-imager",
    type: "affiliated",
    eyebrow: "GRASP · ModLab",
    title: "360° UAV Imaging",
    blurb:
      "I'm integrating a 128-pixel TSL1401 on an nRF54L15 so one scan can become a row of an image. The readout is written and has not been run on this board.",
    href: "/projects/3d-imaging-uav",
    tags: ["ModLab", "TSL1401", "nRF54L15"],
    media: {
      kind: "image",
      src: "/projects/3d-imaging-uav/setup.jpg",
      alt: "nRF board and J-Link on the ModLab bench for the line sensor",
    },
  },
  {
    id: "001",
    type: "affiliated",
    eyebrow: "Brain-Computer Interfaces",
    title: "EEG-to-Image Generation for Brain Injury Communication (ArXiv)",
    blurb:
      "Mentored student project on EEG-to-image generation. I helped move an existing DreamDiffusion repository into a Colab notebook others could run. The write-up is an arXiv preprint, not a peer-reviewed paper.",
    href: "/research/dreamdiffusion",
    tags: ["EEG Signal Processing", "Diffusion Models", "PyTorch", "Machine Learning", "NumPy","Deep Learning"],
    media: { kind: "image", src: "/research/dreamdiffusion.png", alt: "Figure from the DreamDiffusion write-up" },
  },
  {
    id: "002",
    type: "affiliated",
    eyebrow: "Epidemiology Research",
    title: "Neighborhood Redlining and Health Outcomes (Public Health, 2025)",
    blurb:
      "I am a coauthor on a Wayne State systematic review of how historic HOLC grades relate to later health outcomes. The review scores study quality. It does not pool the papers into one effect size.",
    href: "/research/redlining",
    tags: ["Systematic Review", "Statistical Analysis", "Health Equity", "Epidemiology","Redlining"],
    media: { kind: "image", src: "/research/redlining.png", alt: "Figure from the redlining review" },
  },
  {
    id: "003",
    type: "independent",
    eyebrow: "Muscular Dystrophy & Machine Learning",
    title: "Machine Learning for Muscular Dystrophy Diagnosis (SSRN)",
    blurb:
      "I used GEO gene-expression data to see which supervised models could separate dystrophy samples from controls. I wrote the preprocessing and the evaluation. The write-up includes where those models stop working.",
    href: "/research/muscular-dystrophy",
    tags: ["Bioinformatics", "Machine Learning", "Data Pre-Processing & Normalization", "NumPy", "Scikit-learn"],
    media: { kind: "image", src: "/research/muscular-dystrophy.png", alt: "Figure from the muscular dystrophy write-up" },
  },
  {
    id: "004",
    type: "independent",
    eyebrow: "Econometrics Research",
    title: "How does the relationship between remote work and salary vary by company size in the global tech workforce? (SSRN)",
    blurb:
      "I looked at 130,000+ tech salary records to see how remote work and company size show up in wages. Most of the work was specifying the model and checking whether ANOVA's assumptions held.",
    href: "/research/econometrics",
    tags: ["R", "ANOVA Test", "Data Visualization", "Economics"],
    media: { kind: "image", src: "/research/econometrics.png", alt: "Figure from the wage write-up" },
  },
];

export default function ResearchPage() {
  return (
    <div className="bg-speckle min-h-screen">
      <main className="mx-auto w-full max-w-6xl px-8 py-14">
        <MediaCardGrid
          title="Research"
          subtitle="Nozzle motion in AddLab and a line sensor in ModLab, both through GRASP, plus earlier writing."
          items={RESEARCH}
          columns={2}
          filters={[
            { label: "All", value: "all" },
            { label: "Affiliated", value: "affiliated" },
            { label: "Independent", value: "independent" },
          ]}
          defaultFilter="all"
          showTypePill={true}
        />
      </main>
    </div>
  );
}
