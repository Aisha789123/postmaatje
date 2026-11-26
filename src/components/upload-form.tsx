"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { errorText } from "@/lib/errors";
import { fill } from "@/lib/format";
import { languages, type LanguageCode } from "@/lib/languages";
import { maxFileMb, maxPages } from "@/lib/limits";
import { saveLocalLetter } from "@/lib/local-letter";
import { shrinkImage } from "@/lib/shrink-image";
import { useI18n } from "./i18n";
import { Icon } from "./icon";

type Page = { id: string; blob: Blob; name: string; preview: string | null };

export function UploadForm({ loggedIn }: { loggedIn: boolean }) {
  const { language, t } = useI18n();
  const router = useRouter();
  const [pages, setPages] = useState<Page[]>([]);
  const [text, setText] = useState("");
  const [chosenLanguage, setChosenLanguage] = useState<LanguageCode | null>(null);
  const explainIn = chosenLanguage ?? language;
  const [working, setWorking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const previews = useRef(new Set<string>());

  useEffect(() => {
    const urls = previews.current;
    return () => urls.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  async function addFiles(files: FileList | null) {
    if (!files?.length) return;
    setError(null);
    if (pages.length + files.length > maxPages) return setError(errorText(t, "tooMany"));
    try {
      const added = await Promise.all(Array.from(files).map(toPage));
      added.forEach((page) => page.preview && previews.current.add(page.preview));
      setPages((current) => [...current, ...added]);
    } catch (problem) {
      setError(errorText(t, problem instanceof Error ? problem.message : null));
    }
  }

  function remove(id: string) {
    setPages((current) => current.filter((page) => page.id !== id));
  }

  function moveUp(index: number) {
    setPages((current) => {
      const next = [...current];
      [next[index - 1], next[index]] = [next[index], next[index - 1]];
      return next;
    });
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (pages.length === 0 && !text.trim()) return setError(errorText(t, "empty"));
    setError(null);
    setWorking(true);

    const form = new FormData();
    pages.forEach((page) => form.append("files", page.blob, page.name));
    form.append("text", text);
    form.append("language", explainIn);

    const response = await fetch(loggedIn ? "/api/letters" : "/api/analyze", {
      method: "POST",
      body: form,
    }).catch(() => null);
    const data = await response?.json().catch(() => null);
    if (!response?.ok) {
      setWorking(false);
      return setError(errorText(t, data?.error));
    }
    if (data.id) return router.push(`/letters/${data.id}`);
    saveLocalLetter({
      original: data.language,
      explanations: { [data.language]: data.explanation },
      doneSteps: [],
    });
    router.push("/result");
  }

  return (
    <form onSubmit={submit} className="space-y-8" noValidate>
      <div className="grid gap-3 sm:grid-cols-2">
        <FileButton icon="camera" label={t.upload.camera} capture onFiles={addFiles} />
        <FileButton icon="file" label={t.upload.file} multiple onFiles={addFiles} />
      </div>

      {pages.length > 0 && (
        <section aria-labelledby="pages-title">
          <h2 id="pages-title" className="mb-3 text-xl font-bold">
            {t.upload.pagesTitle}
          </h2>
          <ol className="space-y-3">
            {pages.map((page, index) => (
              <li key={page.id} className="panel flex items-center gap-4 p-3 sm:p-3">
                {page.preview ? (
                  // eslint-disable-next-line @next/next/no-img-element -- local blob preview
                  <img src={page.preview} alt="" className="size-16 rounded-lg object-cover" />
                ) : (
                  <span className="flex size-16 items-center justify-center rounded-lg bg-primary-soft text-primary">
                    <Icon name="file" size={32} />
                  </span>
                )}
                <span className="flex-1 font-bold">
                  {fill(t.upload.page, { n: index + 1 })}
                  {!page.preview && <span className="block font-normal">{t.upload.pdf}</span>}
                </span>
                {index > 0 && (
                  <button
                    type="button"
                    onClick={() => moveUp(index)}
                    className="button-quiet min-w-12 px-2"
                    aria-label={fill(t.upload.moveUp, { n: index + 1 })}
                  >
                    <Icon name="up" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => remove(page.id)}
                  className="button-quiet min-w-12 px-2"
                  aria-label={fill(t.upload.remove, { n: index + 1 })}
                >
                  <Icon name="trash" />
                </button>
              </li>
            ))}
          </ol>
        </section>
      )}

      <details className="panel" open={text.length > 0 || undefined}>
        <summary className="cursor-pointer text-lg font-bold text-primary">
          {t.upload.pasteText}
        </summary>
        <label htmlFor="letter-text" className="label mt-4">
          {t.upload.textLabel}
        </label>
        <textarea
          id="letter-text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={8}
          className="field"
        />
      </details>

      <div>
        <label htmlFor="explain-in" className="label text-lg">
          {t.upload.language}
        </label>
        <select
          id="explain-in"
          value={explainIn}
          onChange={(event) => setChosenLanguage(event.target.value as LanguageCode)}
          className="field"
        >
          {languages.map((option) => (
            <option key={option.code} value={option.code} lang={option.code}>
              {option.name}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <p role="alert" className="alert">
          {error}
        </p>
      )}

      <div className="space-y-4">
        <button type="submit" className="button w-full" disabled={working}>
          {t.upload.submit}
          <Icon name="arrow" />
        </button>
        {working && (
          <p className="flex items-center justify-center gap-3 font-bold" aria-hidden="true">
            <span className="size-6 animate-spin rounded-full border-4 border-primary-soft border-t-primary" />
            {t.upload.working}
          </p>
        )}
        <p aria-live="polite" className="sr-only">
          {working ? t.upload.working : ""}
        </p>
      </div>
    </form>
  );
}

function FileButton({
  icon,
  label,
  capture,
  multiple,
  onFiles,
}: {
  icon: "camera" | "file";
  label: string;
  capture?: boolean;
  multiple?: boolean;
  onFiles: (files: FileList | null) => void;
}) {
  return (
    <label className="button-quiet min-h-20 cursor-pointer text-lg has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-focus">
      <Icon name={icon} size={28} />
      {label}
      <input
        type="file"
        className="sr-only"
        accept={capture ? "image/*" : "image/*,application/pdf"}
        capture={capture ? "environment" : undefined}
        multiple={multiple}
        onChange={(event) => {
          onFiles(event.target.files);
          event.target.value = "";
        }}
      />
    </label>
  );
}

let nextId = 0;

async function toPage(file: File): Promise<Page> {
  const id = String(nextId++);
  if (file.type === "application/pdf") {
    if (file.size > maxFileMb * 1024 * 1024) throw new Error("tooBig");
    return { id, blob: file, name: file.name, preview: null };
  }
  if (!file.type.startsWith("image/")) throw new Error("wrongType");
  const blob = await shrinkImage(file).catch(() => {
    throw new Error("wrongType");
  });
  return { id, blob, name: `page-${id}.jpg`, preview: URL.createObjectURL(blob) };
}
