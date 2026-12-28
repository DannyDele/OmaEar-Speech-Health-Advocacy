import type { SlideshowSlide } from "@/components/shared/HeroSlideshowBackground";

import foundation1 from "@/assets/images/foundation_1.jpeg";
import foundation2 from "@/assets/images/foundation_2.jpeg";

/** Server-loaded slides passed into the foundation hero client background. */
export const FOUNDATION_HERO_SLIDES: SlideshowSlide[] = [
  {
    id: 1,
    src: foundation1.src,
    alt: "OmaEar Care & Speech Health Advocacy community outreach",
  },
  {
    id: 2,
    src: foundation2.src,
    alt: "Foundation hearing and speech health advocacy",
  },
];