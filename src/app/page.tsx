import DeckApp from "@/components/DeckApp";
import { education, experience, profile, projects } from "@/lib/data";

export default function HomePage() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.positioning,
    url: process.env.NEXT_PUBLIC_BASE_URL || "https://utsabsinha.com",
    email: `mailto:${profile.email}`,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: profile.university,
    },
    sameAs: [profile.github, profile.linkedin],
    knowsAbout: [
      "Machine Learning",
      "Natural Language Processing",
      "Computer Vision",
      "PyTorch",
      "scikit-learn",
      "FastAPI",
      "React.js",
      "TypeScript",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <DeckApp />
      <noscript>
        <div style={{ padding: "2rem", maxWidth: "720px", margin: "0 auto", fontFamily: "sans-serif" }}>
          <h1>{profile.name} — {profile.positioning}</h1>
          <p>{profile.description}</p>
          <h2>Projects</h2>
          <ul>
            {projects.map((p) => (
              <li key={p.id}>
                <strong>{p.title}</strong>: {p.subtitle}
              </li>
            ))}
          </ul>
          <h2>Experience</h2>
          <ul>
            {experience.map((e) => (
              <li key={e.id}>
                {e.title} at {e.org} ({e.period})
              </li>
            ))}
          </ul>
          <h2>Education</h2>
          <ul>
            {education.map((ed) => (
              <li key={ed.degree}>
                {ed.degree} — {ed.institution} ({ed.score})
              </li>
            ))}
          </ul>
          <p>
            Contact: {profile.email} | {profile.phone} | Resume: {profile.resumeUrl}
          </p>
        </div>
      </noscript>
    </>
  );
}
