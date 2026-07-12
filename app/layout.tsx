import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "./components/Sidebar";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const siteUrl = "https://abhirajc.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Abhiraj Chaudhary — Software Engineer | AI, XR & Full-Stack",
    template: "%s | Abhiraj Chaudhary",
  },
  description:
    "Software Engineer specializing in AI, XR/VR, and full-stack development. ASU CS graduate skilled in React, Next.js, Spring Boot, Unity, and cloud systems.",
  keywords: [
    "Abhiraj Chaudhary",
    "Software Engineer",
    "Full Stack Developer",
    "AI Developer",
    "XR Developer",
    "VR Developer",
    "React Developer",
    "Next.js",
    "Spring Boot",
    "Unity",
    "Unreal Engine",
    "ASU Computer Science",
    "Arizona State University",
    "TypeScript",
    "Node.js",
    "Java",
    "Python",
    "C++",
    "AWS",
    "Portfolio",
  ],
  authors: [{ name: "Abhiraj Chaudhary", url: siteUrl }],
  creator: "Abhiraj Chaudhary",
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Abhiraj Chaudhary",
    title: "Abhiraj Chaudhary — Software Engineer | AI, XR & Full-Stack",
    description:
      "Software Engineer specializing in AI, XR/VR, and full-stack development. ASU CS graduate skilled in React, Next.js, Spring Boot, Unity, and cloud systems.",
    images: [
      {
        url: "/preview.jpg",
        width: 1200,
        height: 630,
        alt: "Abhiraj Chaudhary — Software Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhiraj Chaudhary — Software Engineer | AI, XR & Full-Stack",
    description:
      "Software Engineer specializing in AI, XR/VR, and full-stack development. ASU CS graduate skilled in React, Next.js, Spring Boot, Unity, and cloud systems.",
    images: ["/preview.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Abhiraj Chaudhary",
      url: siteUrl,
      email: "rajabhirajusa@gmail.com",
      jobTitle: "Software Engineer",
      description:
        "Software Engineer based in Springfield, Missouri, specializing in AI, XR/VR, and full-stack development. Experienced with React, Next.js, Spring Boot, Unity, Unreal Engine, and cloud infrastructure.",
      image: `${siteUrl}/images/abhiraj.jpg`,
      sameAs: [
        "https://www.linkedin.com/in/abhiraj-chaudhary/",
        "https://github.com/Abhiraj03",
        "https://abhirajc.com",
      ],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Arizona State University",
        sameAs: "https://www.asu.edu",
      },
      knowsAbout: [
        "TypeScript", "JavaScript", "Python", "Java", "C++", "C#",
        "React", "Next.js", "Node.js", "Spring Boot", "GraphQL", "gRPC",
        "Unity", "Unreal Engine 5", "OpenXR", "VR Development", "AR Development",
        "AWS", "Docker", "Kubernetes", "PostgreSQL", "MongoDB",
        "Artificial Intelligence", "Machine Learning", "Full Stack Development",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "AbhirajGPT — Abhiraj Chaudhary Portfolio",
      description:
        "A conversational portfolio for Abhiraj Chaudhary — explore projects, resume, tech stack, and contact in a ChatGPT-style interface.",
      author: { "@id": `${siteUrl}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} text-white`}>
        <div className="fixed inset-0 -z-20 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950" />

        <DecorativeBG />

        <div className="flex h-screen relative z-0">
          <Sidebar />

          <main className="w-full md:flex-1 overflow-y-auto pt-14 md:pt-0">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

function DecorativeBG() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div
        className="
          absolute -top-24 -left-24
          h-[520px] w-[520px]
          rounded-full bg-yellow-500/20
          blur-[120px]
        "
      />
      <div
        className="
          absolute -bottom-24 -right-20
          h-[560px] w-[560px]
          rounded-full bg-sky-500/20
          blur-[140px]
        "
      />
      <div
        className="
          absolute top-1/2 left-1/4 -translate-x-1/2
          h-[700px] w-[700px]
          rounded-full bg-violet-500/15
          blur-[140px]
        "
      />
      <div
        className="
          absolute bottom-1/2 left-1/3 translate-x-1/2
          h-[600px] w-[600px]
          rounded-full bg-green-500/15
          blur-[140px]
        "
      />
    </div>
  );
}
