import type { Metadata } from "next";
import Link from "next/link";
import { getMessages } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).about.title };
}

export default async function AboutPage() {
  const t = await getMessages();

  return (
    <div className="narrow section space-y-5">
      <h1 className="text-3xl font-bold">{t.about.title}</h1>
      {t.about.paragraphs.map((paragraph) => (
        <p key={paragraph} className="text-lg">
          {paragraph}
        </p>
      ))}
      <Link href="/upload" className="button">
        {t.home.start}
      </Link>
    </div>
  );
}
