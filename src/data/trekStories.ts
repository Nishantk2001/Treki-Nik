export type TrekStoryChapter = {
  id: string;
  peak: string;
  altitude: string;
  season: string;
  days: string;
  title: string;
  excerpt: string;
  story: string[];
  mood: string;
};

export const trekStoryChapters: TrekStoryChapter[] = [
  {
    id: "triund",
    peak: "Triund Ridge",
    altitude: "2,850 m",
    season: "Oct weekends",
    days: "2 days",
    title: "First ridge night",
    excerpt:
      "The night Dhauladhar felt close enough to touch — and Treki Nik found its voice.",
    story: [
      "We walked up from McLeod Ganj with daypacks and more nerves than gear lists. By sunset the ridge held a thin line of tents and a sky that refused to go quiet.",
      "That night taught me the simple rule we still follow: small groups, honest grades, and enough silence for the mountains to do the talking.",
    ],
    mood: "Where it started",
  },
  {
    id: "kareri",
    peak: "Kareri Lake",
    altitude: "2,930 m",
    season: "May – Jun",
    days: "3 days",
    title: "Meadow quiet",
    excerpt:
      "A glacial lake, pine shade, and the first time guests asked to stay an extra hour for the light.",
    story: [
      "Kareri is where pace matters more than summit photos. The trail softens into meadows, then opens onto water that mirrors every cloud.",
      "We still build buffer time here — for tea, for cold fingers dipping in the lake, for the kind of quiet people book a trek to find.",
    ],
    mood: "Slow & clear",
  },
  {
    id: "kheerganga",
    peak: "Kheerganga",
    altitude: "2,960 m",
    season: "Apr – Jun",
    days: "2 days",
    title: "Hot spring evenings",
    excerpt:
      "Parvati forest, waterfall mist, and a soak under the stars at the meadow.",
    story: [
      "Kheerganga is social Himachal — laughter on the trail, steam rising from the spring, and first-timers realizing overnight trekking can feel friendly.",
      "We keep groups paced and gear light here, so the hot spring is a reward, not a scramble.",
    ],
    mood: "Warm finish",
  },
  {
    id: "prashar",
    peak: "Prashar Lake",
    altitude: "2,730 m",
    season: "Mar – Jun",
    days: "2 days",
    title: "Floating island light",
    excerpt:
      "A pagoda temple, a circular lake, and Mandi ridges that feel like home base.",
    story: [
      "Prashar is close to Mandi and still feels like a proper mountain night. Families love it; photographers chase the floating island.",
      "This is often where we introduce people to camping before the harder days.",
    ],
    mood: "Close to Mandi",
  },
  {
    id: "yulla",
    peak: "Yulla Kanda",
    altitude: "3,050 m",
    season: "Jun – Oct",
    days: "3 days",
    title: "Quieter Kinnaur",
    excerpt:
      "Fewer footprints, wider meadows — the trail we reach for when guests want space.",
    story: [
      "Yulla Kanda is the antidote to crowded weekends. Kinnaur light is sharper, camps feel farther apart, and evenings stretch longer.",
      "This chapter is still being written with every season — the photos will land here next.",
    ],
    mood: "Wide open",
  },
];

export const trekStoryGallery = [
  { id: "g1", label: "Dawn ridge", caption: "First light on Dhauladhar", tone: "dawn" },
  { id: "g2", label: "Pass day", caption: "Wind line above the saddle", tone: "pass" },
  { id: "g3", label: "Camp kitchen", caption: "Steam, dal, cold fingers", tone: "camp" },
  { id: "g4", label: "Lake mirror", caption: "Still water, thin air", tone: "lake" },
  { id: "g5", label: "Trail family", caption: "Small group, long day", tone: "group" },
  { id: "g6", label: "Descent gold", caption: "Evening light on switchbacks", tone: "dusk" },
] as const;
