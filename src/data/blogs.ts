import hampta from "../assets/images/common/hamptapass.webp";
import triund from "../assets/images/treks/triund/1.jpeg";
import kareri from "../assets/images/treks/kareri-lake/1.jpeg";
import kheerganga from "../assets/images/treks/kheerganga/1.jpg";
import img1 from "../assets/images/common/img1.jpg";
import img2 from "../assets/images/common/img2.jpg";
import img3 from "../assets/images/common/img3.jpg";
import mountain from "../assets/images/common/mountain.jpg";

export interface BlogSection {
  heading?: string;
  text: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  featured?: boolean;
  sections: BlogSection[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "bhrigu-lake-high-altitude-gem",
    title: "Bhrigu Lake Trek: A High-Altitude Gem in Himachal",
    excerpt:
      "Nestled above Manali, the Bhrigu Lake trek offers Pir Panjal views and a glacial lake steeped in mythology.",
    category: "High Altitude",
    author: "Nishant Kumar",
    date: "12 May 2025",
    readTime: "6 min",
    image: img3,
    featured: true,
    sections: [
      {
        text: "Bhrigu Lake sits at about 4,300 metres above Gulaba, a short drive from Manali. The lake is tied to sage Bhrigu, who is said to have meditated on its shore. What you feel on the ground is simpler: a steep meadow climb, thinning air, and a still circle of water under snow peaks.",
      },
      {
        heading: "Who this trek is for",
        text: "It is short on paper — two to three days — but the altitude is real. If you have done Triund or Kheerganga and want a proper Himalayan lake without a week on the trail, Bhrigu is the next step. Come fit, go slow, and drink more water than you think you need.",
      },
      {
        heading: "When to go",
        text: "Late June to September is the window. Early season can still hold snow on the final ridge. Monsoon paints the meadows, but carry a hard shell. October is clearer and colder; nights drop fast once the sun leaves the bowl.",
      },
      {
        heading: "How we run it",
        text: "Treki Nik camps below the lake so the summit day stays light. We keep groups small, carry spare layers, and turn around if the pass weather closes in. The lake is the goal — getting everyone down safely is the standard.",
      },
    ],
  },
  {
    slug: "hiking-hampta-pass",
    title: "Hiking Hampta Pass: Gateway to Himachal’s Hidden Valleys",
    excerpt:
      "Alpine meadows, a high pass, then the sudden desert of Lahaul — Hampta is Himachal’s great crossover trek.",
    category: "Pass Treks",
    author: "Treki Nik Team",
    date: "28 Apr 2025",
    readTime: "8 min",
    image: hampta,
    sections: [
      {
        text: "Few treks show two Himachals in one week. You start in the green of Kullu — river camps, wildflowers, boulder fields — and on pass day the world flips. The Chandra valley is raw rock and wind. That contrast is why Hampta Pass stays on every serious Himachal list.",
      },
      {
        heading: "The crossing",
        text: "Pass day is long. You climb from Balu Ka Gera, rest on the 4,270 m saddle with Indrasan in view, then drop to Shea Goru. Poles help on the scree. We start early so you are off the pass before afternoon weather.",
      },
      {
        heading: "Chandra Tal",
        text: "If roads and energy allow, we add Chandra Tal after Chatru. The lake is a different mood — moonscape, turquoise water, a night that feels further from Manali than the map suggests.",
      },
    ],
  },
  {
    slug: "triund-beginners-paradise",
    title: "Trek to Triund: The Beginner’s Paradise in the Dhauladhar",
    excerpt:
      "A forest trail, a ridge camp, and Dhauladhar sunrise — Triund is still the best first Himalayan night out.",
    category: "Beginner",
    author: "Nishant Kumar",
    date: "10 Apr 2025",
    readTime: "5 min",
    image: triund,
    sections: [
      {
        text: "Triund works because it is honest. You walk from McLeod Ganj, you gain height, you sleep on a ridge looking at snow. No technical climbing, no week of logistics — just a real mountain night. That is why we still take first-timers here before anything longer.",
      },
      {
        heading: "Keep it simple",
        text: "Start early, carry a warm layer, and do not rush the last kilometre. The ridge can be windy after sunset. We camp on designated sites and pack out everything. If you have extra legs the next morning, a walk towards Laka Got is worth the extra hour.",
      },
    ],
  },
  {
    slug: "kareri-lake-quiet-dhauladhar",
    title: "Kareri Lake: The Quiet Twin of Triund",
    excerpt:
      "Same Dhauladhar wall, far fewer people — a glacial lake trek through Gaddi shepherd country.",
    category: "Lakes",
    author: "Treki Nik Team",
    date: "02 Mar 2025",
    readTime: "6 min",
    image: kareri,
    sections: [
      {
        text: "If Triund is the postcard, Kareri is the letter you keep. The trail from Kareri village follows water almost the whole way. You camp once by the river, once at the lake. The bowl under Minkiani feels remote even though Dharamshala is a short drive from the roadhead.",
      },
      {
        heading: "What to expect",
        text: "Three days, moderate effort, cold nights. Snow can linger into May. We recommend this for walkers who enjoyed Triund and want a lake, not a crowd.",
      },
    ],
  },
  {
    slug: "kheerganga-parvati-valley",
    title: "Kheerganga: Hot Springs at the End of the Forest",
    excerpt:
      "Parvati Valley’s favourite overnight — waterfalls, pine forest, and a soak under the stars.",
    category: "Beginner",
    author: "Treki Nik Team",
    date: "18 Feb 2025",
    readTime: "5 min",
    image: kheerganga,
    sections: [
      {
        text: "Kheerganga is social Himachal: music in Kasol, a trail from Barshaini, a meadow that smells of woodsmoke. The hot spring is the reward, but the forest and Rudra-Nag waterfall are the walk. Go on a weekday if you can. Carry cash, a headlamp, and respect the spring — it is shared and sacred.",
      },
    ],
  },
  {
    slug: "best-season-himachal-treks",
    title: "When to Trek in Himachal: A Season-by-Season Guide",
    excerpt:
      "Snow, flowers, clear autumn skies — pick the right window for Triund, Hampta, Kinnaur and the high lakes.",
    category: "Planning",
    author: "Nishant Kumar",
    date: "05 Jan 2025",
    readTime: "7 min",
    image: mountain,
    sections: [
      {
        text: "Himachal is not one season. Low treks like Triund and Prashar run almost year-round except heavy monsoon and deep winter. High lakes and passes need summer. Kinnaur has its own calendar around orchard blossom and harvest.",
      },
      {
        heading: "Spring (March–April)",
        text: "Triund, Prashar, lower Parvati. Snow patches on north slopes. Days are kind, nights are sharp.",
      },
      {
        heading: "Summer (May–June)",
        text: "Kareri, Yulla Kanda, early Bhrigu if the ridge is clear. Best mix of access and views before monsoon builds.",
      },
      {
        heading: "Monsoon & early autumn (July–September)",
        text: "Hampta Pass and Bhrigu Lake open. Meadows are loud with flowers. Pack rain kit and watch landslide news on highway days.",
      },
      {
        heading: "Autumn (October–November)",
        text: "Clear air, golden forests, cold camps. Excellent for Kheerganga, Triund, and photography. High passes start to close.",
      },
    ],
  },
  {
    slug: "what-to-pack-himachal-trek",
    title: "What to Pack for a Himachal Trek (Without Overpacking)",
    excerpt:
      "A field-tested list for weekend ridges and five-day passes — layers, feet, and what to leave at home.",
    category: "Planning",
    author: "Treki Nik Team",
    date: "20 Dec 2024",
    readTime: "6 min",
    image: img2,
    sections: [
      {
        text: "Most first-timers overpack clothes and underpack feet. For a two-day Himachal trek you need a warm layer, a rain shell, two pairs of socks, a headlamp, and a bottle. For Hampta or Bhrigu add gloves, a down or synthetic puffy, and sunglasses. We provide tents and kitchen on grouped departures.",
      },
      {
        heading: "Shoes",
        text: "Broken-in mid boots or sturdy trail shoes with grip. New boots on Hampta pass day is how blisters win.",
      },
      {
        heading: "Leave behind",
        text: "Hard suitcases, extra jeans, and speakers on quiet lake camps. A small dry bag for electronics is worth more than a third fleece.",
      },
    ],
  },
  {
    slug: "kinnaur-yulla-kanda",
    title: "Why Kinnaur’s Yulla Kanda Still Feels Wild",
    excerpt:
      "Orchards, deodar, and a high meadow shrine — a Kinnaur trail that has not been loved to death yet.",
    category: "Hidden Trails",
    author: "Nishant Kumar",
    date: "08 Nov 2024",
    readTime: "6 min",
    image: img1,
    sections: [
      {
        text: "Kullu and Kangra fill up first. Kinnaur asks for a longer drive and gives you quieter camps. Yulla Kanda is a meadow-and-lake trail with a temple, Sutlej views, and village food that still tastes like someone’s kitchen. We run it in small groups so it stays that way.",
      },
    ],
  },
];

export const blogCategories = [
  "All",
  ...Array.from(new Set(blogPosts.map((post) => post.category))),
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const current = getBlogBySlug(slug);
  if (!current) return blogPosts.slice(0, limit);
  return blogPosts
    .filter((post) => post.slug !== slug)
    .sort((a, b) => {
      const aSame = a.category === current.category ? 0 : 1;
      const bSame = b.category === current.category ? 0 : 1;
      return aSame - bSame;
    })
    .slice(0, limit);
}
