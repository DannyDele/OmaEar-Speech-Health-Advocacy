import type { HeroSlide } from "./home.types";

import stock1 from "@/assets/heroes/stock_1.jpeg";
import stock2 from "@/assets/heroes/stock_2.jpeg";
import stock3 from "@/assets/heroes/stock_3.jpeg";
import stock4 from "@/assets/heroes/stock_4.jpeg";
import stock5 from "@/assets/heroes/stock_5.jpeg";

const HERO_TAGLINES = [
  "Specialist ear, speech, and hearing care in one place.",
  "Clinical services, hearing aid sales, and speech support under one roof.",
  "From assessment to fitting, care that patients and families can trust.",
  "A consultancy in Lokoja serving patients, schools, and community partners.",
  "Dedicated care for hearing, speech, and community health.",
] as const;

/** Loaded on the server in `home.tsx` and passed into client `Hero` as props. */
export const HERO_SLIDES: HeroSlide[] = [
  { id: 1, src: stock1.src, alt: "Stock 1", tagline: HERO_TAGLINES[0] },
  { id: 2, src: stock2.src, alt: "Stock 2", tagline: HERO_TAGLINES[1] },
  { id: 3, src: stock3.src, alt: "Stock 3", tagline: HERO_TAGLINES[2] },
  { id: 4, src: stock4.src, alt: "Stock 4", tagline: HERO_TAGLINES[3] },
  { id: 5, src: stock5.src, alt: "Stock 5", tagline: HERO_TAGLINES[4] },
];