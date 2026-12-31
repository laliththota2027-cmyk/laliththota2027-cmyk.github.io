import { AiProjects } from "@/components/ai-projects";
import { Ask } from "@/components/ask";
import { Beyond } from "@/components/beyond";
import { Contact } from "@/components/contact";
import { Opening } from "@/components/opening";
import { Record } from "@/components/record";
import { WorkRow } from "@/components/work-row";

export default function Home() {
  return (
    <main>
      <Opening />
      <WorkRow />
      <AiProjects />
      <Record />
      <Beyond />
      <Ask />
      <Contact />
    </main>
  );
}
