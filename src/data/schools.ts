// School data for this website (source: HM contact list).
import type { School, SchoolBase, SchoolExtra } from "../types/school";

// The school this website belongs to; SITE_ID is also its GitHub repo and domain name.
export const SITE_ID = "cmsoefuljhinjhri";
export const SITE_UDISE = "20100805001";

export const SCHOOL_LIST: SchoolBase[] = [
  { slNo: 60, udise: "20100805001", district: "Pakur", block: "Pakuria", name: "CM SoE HS FULJHINJHRI", classFrom: 1, classTo: 12, hmName: "Md. Sarif Ansari (HM In-charge)", hmPhone: "9162969295" },
];

const EXTRAS: Record<string, SchoolExtra> = {
  "20100805001": {
    village: "Fuljhinjhri",
    villageHi: "फुलझिंझरी",
    pinCode: "816117",
    established: 1950,
    upgraded: 2010,
    totalTeachers: 20,
    email: "upghsphuljhinjri@gmail.com",
    timings: ["April to July: 7 AM to 1 PM", "August to March: 9 AM to 3 PM"],
    enrolment: [
      { cls: 1, boys: 14, girls: 18 },
      { cls: 2, boys: 15, girls: 17 },
      { cls: 3, boys: 25, girls: 13 },
      { cls: 4, boys: 26, girls: 18 },
      { cls: 5, boys: 23, girls: 23 },
      { cls: 6, boys: 58, girls: 69 },
      { cls: 7, boys: 44, girls: 54 },
      { cls: 8, boys: 56, girls: 59 },
      { cls: 9, boys: 51, girls: 65 },
      { cls: 10, boys: 38, girls: 42 },
      { cls: 11, boys: 23, girls: 34 },
      { cls: 12, boys: 20, girls: 35 },
    ],
    boardResults: [
      { cls: "10", year: "2024", registered: 53, passed: 48 },
      { cls: "10", year: "2025", registered: 82, passed: 79 },
      { cls: "10", year: "2026", registered: 67, passed: 67 },
      { cls: "12", year: "2024", registered: 18, passed: 13 },
      { cls: "12", year: "2025", registered: 39, passed: 35 },
      { cls: "12", year: "2026", registered: 40, passed: 37 },
    ],
    committee: [
      { name: "Jarmen Murmu", designation: "Chairman", category: "Farmer" },
      { name: "Rajamun Bibi", designation: "Vice-Chairman", category: "Housewife" },
      { name: "Sunita Devi", designation: "Member", category: "Housewife" },
      { name: "Hemlina Tudu", designation: "Member", category: "Housewife" },
      { name: "Baha Tudu", designation: "Member", category: "Housewife" },
      { name: "Samima Khatun", designation: "Member", category: "Housewife" },
      { name: "Sumitra Murmu", designation: "Member", category: "Housewife" },
      { name: "Momita Maharani", designation: "Member", category: "Housewife" },
      { name: "Md. Matin Ansari", designation: "Member", category: "Farmer" },
      { name: "Arsalam Miyan", designation: "Member", category: "Labour" },
      { name: "Jamedar Miya", designation: "Member", category: "Farmer" },
      { name: "Pramanand Bhagat", designation: "Member", category: "Farmer" },
      { name: "Baneshwar Soren", designation: "Member", category: "Farmer" },
      { name: "Manower Sultan", designation: "Member", category: "Labour" },
      { name: "Rajendra Prasad Bhagat", designation: "Member", category: "Business" },
      { name: "Bister Marandi", designation: "Member", category: "Farmer" },
      { name: "Srimati Marandi", designation: "Member", category: "Housewife" },
      { name: "Taslima Bibi", designation: "Member", category: "Housewife" },
      { name: "Anjana Das", designation: "Member", category: "Housewife" },
      { name: "Rajun Bibi", designation: "Member", category: "Housewife" },
      { name: "Tamanna Bibi", designation: "Member", category: "Housewife" },
    ],
    achievements: [
      { year: "2026", title: "100% result in the Class 10 board exam", detail: "All 67 registered students passed." },
      { year: "2026", title: "92.5% result in the Class 12 board exam", detail: "37 of 40 registered students passed." },
      { year: "2025", title: "96.34% result in the Class 10 board exam", detail: "79 of 82 registered students passed." },
    ],
    disclosure: {
      affiliationNo: "Not available",
      schoolCode: "Not available",
      qualification: "MA, B.Ed (HM In-charge since 22/01/2019)",
      affiliationLetter: "Not available",
      noc: "Available",
      rte: "Not available",
      building: "Available",
      fire: "Available",
      deo: "Not available",
      water: "Available",
      smc: "See Management Committee page",
      results: "Class 10: 90.56% (2024), 96.34% (2025), 100% (2026). Class 12: 72.22% (2024), 89.77% (2025), 92.5% (2026).",
      teachers: "20",
      pgt: "8",
      tgt: "4, and 1 TGT for Classes 6 to 8",
      prt: "3",
      classrooms: "13 classrooms",
      labs: "Physics, Chemistry and Biology lab: 1. ICT labs: 2 (21 computers). IT-ITES lab: 1. Electronics and Hardware lab: 1.",
      internet: "Yes",
      girlsToilets: "4",
      boysToilets: "4",
      video: "Not available",
    },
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
      building: { photo: "ful-school-building.jpg", text: "The school has a single-storey building with 10 rooms and a double-storey building with 21 rooms. There are 13 classrooms." },
      playground: { photo: "ful-football-team.jpg" },
      library: { text: "The school has 1 library with 150 books. It seats 40 students." },
      laboratory: { text: "Physics, Chemistry and Biology lab: 1. ICT labs: 2, with 21 computers. IT-ITES lab: 1. Electronics and Hardware lab: 1." },
      "hand-washing": { text: "The school has 2 hand washing units." },
      toilets: { text: "The school has 8 toilets: 4 for girls and 4 for boys." },
      "hm-room": { text: "The school does not have a separate headmaster room at present." },
      "other-rooms": { photo: "ful-smart-class.jpg", text: "Staff room: 1. Smart classes: 7. Kitchen: 1." },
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
