import type { StaticImageData } from "next/image";

import clinic1 from "@/assets/clinic/clinic_1.jpeg";
import clinic2 from "@/assets/clinic/clinic_2.jpeg";
import clinic3 from "@/assets/clinic/clinic_3.jpeg";
import clinic4 from "@/assets/clinic/clinic_4.jpeg";
import clinic5 from "@/assets/clinic/clinic_5.jpeg";

import care1 from "@/assets/care/care_1.jpeg";
import care2 from "@/assets/care/care_2.jpeg";
import care3 from "@/assets/care/care_3.jpeg";
import care4 from "@/assets/care/care_4.jpeg";
import care5 from "@/assets/care/care_5.jpeg";
import care6 from "@/assets/care/care_6.jpeg";
import care7 from "@/assets/care/care_7.jpeg";
import care8 from "@/assets/care/care_8.jpeg";
import care9 from "@/assets/care/care_9.jpeg";
import care10 from "@/assets/care/care_10.jpeg";
import care11 from "@/assets/care/care_11.jpeg";
import care12 from "@/assets/care/care_12.jpeg";

import programme1 from "@/assets/programme/programme_1.jpeg";
import programme2 from "@/assets/programme/programme_2.jpeg";
import programme3 from "@/assets/programme/programme_3.jpeg";
import programme4 from "@/assets/programme/programme_4.jpeg";
import programme5 from "@/assets/programme/programme_5.jpeg";
import programme6 from "@/assets/programme/programme_6.jpeg";

import type { GalleryCategory, GalleryItem } from "./gallery.types";

type GalleryPhotoSource = {
  id: string;
  image: StaticImageData;
  alt: string;
  category: GalleryCategory;
};

/** Map a static import onto the gallery item shape used by both gallery UIs. */
function toGalleryItem(photo: GalleryPhotoSource): GalleryItem {
  return {
    id: photo.id,
    src: photo.image.src,
    alt: photo.alt,
    category: photo.category,
  };
}

/**
 * Full gallery archive, grouped by folder:
 * `src/assets/clinic`, `src/assets/care`, and `src/assets/programme`.
 */
const GALLERY_PHOTO_SOURCES: GalleryPhotoSource[] = [
  {
    id: "clinic-1",
    image: clinic1,
    alt: "Audiologist checking a patient with diagnostic equipment in the clinic",
    category: "clinic",
  },
  {
    id: "clinic-2",
    image: clinic2,
    alt: "Clinic consultation with a patient in an orange traditional outfit",
    category: "clinic",
  },
  {
    id: "clinic-3",
    image: clinic3,
    alt: "Hearing assessment with a patient during a clinic visit",
    category: "clinic",
  },
  {
    id: "clinic-4",
    image: clinic4,
    alt: "Clinician completing patient records during a screening day",
    category: "clinic",
  },
  {
    id: "clinic-5",
    image: clinic5,
    alt: "Audiologist completing documentation after a hearing check",
    category: "clinic",
  },
  {
    id: "care-1",
    image: care1,
    alt: "Blood pressure check during a community care session",
    category: "care",
  },
  {
    id: "care-2",
    image: care2,
    alt: "Patient consultation in a clinic treatment room",
    category: "care",
  },
  {
    id: "care-3",
    image: care3,
    alt: "Hearing test with a patient using a handheld audiometer",
    category: "care",
  },
  {
    id: "care-4",
    image: care4,
    alt: "Patient wearing headphones during a hearing assessment",
    category: "care",
  },
  {
    id: "care-5",
    image: care5,
    alt: "Ear examination for a patient during World Hearing Day care",
    category: "care",
  },
  {
    id: "care-6",
    image: care6,
    alt: "Otoscope examination during a hearing care visit",
    category: "care",
  },
  {
    id: "care-7",
    image: care7,
    alt: "Follow-up hearing check with a seated patient",
    category: "care",
  },
  {
    id: "care-8",
    image: care8,
    alt: "Ear examination at the World Hearing Day clinic session",
    category: "care",
  },
  {
    id: "care-9",
    image: care9,
    alt: "Clinician examining a patient’s ear during outreach care",
    category: "care",
  },
  {
    id: "care-10",
    image: care10,
    alt: "Community health check with blood pressure monitoring",
    category: "care",
  },
  {
    id: "care-11",
    image: care11,
    alt: "Ear syringing procedure during a care session",
    category: "care",
  },
  {
    id: "care-12",
    image: care12,
    alt: "Ear wax removal with a syringe during treatment",
    category: "care",
  },
  {
    id: "programme-1",
    image: programme1,
    alt: "Nigerian Army personnel attending an NGO programme briefing",
    category: "programmes",
  },
  {
    id: "programme-2",
    image: programme2,
    alt: "Blood pressure screening during an NGO outreach programme",
    category: "programmes",
  },
  {
    id: "programme-3",
    image: programme3,
    alt: "Community education talk at an outdoor NGO programme",
    category: "programmes",
  },
  {
    id: "programme-4",
    image: programme4,
    alt: "Audiologist speaking at a community NGO programme",
    category: "programmes",
  },
  {
    id: "programme-5",
    image: programme5,
    alt: "Families gathered for a community NGO health programme",
    category: "programmes",
  },
  {
    id: "programme-6",
    image: programme6,
    alt: "Health screening of a community member during an NGO programme",
    category: "programmes",
  },
];

export const GALLERY_PHOTOS: GalleryItem[] = GALLERY_PHOTO_SOURCES.map(toGalleryItem);

/** Homepage preview: two photos from each gallery folder. */
export const GALLERY_PREVIEW: GalleryItem[] = [
  ...GALLERY_PHOTOS.filter((item) => item.category === "clinic").slice(0, 2),
  ...GALLERY_PHOTOS.filter((item) => item.category === "care").slice(0, 2),
  ...GALLERY_PHOTOS.filter((item) => item.category === "programmes").slice(0, 2),
];

export const GALLERY_FILTERS: { id: "all" | GalleryCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "clinic", label: "Clinic" },
  { id: "care", label: "Care" },
  { id: "programmes", label: "NGO Programmes" },
];

/** How many thumbnails to render before “Show more”. */
export const GALLERY_PAGE_SIZE = 12;
