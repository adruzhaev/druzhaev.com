import { aboutData } from "@/data/resume";
import { H2 } from "@/components/common/H2";

export default function About() {
  return (
    <div className="max-w-2xl pt-16 pb-24">
      <div className="border-t border-border pt-8">
        <H2 className="mb-8" title="About" />

        <div className="space-y-6">
          {aboutData.paragraphs.map((paragraph, i) => (
            <p key={i} className="text-lg leading-relaxed text-muted">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
