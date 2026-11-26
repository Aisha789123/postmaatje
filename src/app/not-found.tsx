import Link from "next/link";
import { getMessages } from "@/lib/i18n";

export default async function NotFound() {
  const t = await getMessages();
  return (
    <div className="narrow section">
      <div className="panel space-y-4">
        <h1 className="text-2xl font-bold">{t.common.notFound}</h1>
        <Link href="/" className="button">
          {t.common.home}
        </Link>
      </div>
    </div>
  );
}
