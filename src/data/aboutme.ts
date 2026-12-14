import headshotImage from "@/img/headshot.jpg";

export interface AboutMe {
  name: string;
  title: string;
  institution: string;
  description: string;
  email: string;
  imageUrl?: string;
  blogUrl?: string;
  cvUrl?: string;
  googleScholarUrl?: string;
  twitterUsername?: string;
  githubUsername?: string;
  linkedinUsername?: string;
  funDescription?: string; // Gets placed in the left sidebar
  secretDescription?: string; // Gets placed in the bottom
  altName?: string;
  institutionUrl?: string;
}

export const aboutMe: AboutMe = {
  name: "Shihao(Rex) Ma",
  title: "Ph.D. in Computer Science",
  institution: "University of Toronto",
  // Note that links work in the description
  description: `
  <p>I obtained my PhD in Computer Science at the <a href="https://www.utoronto.ca/">University of Toronto</a>, under the supervision of Dr. <a href="https://x.com/BoWang87">Bo Wang</a>.</p>
  <br/>
  <p>My research focuses on multimodal integration, biological foundation models, and agentic AI for biomedicine and drug discovery. I develop AI models and agent harnesses that integrate diverse biological data, tools, and knowledge to advance precision medicine and accelerate drug discovery.</p>
  <br/>
  <p>Update Setember 2025: I recently joined <a href="https://www.xaira.com/">Xaira Therapeutics</a> as a AI Scientist intern! </p>
  <br/>
  <p>Update August 2026: I successfully defended my PhD at the <a href="https://www.utoronto.ca/">University of Toronto</a>!</p>
  <br/>
  <p>Update December 2026: I joined <a href="https://www.xaira.com/">Xaira Therapeutics</a> as an AI Scientist!</p>
  `.trim(),
  email: "rexmashi00@gmail.com",
  imageUrl: headshotImage.src,
  googleScholarUrl: "https://scholar.google.com/citations?user=JeW_QPYAAAAJ&hl=en",
  githubUsername: "rexxxx1234",
  linkedinUsername: "rex-ma-20a455113",
  twitterUsername: "RexMa9",
  cvUrl: "./Shihao_Ma_s_Resume.pdf",
  institutionUrl: "https://www.utoronto.ca/",
  // altName: "",
  // secretDescription: "I like dogs.",
};
