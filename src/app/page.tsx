import { resumeData } from "@/data/resume";
import { ContactLink } from "@/components/ContactLink";
import { ExperienceItem } from "@/components/ExperienceItem";
import { H2 } from "@/components/common/H2";

export default function Home() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 md:gap-16 pt-16 pb-24">
      {/* Left column */}
      <aside>
        <div className="border-t border-border pt-8">
          <p className="text-lg leading-relaxed">{resumeData.bio}</p>
        </div>

        <div className="mt-16 divide-y divide-border border-t border-border">
          {resumeData.contacts.map((contact) => (
            <ContactLink
              key={contact.label}
              href={contact.href}
              display={contact.display}
            />
          ))}
        </div>
      </aside>

      {/* Right column */}
      <section>
        <div className="border-t border-border pt-8">
          <H2 title="Experience" />
        </div>

        <div className="divide-y divide-border border-t border-border mt-8">
          {resumeData.experience.map((entry, i) => (
            <ExperienceItem key={i} entry={entry} />
          ))}
        </div>
      </section>
    </div>
  );
}
