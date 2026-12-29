/**
 * Awards, certifications and team alumni, with logos taken from the
 * founders' own school brochure ("ASHAER Science Boxes by Robokalam", page 2).
 * They render only while the matching claims are approved in the Claims
 * Register: company.recognition and company.alumni-global.
 */
export type Mark = { id: string; name: string; caption: string; logos: { src: string; width: number; height: number }[] };

const L = (file: string, width: number, height: number) => ({ src: `/images/recognition/${file}.webp`, width, height });

export const awards: Mark[] = [
  { id: "dpiit", name: "DPIIT #startupindia", caption: "DPIIT-recognised startup", logos: [L("dpiit-startup-india", 261, 99)] },
  { id: "f6s", name: "F6S", caption: "Ranked Top 27 AI Companies", logos: [L("f6s", 267, 137)] },
  { id: "tita", name: "TITA", caption: "Tech for Good · TITA Global Excellence Award", logos: [L("tita", 131, 125)] },
  { id: "godaddy", name: "GoDaddy Academy", caption: "GoDaddy Academy certified", logos: [L("godaddy-academy", 210, 182)] },
  { id: "iso", name: "ISO 9001 and IAF", caption: "ISO 9001:2015 certified", logos: [L("iso-9001", 103, 103), L("iaf", 194, 124)] },
];

export const alumniUniversities: Mark[] = [
  { id: "utd", name: "The University of Texas at Dallas", caption: "The University of Texas at Dallas, USA", logos: [L("ut-dallas", 295, 295)] },
  { id: "liverpool", name: "University of Liverpool", caption: "University of Liverpool, UK", logos: [L("university-of-liverpool", 210, 132)] },
  { id: "fom", name: "FOM University of Applied Sciences", caption: "FOM University of Applied Sciences, Germany", logos: [L("fom", 332, 108)] },
];

export const alumniCompanies: Mark[] = [
  { id: "techm", name: "Tech Mahindra", caption: "Tech Mahindra", logos: [L("tech-mahindra", 571, 169)] },
  { id: "capgemini", name: "Capgemini", caption: "Capgemini", logos: [L("capgemini", 666, 167)] },
];
