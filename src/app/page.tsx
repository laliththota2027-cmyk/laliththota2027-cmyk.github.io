import { AiProjects } from "@/components/ai-projects";
import { Ask } from "@/components/ask";
import { Beyond } from "@/components/beyond";
import { Contact } from "@/components/contact";
import { Opening } from "@/components/opening";
import { Record } from "@/components/record";
import { SiteNav } from "@/components/site-nav";
import { WorkRow } from "@/components/work-row";
import { person, site } from "@/content/profile";

// Lets search engines tie this page to the right person.
const about = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: person.name,
    description: person.headline,
    url: site,
    image: `${site}/photo/share.jpg`,
    sameAs: [person.linkedin],
    affiliation: { "@type": "CollegeOrUniversity", name: "Masters' Union" },
  },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(about) }} />
      <SiteNav home />
      <main id="main" tabIndex={-1}>
        <Opening />
        <WorkRow />
        <AiProjects />
        <Record />
        <Beyond />
        <Ask />
        <Contact />
      </main>
    </>
  );
}
