/** Central image manifest — swap file paths here to update any image site-wide. */

import profileImage from "@/assets/images/profile_image.jpeg";

export const IMAGES = {
  /* Hero */
  heroDoctorPortrait: "/images/hero-doctor.png",

  /* About — founder / consultancy portrait */
  aboutDoctor: profileImage.src,

  /* Gallery photos live in `src/features/gallery/gallery.constants.ts`
     and are loaded from `src/assets/clinic`, `care`, and `programme`. */

  /* Logos / brand */
  logo: "/brand/logo.svg",
  /** Tab icon only — original red/purple gradient so it stays visible at 16px. */
  favicon: "/brand/favicon.png",
} as const;
