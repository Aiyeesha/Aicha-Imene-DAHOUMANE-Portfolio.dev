"use client";

// TrackAwareExperience.tsx
// ------------------------
// "Experience" timeline of the home page for the active track. Same jobs and
// dates in both tracks; only the role wording and the order of the
// achievements change (content/experience.tsx). The items come from the
// server, so the contract wording (CONTRACT_END) never depends on the
// visitor's clock.

import { useTrack, type Track } from "@/app/[locale]/providers";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import type { ExperienceItem } from "@/content/experience";

export default function TrackAwareExperience({
  items,
  moreLabel,
}: {
  items: Record<Track, ExperienceItem[]>;
  moreLabel?: string;
}) {
  const { track } = useTrack();
  return <ExperienceTimeline items={items[track]} moreLabel={moreLabel} />;
}
