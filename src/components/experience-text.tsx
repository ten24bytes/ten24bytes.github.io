"use client";

import { fillYears } from "@/lib/experience";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * Text whose {career} and {genai} years are counted up to today. The static
 * HTML holds the values from build time; the browser then brings them up to date.
 */
export function ExperienceText({ text, builtAt }: { text: string; builtAt: string }) {
  return useSyncExternalStore(
    subscribe,
    () => fillYears(text, new Date()),
    () => fillYears(text, new Date(builtAt)),
  );
}
