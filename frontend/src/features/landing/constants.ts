// ── DaPietro — "L'antica pizzeria" — contact & locations ───────────────────
export const CONTACT_PHONE = "(+216) 28 455 414";
export const CONTACT_PHONE_TEL = "+21628455414"; // for tel: links
export const CONTACT_EMAIL = "contact@da-pietro.com";
export const WEBSITE_URL = "https://www.da-pietro.com";
export const ADDRESS = "99 Avenue de l'ère nouvelle, cité Ennasr 2037, Ariana";
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=DaPietro+Ennasr+Ariana";
export const DELIVERY_ZONES = "Ariana · La Marsa · Menzah · Ennasr";

export interface Branch {
  id: string;
  name: string;
  area: string;
  address: string;
  phone: string;
  phoneTel: string;
  hours: string;
  highlight?: boolean;
}

/** DaPietro points de vente — the Ennasr location is highlighted. */
export const BRANCHES: Branch[] = [
  {
    id: "ennasr",
    name: "DaPietro Ennasr",
    area: "Cité Ennasr, Ariana",
    address: "99 Avenue de l'ère nouvelle, Ennasr 2037",
    phone: "(+216) 28 455 414",
    phoneTel: "+21628455414",
    hours: "Tous les jours · 11h – 23h30",
    highlight: true,
  },
  {
    id: "marsa",
    name: "Dai Savastani",
    area: "La Marsa",
    address: "La Marsa",
    phone: "(+216) 28 455 414",
    phoneTel: "+21628455414",
    hours: "Tous les jours · 11h – 23h30",
  },
  {
    id: "menzah",
    name: "DaPietro Jardins de Menzah",
    area: "Menzah",
    address: "Jardins de Menzah",
    phone: "(+216) 28 455 414",
    phoneTel: "+21628455414",
    hours: "Tous les jours · 11h – 23h30",
  },
  {
    id: "sidibou",
    name: "DaPietro Sidi Bou Saïd",
    area: "Sidi Bou Saïd",
    address: "Sidi Bou Saïd",
    phone: "(+216) 28 455 414",
    phoneTel: "+21628455414",
    hours: "Tous les jours · 11h – 23h30",
  },
];

export function scrollToContact() {
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
}
