import { fill } from "@/lib/format";

export function Sections({
  sections,
  values = {},
}: {
  sections: { title: string; text: string }[];
  values?: Record<string, string | number>;
}) {
  return sections.map((section) => (
    <section key={section.title} className="panel">
      <h2 className="mb-2 text-xl font-bold">{section.title}</h2>
      <p className="text-lg">{fill(section.text, values)}</p>
    </section>
  ));
}
