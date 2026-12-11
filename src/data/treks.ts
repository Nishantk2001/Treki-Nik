/* Trek photos live in src/assets/images/treks/<slug>/ — upload as 1, 2, 3 */
import kareri1 from "../assets/images/treks/kareri-lake/1.jpeg";
import kareri2 from "../assets/images/treks/kareri-lake/2.jpeg";
import kareri3 from "../assets/images/treks/kareri-lake/3.jpeg";
import triund1 from "../assets/images/treks/triund/1.jpeg";
import triund2 from "../assets/images/treks/triund/2.jpeg";
import triund3 from "../assets/images/treks/triund/3.jpeg";
import kheerganga1 from "../assets/images/treks/kheerganga/1.jpg";
import kheerganga2 from "../assets/images/treks/kheerganga/2.jpg";
import kheerganga3 from "../assets/images/treks/kheerganga/3.jpg";
import prashar1 from "../assets/images/treks/prashar-lake/1.jpg";
import prashar2 from "../assets/images/treks/prashar-lake/2.jpg";
import prashar3 from "../assets/images/treks/prashar-lake/3.jpg";
import yulla1 from "../assets/images/treks/yulla-kanda/1.jpg";
import yulla2 from "../assets/images/treks/yulla-kanda/2.jpg";
import yulla3 from "../assets/images/treks/yulla-kanda/3.jpg";
import kalaTop1 from "../assets/images/treks/kala-top-dalhousie/1.jpg";
import kalaTop2 from "../assets/images/treks/kala-top-dalhousie/2.jpg";
import kalaTop3 from "../assets/images/treks/kala-top-dalhousie/3.jpg";
import krol1 from "../assets/images/treks/krol-tibba/1.jpg";
import krol2 from "../assets/images/treks/krol-tibba/2.jpg";
import krol3 from "../assets/images/treks/krol-tibba/3.jpg";
import churdhar1 from "../assets/images/treks/churdhar/1.jpg";
import churdhar2 from "../assets/images/treks/churdhar/2.jpg";
import churdhar3 from "../assets/images/treks/churdhar/3.jpg";
import bir1 from "../assets/images/treks/bir-billing/1.jpg";
import bir2 from "../assets/images/treks/bir-billing/2.jpg";
import bir3 from "../assets/images/treks/bir-billing/3.jpg";
import bijli1 from "../assets/images/treks/bijli-mahadev/1.jpg";
import bijli2 from "../assets/images/treks/bijli-mahadev/2.jpg";
import bijli3 from "../assets/images/treks/bijli-mahadev/3.jpg";
import peej1 from "../assets/images/treks/peej-kullu/1.jpg";
import peej2 from "../assets/images/treks/peej-kullu/2.jpg";
import peej3 from "../assets/images/treks/peej-kullu/3.jpg";
import kamrunag1 from "../assets/images/treks/dev-kamrunag/1.jpg";
import kamrunag2 from "../assets/images/treks/dev-kamrunag/2.jpg";
import kamrunag3 from "../assets/images/treks/dev-kamrunag/3.jpg";
import namasi1 from "../assets/images/treks/namasi-dhar-chamba/1.jpg";
import namasi2 from "../assets/images/treks/namasi-dhar-chamba/2.jpg";
import namasi3 from "../assets/images/treks/namasi-dhar-chamba/3.jpg";
import khajjiar1 from "../assets/images/treks/khajjiar/1.jpg";
import khajjiar2 from "../assets/images/treks/khajjiar/2.jpg";
import khajjiar3 from "../assets/images/treks/khajjiar/3.jpg";

export type TrekDifficulty = "Easy" | "Moderate" | "Difficult";

export interface TrekItineraryDay {
  day: number;
  title: string;
  detail: string;
}

export interface Trek {
  slug: string;
  name: string;
  region: string;
  duration: string;
  difficulty: TrekDifficulty;
  altitude: string;
  distance: string;
  price: number;
  rating: number;
  bestSeason: string;
  image: string;
  gallery: string[];
  tagline: string;
  description: string;
  highlights: string[];
  itinerary: TrekItineraryDay[];
}

export const treks: Trek[] = [
  {
    slug: "kareri-lake",
    name: "Kareri Lake",
    region: "Kangra",
    duration: "3 Days",
    difficulty: "Moderate",
    altitude: "2,930 m",
    distance: "13 km",
    price: 5999,
    rating: 4.7,
    bestSeason: "May – June, Sep – Oct",
    image: kareri1,
    gallery: [kareri1, kareri2, kareri3],
    tagline: "A glacial lake below the Dhauladhar",
    description:
      "Kareri Lake sits in a high bowl of granite and snow, fed by the Minkiani Pass glacier. The trail from Kareri village follows a river, then alpine meadows, before the lake appears like a mirror under the peaks.",
    highlights: [
      "High-altitude glacial lake camp",
      "River trail through Gaddi shepherd country",
      "Quiet alternative to crowded Triund",
      "Clear night skies over Dhauladhar",
    ],
    itinerary: [
      {
        day: 1,
        title: "Kareri village to riverside camp",
        detail:
          "Drive to Kareri. Trek along the stream through pine and oak to a riverside meadow camp.",
      },
      {
        day: 2,
        title: "Ascent to Kareri Lake",
        detail:
          "Climb into the alpine zone. Reach the lake by afternoon, explore the shoreline, overnight by the water.",
      },
      {
        day: 3,
        title: "Descend to village",
        detail:
          "Morning at the lake, then a full descent back to Kareri and drive to Dharamshala.",
      },
    ],
  },
  {
    slug: "triund",
    name: "Triund Trek",
    region: "Kangra",
    duration: "2 Days",
    difficulty: "Easy",
    altitude: "2,850 m",
    distance: "9 km",
    price: 3499,
    rating: 4.8,
    bestSeason: "March – June, Sep – Nov",
    image: triund1,
    gallery: [triund1, triund2, triund3],
    tagline: "Dhauladhar views above McLeod Ganj",
    description:
      "Triund is Himachal’s classic weekend trek — a forest trail from McLeod Ganj that opens onto a ridge facing the Dhauladhar wall. Perfect for first-time trekkers who still want a real mountain night under the stars.",
    highlights: [
      "Ridge camping with Dhauladhar sunrise",
      "Oak and rhododendron forest trail",
      "Short, well-marked approach from McLeod Ganj",
      "Optional snowline walk towards Laka Got",
    ],
    itinerary: [
      {
        day: 1,
        title: "McLeod Ganj to Triund",
        detail:
          "Start from Gallu Devi or Dharamkot. Climb steadily through forest to the Triund ridge. Sunset over Kangra valley, night at camp.",
      },
      {
        day: 2,
        title: "Sunrise and descent",
        detail:
          "Catch first light on the snow peaks, breakfast on the ridge, then descend to McLeod Ganj by afternoon.",
      },
    ],
  },
  {
    slug: "kheerganga",
    name: "Kheerganga Trek",
    region: "Kullu",
    duration: "2 Days",
    difficulty: "Easy",
    altitude: "2,960 m",
    distance: "12 km",
    price: 3999,
    rating: 4.5,
    bestSeason: "April – June, Sep – Nov",
    image: kheerganga1,
    gallery: [kheerganga1, kheerganga2, kheerganga3],
    tagline: "Hot springs at the head of Parvati Valley",
    description:
      "Kheerganga follows the Parvati river from Barshaini through pine forest and waterfalls to a natural hot-spring meadow. It is social, scenic, and one of the most loved short treks in Himachal.",
    highlights: [
      "Natural hot spring soak at camp",
      "Parvati Valley forest trail",
      "Waterfalls near Rudra-Nag",
      "Great first Himalayan overnight",
    ],
    itinerary: [
      {
        day: 1,
        title: "Barshaini to Kheerganga",
        detail:
          "Trek past Rudra-Nag waterfall to the meadow. Evening in the hot spring under the stars.",
      },
      {
        day: 2,
        title: "Descend to Barshaini",
        detail:
          "Leisurely breakfast, descend the same trail, and drive back toward Kasol or Bhuntar.",
      },
    ],
  },
  {
    slug: "prashar-lake",
    name: "Prashar Lake",
    region: "Mandi",
    duration: "2 Days",
    difficulty: "Easy",
    altitude: "2,730 m",
    distance: "8 km",
    price: 4499,
    rating: 4.6,
    bestSeason: "March – June, Sep – Nov",
    image: prashar1,
    gallery: [prashar1, prashar2, prashar3],
    tagline: "Pagoda temple beside a floating-island lake",
    description:
      "Prashar Lake is an easy Mandi trek to a circular lake with a floating island and a three-storey pagoda temple. Ridges look out to Hanuman Tibba and the Dhauladhar — ideal for families and first camps.",
    highlights: [
      "Unique floating island lake",
      "Historic wooden pagoda temple",
      "Gentle trail, big views",
      "Camping on the ridge meadows",
    ],
    itinerary: [
      {
        day: 1,
        title: "Baggi to Prashar Lake",
        detail:
          "Drive from Mandi towards Baggi. Short trek to the lake, temple visit, overnight camp.",
      },
      {
        day: 2,
        title: "Sunrise and return",
        detail: "Sunrise over the Dhauladhar, breakfast, descend and drive to Mandi.",
      },
    ],
  },
  {
    slug: "yulla-kanda",
    name: "Yulla Kanda",
    region: "Kinnaur",
    duration: "3 Days",
    difficulty: "Moderate",
    altitude: "3,050 m",
    distance: "12 km",
    price: 7499,
    rating: 4.6,
    bestSeason: "May – June, Sep – Oct",
    image: yulla1,
    gallery: [yulla1, yulla2, yulla3],
    tagline: "A sacred high meadow in Kinnaur",
    description:
      "Yulla Kanda is a quieter Kinnaur trail to an alpine lake and temple meadow. The walk mixes orchards, deodar forest, and open ridgelines with views across the Sutlej gorge — spiritual, scenic, and still under the radar.",
    highlights: [
      "Alpine lake and meadow temple",
      "Kinnaur orchard villages",
      "Far fewer crowds than Kullu treks",
      "Sutlej valley panoramas",
    ],
    itinerary: [
      {
        day: 1,
        title: "Reach Yulla village",
        detail:
          "Drive into Kinnaur. Settle in the village, short acclimatisation walk, local dinner.",
      },
      {
        day: 2,
        title: "Trek to Yulla Kanda",
        detail:
          "Forest and ridge trail to the high meadow and lake. Camp beside the shrine.",
      },
      {
        day: 3,
        title: "Descend and drive out",
        detail:
          "Morning puja / lake walk, descend to the roadhead, drive toward Reckong Peo or Shimla.",
      },
    ],
  },
  {
    slug: "kala-top-dalhousie",
    name: "Kala Top, Dalhousie",
    region: "Chamba",
    duration: "2 Days",
    difficulty: "Easy",
    altitude: "2,400 m",
    distance: "10 km",
    price: 3999,
    rating: 4.5,
    bestSeason: "March – June, Sep – Nov",
    image: kalaTop1,
    gallery: [kalaTop1, kalaTop2, kalaTop3],
    tagline: "Deodar forest walks above Dalhousie",
    description:
      "Kala Top is a gentle forest trek near Dalhousie through dense deodar and pine. Soft trails, picnic clearings, and quiet ridge views make it ideal for families and first-timers who want Himachal woods without a hard climb.",
    highlights: [
      "Thick deodar canopy trails",
      "Easy grades near Dalhousie",
      "Birdsong and picnic meadows",
      "Great winter snow walk option",
    ],
    itinerary: [
      {
        day: 1,
        title: "Dalhousie to Kala Top",
        detail:
          "Drive or start on foot from Dalhousie into the reserved forest. Walk to Kala Top meadows, camp or stay nearby.",
      },
      {
        day: 2,
        title: "Forest loop and return",
        detail:
          "Morning forest loop, tea stop, then return to Dalhousie by afternoon.",
      },
    ],
  },
  {
    slug: "krol-tibba",
    name: "Krol Tibba",
    region: "Solan",
    duration: "2 Days",
    difficulty: "Moderate",
    altitude: "2,200 m",
    distance: "14 km",
    price: 4499,
    rating: 4.4,
    bestSeason: "March – June, Sep – Nov",
    image: krol1,
    gallery: [krol1, krol2, krol3],
    tagline: "Ridge trek above Solan with Shivalik views",
    description:
      "Krol Tibba rises above Solan on a long forested ridge. The trail mixes pine shade, open grassland, and a summit temple — a solid weekend trek with wide Shivalik and valley views.",
    highlights: [
      "Ridge walking with big horizons",
      "Summit shrine at Krol Tibba",
      "Pine and oak forest cover",
      "Close to Chandigarh for weekend groups",
    ],
    itinerary: [
      {
        day: 1,
        title: "Base to ridge camp",
        detail:
          "Drive toward Solan / Chail side roadhead. Trek onto the ridge and camp under the pines.",
      },
      {
        day: 2,
        title: "Summit and descend",
        detail:
          "Push to Krol Tibba summit for sunrise views, then descend to the roadhead.",
      },
    ],
  },
  {
    slug: "churdhar",
    name: "Churdhar",
    region: "Sirmaur",
    duration: "3 Days",
    difficulty: "Moderate",
    altitude: "3,647 m",
    distance: "18 km",
    price: 6999,
    rating: 4.7,
    bestSeason: "April – June, Sep – Nov",
    image: churdhar1,
    gallery: [churdhar1, churdhar2, churdhar3],
    tagline: "Highest peak in the Sirmaur Shivaliks",
    description:
      "Churdhar is the roof of the Sirmaur hills — a long climb through deodar forest to a sacred summit shrine with 360° views. Snow lingers into spring; monsoon greens and autumn clarity both shine here.",
    highlights: [
      "3,647 m Shivalik high point",
      "Sacred Chureshwar Mahadev shrine",
      "Dense deodar approach forest",
      "Sunrise panorama across Himachal ranges",
    ],
    itinerary: [
      {
        day: 1,
        title: "Nohradhar to forest camp",
        detail:
          "Drive to Nohradhar. Trek into the deodar zone and camp at a meadow clearing.",
      },
      {
        day: 2,
        title: "Summit Churdhar",
        detail:
          "Early start to the peak and temple. Time on top, then return to camp or midway hut.",
      },
      {
        day: 3,
        title: "Descend to roadhead",
        detail: "Full descent to Nohradhar and drive out toward Solan / Chandigarh.",
      },
    ],
  },
  {
    slug: "bir-billing",
    name: "Bir Billing",
    region: "Kangra",
    duration: "2 Days",
    difficulty: "Easy",
    altitude: "2,400 m",
    distance: "8 km",
    price: 4999,
    rating: 4.6,
    bestSeason: "March – June, Sep – Nov",
    image: bir1,
    gallery: [bir1, bir2, bir3],
    tagline: "Meadow ridges above India’s paragliding capital",
    description:
      "Bir Billing pairs gentle ridge walks with the famous take-off meadow above Bir. Expect monastery town evenings, open grass trails, and optional tandem paragliding — soft adventure with big sky.",
    highlights: [
      "Billing take-off meadow views",
      "Easy ridge and forest walks",
      "Bir Tibetan colony cafés",
      "Optional paragliding add-on",
    ],
    itinerary: [
      {
        day: 1,
        title: "Bir to Billing meadow",
        detail:
          "Arrive Bir, short trek or drive-assist to Billing. Sunset on the take-off ridge, overnight nearby.",
      },
      {
        day: 2,
        title: "Ridge walk and return",
        detail:
          "Morning ridge loop, optional paragliding slot, descend to Bir for lunch and departure.",
      },
    ],
  },
  {
    slug: "bijli-mahadev",
    name: "Bijli Mahadev",
    region: "Kullu",
    duration: "2 Days",
    difficulty: "Moderate",
    altitude: "2,460 m",
    distance: "12 km",
    price: 4499,
    rating: 4.5,
    bestSeason: "March – June, Sep – Nov",
    image: bijli1,
    gallery: [bijli1, bijli2, bijli3],
    tagline: "Lightning temple above the Kullu valley",
    description:
      "Bijli Mahadev is a steep forest climb from Kullu to a hilltop Shiva temple famous for its tall staff and valley panorama. A short, punchy trek with a strong spiritual finish.",
    highlights: [
      "Hilltop Mahadev temple",
      "Panorama of Kullu valley",
      "Steep but short forest ascent",
      "Sunrise / sunset ridge light",
    ],
    itinerary: [
      {
        day: 1,
        title: "Kullu to Bijli Mahadev",
        detail:
          "Drive to the trailhead near Kullu. Climb through cedar forest to the temple ridge. Overnight nearby or camp.",
      },
      {
        day: 2,
        title: "Temple morning and descend",
        detail:
          "Quiet morning at the shrine, photos of the valley, then descend and drive out.",
      },
    ],
  },
  {
    slug: "peej-kullu",
    name: "Peej, Kullu",
    region: "Kullu",
    duration: "2 Days",
    difficulty: "Easy",
    altitude: "2,100 m",
    distance: "9 km",
    price: 3999,
    rating: 4.4,
    bestSeason: "March – June, Sep – Nov",
    image: peej1,
    gallery: [peej1, peej2, peej3],
    tagline: "Quiet orchard trails above Kullu town",
    description:
      "Peej is a softer Kullu-side walk through orchards, village paths, and open hill meadows. Less crowded than the classic Parvati routes — ideal for a relaxed overnight close to town.",
    highlights: [
      "Orchard and village trail mix",
      "Quiet alternative near Kullu",
      "Easy overnight for beginners",
      "Valley lights after dark",
    ],
    itinerary: [
      {
        day: 1,
        title: "Kullu to Peej meadows",
        detail:
          "Short drive and trek through orchards to Peej meadows. Camp or homestay, evening valley views.",
      },
      {
        day: 2,
        title: "Morning loop and return",
        detail:
          "Sunrise walk, breakfast, descend to the road and return to Kullu / Bhuntar.",
      },
    ],
  },
  {
    slug: "dev-kamrunag",
    name: "Dev Kamrunag",
    region: "Mandi",
    duration: "2 Days",
    difficulty: "Moderate",
    altitude: "3,200 m",
    distance: "11 km",
    price: 5499,
    rating: 4.7,
    bestSeason: "May – June, Sep – Oct",
    image: kamrunag1,
    gallery: [kamrunag1, kamrunag2, kamrunag3],
    tagline: "Sacred lake of the rain god above Mandi",
    description:
      "Dev Kamrunag is a revered Mandi pilgrimage trek to a high forest lake and temple dedicated to the rain deity. Dense deodar, prayer flags, and a quiet alpine shore — spiritual and scenic in equal measure.",
    highlights: [
      "Sacred Kamrunag lake & temple",
      "Dense Mandi deodar forest",
      "Pilgrim trail atmosphere",
      "Clear lake reflections on calm days",
    ],
    itinerary: [
      {
        day: 1,
        title: "Roadhead to Kamrunag",
        detail:
          "Drive from Mandi toward the trailhead. Trek through deodar to the lake and temple. Overnight nearby.",
      },
      {
        day: 2,
        title: "Lake morning and descend",
        detail:
          "Morning darshan and lake walk, then descend and drive back to Mandi.",
      },
    ],
  },
  {
    slug: "namasi-dhar-chamba",
    name: "Namasi Dhar, Chamba",
    region: "Chamba",
    duration: "3 Days",
    difficulty: "Moderate",
    altitude: "3,100 m",
    distance: "16 km",
    price: 6999,
    rating: 4.5,
    bestSeason: "May – June, Sep – Oct",
    image: namasi1,
    gallery: [namasi1, namasi2, namasi3],
    tagline: "High meadow day in the Chamba hills",
    description:
      "Namasi Dhar is a quieter Chamba ridge-and-meadow trek — shepherd country, open grass, and long views across the Ravi catchment. Built for groups who want space away from the busier Kangra trails.",
    highlights: [
      "Open Chamba meadow camps",
      "Shepherd trails and quiet ridges",
      "Fewer crowds than Kangra classics",
      "Wide Ravi valley horizons",
    ],
    itinerary: [
      {
        day: 1,
        title: "Chamba side roadhead to camp",
        detail:
          "Drive into the Chamba hills. Trek to the first meadow camp and settle in.",
      },
      {
        day: 2,
        title: "Namasi Dhar explore day",
        detail:
          "Full day on the dhar — ridge walks, picnic lunch, sunset back at camp.",
      },
      {
        day: 3,
        title: "Descend and drive out",
        detail: "Descend to the roadhead and return toward Chamba / Pathankot.",
      },
    ],
  },
  {
    slug: "khajjiar",
    name: "Khajjiar",
    region: "Chamba",
    duration: "2 Days",
    difficulty: "Easy",
    altitude: "1,980 m",
    distance: "6 km",
    price: 3499,
    rating: 4.6,
    bestSeason: "March – June, Sep – Nov",
    image: khajjiar1,
    gallery: [khajjiar1, khajjiar2, khajjiar3],
    tagline: "Mini Switzerland meadow below Dalhousie",
    description:
      "Khajjiar is Himachal’s famous saucer meadow — a green bowl with a small lake, cedar fringe, and easy walking loops. Soft adventure near Dalhousie for families, couples, and anyone who wants scenery without a steep climb.",
    highlights: [
      "Iconic Khajjiar meadow & lake",
      "Cedar forest fringe walks",
      "Easy grades for all ages",
      "Close to Dalhousie stay options",
    ],
    itinerary: [
      {
        day: 1,
        title: "Dalhousie to Khajjiar",
        detail:
          "Drive to Khajjiar. Meadow walks, lake side time, optional forest loop. Overnight in Khajjiar or Dalhousie.",
      },
      {
        day: 2,
        title: "Morning meadow and return",
        detail:
          "Sunrise on the green, leisurely breakfast, then return toward Dalhousie / Pathankot.",
      },
    ],
  },
];

export const trekRegions = [
  "All",
  ...Array.from(new Set(treks.map((trek) => trek.region))),
];

export const trekDifficulties: Array<"All" | TrekDifficulty> = [
  "All",
  "Easy",
  "Moderate",
  "Difficult",
];

export function getTrekBySlug(slug: string): Trek | undefined {
  return treks.find((trek) => trek.slug === slug);
}

export function getRelatedTreks(slug: string, limit = 3): Trek[] {
  const current = getTrekBySlug(slug);
  if (!current) return treks.slice(0, limit);
  return treks
    .filter((trek) => trek.slug !== slug)
    .sort((a, b) => {
      const aSame = a.region === current.region ? 0 : 1;
      const bSame = b.region === current.region ? 0 : 1;
      return aSame - bSame;
    })
    .slice(0, limit);
}
