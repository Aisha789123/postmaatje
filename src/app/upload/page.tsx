import type { Metadata } from "next";
import { currentUserId } from "@/auth";
import { UploadForm } from "@/components/upload-form";
import { getMessages } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).upload.title };
}

export default async function UploadPage() {
  const t = await getMessages();
  const loggedIn = Boolean(await currentUserId());

  return (
    <div className="narrow section">
      <div className="mb-8 space-y-3">
        <h1 className="text-3xl font-bold">{t.upload.title}</h1>
        <p className="text-lg">{t.upload.lead}</p>
        {!loggedIn && <p className="text-muted">{t.upload.notSaved}</p>}
      </div>
      <UploadForm loggedIn={loggedIn} />
    </div>
  );
}
