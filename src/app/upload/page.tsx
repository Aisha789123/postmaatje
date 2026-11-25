import type { Metadata } from "next";
import { auth } from "@/auth";
import { UploadForm } from "@/components/upload-form";
import { getMessages } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).upload.title };
}

export default async function UploadPage() {
  const t = await getMessages();
  const session = await auth();

  return (
    <>
      <h1 className="mb-3 text-3xl font-bold">{t.upload.title}</h1>
      <p className="mb-8 text-lg">{t.upload.lead}</p>
      <UploadForm loggedIn={Boolean(session)} />
    </>
  );
}
