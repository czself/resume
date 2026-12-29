export type ProjectCategory = "Robotics" | "Embedded" | "OpenSource" | "Tools";

export type ProjectLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type ProjectCaseStudy = {
  role: string;
  background: string;
  architecture: {
    title: string;
    summary: string;
    flowLabel?: string;
    flow: { label: string; title: string; description: string }[];
  };
  decisions: { title: string; problem: string; implementation: string; result: string }[];
  results: { label: string; title: string; description: string }[];
  collaboration: string;
};

export type Project = {
  slug: string;
  index: string;
  category: ProjectCategory;
  year: string;
  title: string;
  subtitle: string;
  summary: string;
  technologies: string[];
  facts: { value: string; label: string }[];
  highlights: string[];
  implementationHeading?: string;
  caseStudy?: ProjectCaseStudy;
  boundaries: string[];
  visual: "robot-system" | "heavy-chassis" | "community" | "gimbal" | "firmware" | "terminal" | "knowledge" | "build-reuse" | "walk-state" | "cantools-integers";
  image?: { src: string; alt: string; caption: string };
  evidenceImages?: { src: string; alt: string; caption: string }[];
  links: ProjectLink[];
};
