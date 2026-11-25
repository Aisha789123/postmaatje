"use client";

import { useEffect, useState } from "react";
import { getLanguage, type LanguageCode } from "@/lib/languages";
import { useI18n } from "./i18n";
import { Icon } from "./icon";

// Reads the parts one by one: some phones stop a single long utterance halfway.
export function ReadAloud({ parts, language }: { parts: string[]; language: LanguageCode }) {
  const { t } = useI18n();
  const [speaking, setSpeaking] = useState(false);
  const [missing, setMissing] = useState(false);

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  function start() {
    const voice = findVoice(language);
    if (!voice) return setMissing(true);
    speechSynthesis.cancel();
    parts.forEach((part, index) => {
      const utterance = new SpeechSynthesisUtterance(part);
      utterance.voice = voice;
      utterance.lang = voice.lang;
      utterance.rate = 0.9;
      if (index === parts.length - 1) utterance.onend = () => setSpeaking(false);
      speechSynthesis.speak(utterance);
    });
    setSpeaking(true);
  }

  function stop() {
    speechSynthesis.cancel();
    setSpeaking(false);
  }

  return (
    <div>
      <button type="button" onClick={speaking ? stop : start} className="button-quiet">
        <Icon name={speaking ? "stop" : "speaker"} />
        {speaking ? t.result.stopReading : t.result.read}
      </button>
      {missing && (
        <p role="status" className="mt-2">
          {t.result.noSpeech}
        </p>
      )}
    </div>
  );
}

function findVoice(language: LanguageCode): SpeechSynthesisVoice | undefined {
  if (!("speechSynthesis" in window)) return undefined;
  const wanted = getLanguage(language).speech.toLowerCase();
  const voices = speechSynthesis.getVoices();
  return (
    voices.find((voice) => voice.lang.toLowerCase().replace("_", "-") === wanted) ??
    voices.find((voice) => voice.lang.toLowerCase().startsWith(language))
  );
}
