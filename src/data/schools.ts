// School data for this website (source: HM contact list).
import type { School, SchoolBase, SchoolExtra } from "../types/school";

// The school this website belongs to; SITE_ID is also its GitHub repo and domain name.
export const SITE_ID = "cmsoefuljhinjhri";
export const SITE_UDISE = "20100805001";

export const SCHOOL_LIST: SchoolBase[] = [
  { slNo: 60, udise: "20100805001", district: "Pakur", block: "Pakuria", name: "CM SoE UPG HIGH SCHOOL FULJHINJHARI", classFrom: 1, classTo: 12, hmName: "Md Sarif Ansari", hmPhone: "6202788834" },
];

const EXTRAS: Record<string, SchoolExtra> = {
  "20100805001": {
    village: "Fuljhinjhari",
    bannerPhoto: "ful-school-building.jpg",
    photos: [
      { src: "ful-school-building.jpg", caption: "Our school building" },
      { src: "ful-staff-and-students.jpg", caption: "Teachers and students in front of the school" },
      { src: "ful-independence-day-assembly.jpg", caption: "Independence Day assembly", activity: true },
      { src: "ful-tithi-bhojan.jpg", caption: "Tithi Bhojan celebration", activity: true },
      { src: "ful-teachers-day.jpg", caption: "Students honour their teacher on Teachers' Day", activity: true },
      { src: "ful-smart-class.jpg", caption: "Learning in the smart class" },
      { src: "ful-football-team.jpg", caption: "Our school football team", activity: true },
      { src: "ful-cycle-rally.jpg", caption: "Students on the cycle rally", activity: true },
      { src: "ful-yoga.jpg", caption: "Yoga session in the school ground", activity: true },
      { src: "ful-mid-day-meal.jpg", caption: "Mid-day meal (PM POSHAN) for students" },
      { src: "ful-essay-competition.jpg", caption: "Essay competition against child marriage, 28 Nov 2026", activity: true },
      { src: "ful-plantation.jpg", caption: "Students plant trees on the campus", activity: true },
      { src: "ful-flag-march.jpg", caption: "Students with flags at the national festival", activity: true },
      { src: "ful-smc-meeting.jpg", caption: "School Management Committee meeting with parents" },
      { src: "ful-b-block.jpg", caption: "Students and teachers at the B-Block" },
    ],
    pagePhotos: {
      principal: "ful-staff-and-students.jpg",
      about: "ful-school-building.jpg",
      "vision-mission": "ful-b-block.jpg",
      teachers: "ful-teachers-day.jpg",
      "management-committee": "ful-smc-meeting.jpg",
      "mandatory-disclosure": "ful-school-building.jpg",
      "school-information": "ful-staff-and-students.jpg",
      academics: "ful-smart-class.jpg",
      houses: "ful-independence-day-assembly.jpg",
      activities: "ful-yoga.jpg",
      holidays: "ful-flag-march.jpg",
      fees: "ful-mid-day-meal.jpg",
      results: "ful-essay-competition.jpg",
      admissions: "ful-flag-march.jpg",
      infrastructure: "ful-b-block.jpg",
      achievements: "ful-football-team.jpg",
      notices: "ful-independence-day-assembly.jpg",
      gallery: "ful-tithi-bhojan.jpg",
      contact: "ful-school-building.jpg",
      alumni: "ful-staff-and-students.jpg",
      downloads: "ful-smart-class.jpg",
      schemes: "ful-cycle-rally.jpg",
    },
    infrastructure: {
      building: { photo: "ful-school-building.jpg" },
      playground: { photo: "ful-football-team.jpg" },
      "other-rooms": { photo: "ful-smart-class.jpg" },
    },
  },
};

export const SCHOOLS: School[] = SCHOOL_LIST.map((s) => ({ ...s, ...EXTRAS[s.udise] }));

const BY_UDISE = new Map(SCHOOLS.map((s) => [s.udise, s]));

export function getSchool(udise: string | undefined): School | undefined {
  return udise ? BY_UDISE.get(udise) : undefined;
}

// Class 0 is Balvatika (pre-primary).
export function classNameEn(n: number): string {
  return n === 0 ? "Balvatika" : `${n}`;
}

export function classNameHi(n: number): string {
  return n === 0 ? "बालवाटिका" : `${n}`;
}

export function classesLabel(s: School): string {
  return `${s.classFrom === 0 ? "Balvatika" : `Class ${s.classFrom}`} to Class ${s.classTo}`;
}

export function classesLabelHi(s: School): string {
  return `${s.classFrom === 0 ? "बालवाटिका" : `कक्षा ${s.classFrom}`} से कक्षा ${s.classTo}`;
}

export function schoolLevel(s: School): string {
  return s.classTo >= 12 ? "Senior Secondary (up to Class 12)" : "Secondary (up to Class 10)";
}

export function schoolAddress(s: School): string {
  const parts = [s.village, `Block ${s.block}`, `District ${s.district}`, "Jharkhand"].filter(Boolean);
  return parts.join(", ") + (s.pinCode ? ` – ${s.pinCode}` : "");
}

export function schoolAddressHi(s: School): string {
  const parts = [s.village, `प्रखंड ${s.block}`, `ज़िला ${s.district}`, "झारखंड"].filter(Boolean);
  return parts.join(", ") + (s.pinCode ? ` – ${s.pinCode}` : "");
}

export function principalLabel(s: School): string {
  return s.hmName ?? "Headmaster";
}

export function displayPhone(phone: string): string {
  return `${phone.slice(0, 5)} ${phone.slice(5)}`;
}

export function mapQuery(s: School): string {
  return s.coords ? `${s.coords.lat},${s.coords.lng}` : `${s.name}, ${s.block}, ${s.district}, Jharkhand`;
}

export function mapEmbedUrl(s: School): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(mapQuery(s))}&z=${s.coords ? 15 : 13}&output=embed`;
}

export function mapLink(s: School): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery(s))}`;
}

export function imageUrl(file: string): string {
  return `${import.meta.env.BASE_URL}images/${file}`;
}
