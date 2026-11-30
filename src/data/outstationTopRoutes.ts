import { cityCabRoutes, CITY_DISPLAY_NAMES } from "@/data/cityCabRoutes";

export interface TopRouteItem {
  url: string;
  from: string;
  to: string;
  distance?: number;
  label: string;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function capitalizeWords(text: string): string {
  return text
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

// Comprehensive top destination hubs dataset for high-frequency travel routes
const DESTINATION_HUBS: Record<string, { to: string; distance: number }[]> = {
  mathura: [
    { to: "Delhi", distance: 180 },
    { to: "Agra", distance: 60 },
    { to: "Vrindavan", distance: 15 },
    { to: "Jaipur", distance: 220 },
    { to: "Gurgaon", distance: 160 },
    { to: "Noida", distance: 150 },
    { to: "Haridwar", distance: 360 },
    { to: "Gwalior", distance: 180 },
  ],
  agra: [
    { to: "Delhi", distance: 230 },
    { to: "Jaipur", distance: 240 },
    { to: "Mathura", distance: 60 },
    { to: "Vrindavan", distance: 75 },
    { to: "Lucknow", distance: 335 },
    { to: "Gwalior", distance: 120 },
    { to: "Kanpur", distance: 280 },
    { to: "Noida", distance: 200 },
  ],
  vrindavan: [
    { to: "Delhi", distance: 170 },
    { to: "Agra", distance: 75 },
    { to: "Mathura", distance: 15 },
    { to: "Jaipur", distance: 235 },
    { to: "Gurgaon", distance: 155 },
    { to: "Noida", distance: 145 },
    { to: "Haridwar", distance: 355 },
    { to: "Lucknow", distance: 390 },
  ],
  jaipur: [
    { to: "Delhi", distance: 280 },
    { to: "Agra", distance: 240 },
    { to: "Ajmer", distance: 135 },
    { to: "Pushkar", distance: 145 },
    { to: "Jodhpur", distance: 330 },
    { to: "Udaipur", distance: 395 },
    { to: "Bikaner", distance: 335 },
    { to: "Khatu Shyam", distance: 80 },
  ],
  gaya: [
    { to: "Varanasi", distance: 255 },
    { to: "Patna", distance: 100 },
    { to: "Bodhgaya", distance: 15 },
    { to: "Rajgir", distance: 75 },
    { to: "Nalanda", distance: 90 },
    { to: "Ranchi", distance: 220 },
    { to: "Kolkata", distance: 480 },
    { to: "Deoghar", distance: 215 },
  ],
  bodhgaya: [
    { to: "Varanasi", distance: 250 },
    { to: "Patna", distance: 115 },
    { to: "Gaya", distance: 15 },
    { to: "Rajgir", distance: 85 },
    { to: "Nalanda", distance: 100 },
    { to: "Ranchi", distance: 210 },
    { to: "Kolkata", distance: 475 },
    { to: "Deoghar", distance: 225 },
  ],
  "bodh-gaya": [
    { to: "Varanasi", distance: 250 },
    { to: "Patna", distance: 115 },
    { to: "Gaya", distance: 15 },
    { to: "Rajgir", distance: 85 },
    { to: "Nalanda", distance: 100 },
    { to: "Ranchi", distance: 210 },
    { to: "Kolkata", distance: 475 },
    { to: "Deoghar", distance: 225 },
  ],
  patna: [
    { to: "Varanasi", distance: 260 },
    { to: "Gaya", distance: 100 },
    { to: "Bodhgaya", distance: 115 },
    { to: "Rajgir", distance: 105 },
    { to: "Muzaffarpur", distance: 75 },
    { to: "Darbhanga", distance: 140 },
    { to: "Ranchi", distance: 330 },
    { to: "Gorakhpur", distance: 260 },
  ],
  gorakhpur: [
    { to: "Varanasi", distance: 220 },
    { to: "Ayodhya", distance: 135 },
    { to: "Lucknow", distance: 270 },
    { to: "Kushinagar", distance: 55 },
    { to: "Kathmandu", distance: 360 },
    { to: "Patna", distance: 260 },
    { to: "Prayagraj", distance: 280 },
    { to: "Basti", distance: 70 },
  ],
  ranchi: [
    { to: "Varanasi", distance: 410 },
    { to: "Patna", distance: 330 },
    { to: "Gaya", distance: 220 },
    { to: "Jamshedpur", distance: 130 },
    { to: "Dhanbad", distance: 165 },
    { to: "Bokaro", distance: 115 },
    { to: "Deoghar", distance: 250 },
    { to: "Kolkata", distance: 400 },
  ],
  chandigarh: [
    { to: "Delhi", distance: 250 },
    { to: "Shimla", distance: 110 },
    { to: "Manali", distance: 270 },
    { to: "Amritsar", distance: 230 },
    { to: "Dharamshala", distance: 240 },
    { to: "Rishikesh", distance: 210 },
    { to: "Haridwar", distance: 205 },
    { to: "Dehradun", distance: 170 },
  ],
  shimla: [
    { to: "Delhi", distance: 350 },
    { to: "Chandigarh", distance: 110 },
    { to: "Manali", distance: 250 },
    { to: "Kullu", distance: 210 },
    { to: "Kalka", distance: 90 },
    { to: "Amritsar", distance: 310 },
    { to: "Dharamshala", distance: 235 },
    { to: "Dehradun", distance: 230 },
  ],
  manali: [
    { to: "Delhi", distance: 540 },
    { to: "Chandigarh", distance: 270 },
    { to: "Shimla", distance: 250 },
    { to: "Kullu", distance: 40 },
    { to: "Dharamshala", distance: 215 },
    { to: "Kasol", distance: 75 },
    { to: "Amritsar", distance: 400 },
    { to: "Leh", distance: 430 },
  ],
  rishikesh: [
    { to: "Delhi", distance: 250 },
    { to: "Dehradun", distance: 45 },
    { to: "Haridwar", distance: 25 },
    { to: "Mussoorie", distance: 75 },
    { to: "Chandigarh", distance: 210 },
    { to: "Badrinath", distance: 295 },
    { to: "Kedarnath", distance: 225 },
    { to: "Shimla", distance: 260 },
  ],
  mussoorie: [
    { to: "Dehradun", distance: 35 },
    { to: "Delhi", distance: 290 },
    { to: "Haridwar", distance: 85 },
    { to: "Rishikesh", distance: 75 },
    { to: "Chandigarh", distance: 205 },
    { to: "Dhanaulti", distance: 30 },
    { to: "Saharanpur", distance: 110 },
    { to: "Roorkee", distance: 105 },
  ],
  nainital: [
    { to: "Delhi", distance: 320 },
    { to: "Kathgodam", distance: 35 },
    { to: "Haldwani", distance: 45 },
    { to: "Jim Corbett", distance: 65 },
    { to: "Almora", distance: 65 },
    { to: "Ranikhet", distance: 60 },
    { to: "Bareilly", distance: 140 },
    { to: "Dehradun", distance: 280 },
  ],
  prayagraj: [
    { to: "Varanasi", distance: 125 },
    { to: "Lucknow", distance: 200 },
    { to: "Ayodhya", distance: 170 },
    { to: "Kanpur", distance: 205 },
    { to: "Chitrakoot", distance: 130 },
    { to: "Delhi", distance: 690 },
    { to: "Mirzapur", distance: 90 },
    { to: "Gorakhpur", distance: 280 },
  ],
  kanpur: [
    { to: "Lucknow", distance: 80 },
    { to: "Agra", distance: 280 },
    { to: "Delhi", distance: 490 },
    { to: "Prayagraj", distance: 205 },
    { to: "Varanasi", distance: 330 },
    { to: "Jhansi", distance: 230 },
    { to: "Gwalior", distance: 260 },
    { to: "Ayodhya", distance: 215 },
  ],
  shirdi: [
    { to: "Mumbai", distance: 245 },
    { to: "Pune", distance: 185 },
    { to: "Nashik", distance: 90 },
    { to: "Aurangabad", distance: 110 },
    { to: "Ahmednagar", distance: 85 },
    { to: "Surat", distance: 320 },
    { to: "Shani Shingnapur", distance: 70 },
    { to: "Thane", distance: 235 },
  ],
  mysore: [
    { to: "Bangalore", distance: 145 },
    { to: "Ooty", distance: 125 },
    { to: "Coorg", distance: 120 },
    { to: "Wayanad", distance: 135 },
    { to: "Bandipur", distance: 75 },
    { to: "Hassan", distance: 115 },
    { to: "Mangalore", distance: 255 },
    { to: "Chikmagalur", distance: 170 },
  ],
  ooty: [
    { to: "Coimbatore", distance: 85 },
    { to: "Mysore", distance: 125 },
    { to: "Bangalore", distance: 270 },
    { to: "Coonoor", distance: 20 },
    { to: "Wayanad", distance: 110 },
    { to: "Mudumalai", distance: 45 },
    { to: "Calicut", distance: 155 },
    { to: "Kochi", distance: 275 },
  ],
  coimbatore: [
    { to: "Ooty", distance: 85 },
    { to: "Bangalore", distance: 360 },
    { to: "Chennai", distance: 500 },
    { to: "Madurai", distance: 215 },
    { to: "Palakkad", distance: 55 },
    { to: "Kochi", distance: 190 },
    { to: "Mysore", distance: 200 },
    { to: "Munnar", distance: 160 },
  ],
  tirupati: [
    { to: "Chennai", distance: 135 },
    { to: "Bangalore", distance: 250 },
    { to: "Vellore", distance: 110 },
    { to: "Kanchipuram", distance: 115 },
    { to: "Nellore", distance: 135 },
    { to: "Hyderabad", distance: 560 },
    { to: "Vijayawada", distance: 415 },
    { to: "Pondicherry", distance: 230 },
  ],
  goa: [
    { to: "Mumbai", distance: 585 },
    { to: "Pune", distance: 450 },
    { to: "Bangalore", distance: 560 },
    { to: "Belgaum", distance: 115 },
    { to: "Kolhapur", distance: 215 },
    { to: "Hubli", distance: 180 },
    { to: "Mangalore", distance: 365 },
    { to: "Gokarna", distance: 135 },
  ],
  jodhpur: [
    { to: "Jaipur", distance: 330 },
    { to: "Udaipur", distance: 250 },
    { to: "Jaisalmer", distance: 285 },
    { to: "Bikaner", distance: 250 },
    { to: "Ajmer", distance: 205 },
    { to: "Pushkar", distance: 215 },
    { to: "Mount Abu", distance: 260 },
    { to: "Ahmedabad", distance: 450 },
  ],
  udaipur: [
    { to: "Ahmedabad", distance: 260 },
    { to: "Jaipur", distance: 395 },
    { to: "Jodhpur", distance: 250 },
    { to: "Mount Abu", distance: 165 },
    { to: "Nathdwara", distance: 45 },
    { to: "Chittorgarh", distance: 115 },
    { to: "Kumbhalgarh", distance: 85 },
    { to: "Kota", distance: 285 },
  ],
  ajmer: [
    { to: "Jaipur", distance: 135 },
    { to: "Pushkar", distance: 15 },
    { to: "Jodhpur", distance: 205 },
    { to: "Udaipur", distance: 265 },
    { to: "Bikaner", distance: 270 },
    { to: "Delhi", distance: 390 },
    { to: "Kota", distance: 210 },
    { to: "Chittorgarh", distance: 185 },
  ],
  pushkar: [
    { to: "Ajmer", distance: 15 },
    { to: "Jaipur", distance: 145 },
    { to: "Jodhpur", distance: 215 },
    { to: "Udaipur", distance: 275 },
    { to: "Bikaner", distance: 265 },
    { to: "Delhi", distance: 405 },
    { to: "Khatu Shyam", distance: 175 },
    { to: "Mount Abu", distance: 335 },
  ],
  bikaner: [
    { to: "Jaipur", distance: 335 },
    { to: "Jodhpur", distance: 250 },
    { to: "Jaisalmer", distance: 330 },
    { to: "Ajmer", distance: 270 },
    { to: "Delhi", distance: 450 },
    { to: "Deshnoke", distance: 30 },
    { to: "Nagaur", distance: 115 },
    { to: "Karni Mata", distance: 30 },
  ],
  jabalpur: [
    { to: "Bhopal", distance: 320 },
    { to: "Nagpur", distance: 275 },
    { to: "Bandhavgarh", distance: 165 },
    { to: "Kanha", distance: 130 },
    { to: "Bhedaghat", distance: 25 },
    { to: "Gwalior", distance: 470 },
    { to: "Raipur", distance: 350 },
    { to: "Khajuraho", distance: 240 },
  ],
  aligarh: [
    { to: "Delhi", distance: 140 },
    { to: "Agra", distance: 90 },
    { to: "Mathura", distance: 65 },
    { to: "Noida", distance: 120 },
    { to: "Gurgaon", distance: 155 },
    { to: "Bareilly", distance: 145 },
    { to: "Moradabad", distance: 125 },
    { to: "Meerut", distance: 130 },
  ],
  bareilly: [
    { to: "Delhi", distance: 250 },
    { to: "Lucknow", distance: 250 },
    { to: "Nainital", distance: 140 },
    { to: "Haldwani", distance: 130 },
    { to: "Moradabad", distance: 90 },
    { to: "Aligarh", distance: 145 },
    { to: "Pilibhit", distance: 55 },
    { to: "Agra", distance: 220 },
  ],
  meerut: [
    { to: "Delhi", distance: 70 },
    { to: "Noida", distance: 65 },
    { to: "Gurgaon", distance: 95 },
    { to: "Haridwar", distance: 165 },
    { to: "Rishikesh", distance: 185 },
    { to: "Dehradun", distance: 180 },
    { to: "Muzaffarnagar", distance: 55 },
    { to: "Moradabad", distance: 120 },
  ],
  moradabad: [
    { to: "Delhi", distance: 165 },
    { to: "Bareilly", distance: 90 },
    { to: "Nainital", distance: 115 },
    { to: "Jim Corbett", distance: 85 },
    { to: "Meerut", distance: 120 },
    { to: "Haridwar", distance: 140 },
    { to: "Dehradun", distance: 195 },
    { to: "Aligarh", distance: 125 },
  ],
  jhansi: [
    { to: "Gwalior", distance: 100 },
    { to: "Orchha", distance: 15 },
    { to: "Khajuraho", distance: 175 },
    { to: "Kanpur", distance: 230 },
    { to: "Bhopal", distance: 340 },
    { to: "Agra", distance: 220 },
    { to: "Lucknow", distance: 315 },
    { to: "Delhi", distance: 450 },
  ],
  kolkata: [
    { to: "Digha", distance: 185 },
    { to: "Mandarmani", distance: 170 },
    { to: "Sundarbans", distance: 100 },
    { to: "Siliguri", distance: 560 },
    { to: "Darjeeling", distance: 615 },
    { to: "Asansol", distance: 215 },
    { to: "Durgapur", distance: 170 },
    { to: "Puri", distance: 500 },
  ],
  dhanbad: [
    { to: "Ranchi", distance: 165 },
    { to: "Bokaro", distance: 45 },
    { to: "Asansol", distance: 65 },
    { to: "Kolkata", distance: 270 },
    { to: "Patna", distance: 290 },
    { to: "Gaya", distance: 200 },
    { to: "Deoghar", distance: 120 },
    { to: "Jamshedpur", distance: 140 },
  ],
  muzaffarpur: [
    { to: "Patna", distance: 75 },
    { to: "Darbhanga", distance: 60 },
    { to: "Motihari", distance: 80 },
    { to: "Samastipur", distance: 55 },
    { to: "Gaya", distance: 175 },
    { to: "Varanasi", distance: 330 },
    { to: "Raxaul", distance: 130 },
    { to: "Sitamarhi", distance: 65 },
  ],
};

const DEFAULT_FALLBACK_DESTINATIONS = [
  { to: "Delhi", distance: 280 },
  { to: "Jaipur", distance: 260 },
  { to: "Agra", distance: 220 },
  { to: "Varanasi", distance: 350 },
  { to: "Lucknow", distance: 300 },
  { to: "Mumbai", distance: 480 },
  { to: "Ahmedabad", distance: 340 },
  { to: "Chandigarh", distance: 250 },
];

/**
 * Retrieves 5 to 8 top intercity cab routes departing from a specified city.
 * Excludes the opposite route node (so e.g. on Delhi->Mathura, Mathura is excluded from Delhi routes, and Delhi is excluded from Mathura routes).
 */
export function getTopRoutesForCity(
  cityInput: string,
  excludeInput?: string,
  limit: number = 8
): TopRouteItem[] {
  if (!cityInput) return [];

  const citySlug = slugify(cityInput);
  const excludeSlug = excludeInput ? slugify(excludeInput) : "";
  const cityName =
    CITY_DISPLAY_NAMES[citySlug] || capitalizeWords(cityInput);

  const results: TopRouteItem[] = [];
  const seenDests = new Set<string>();
  if (excludeSlug) {
    seenDests.add(excludeSlug);
  }

  // 1. Check cityCabRoutes (covers 31 major Indian hub cities with hundreds of routes)
  const existingCityRoutes = cityCabRoutes[citySlug];
  if (existingCityRoutes && Array.isArray(existingCityRoutes)) {
    for (const r of existingCityRoutes) {
      const destSlug = slugify(r.to);
      if (seenDests.has(destSlug)) continue;
      seenDests.add(destSlug);

      results.push({
        url: r.url,
        from: r.from || cityName,
        to: r.to,
        distance: r.distance,
        label: `${r.from || cityName} to ${r.to} Cab`,
      });

      if (results.length >= limit) {
        return results;
      }
    }
  }

  // 2. Check DESTINATION_HUBS (covers key destination hubs like Mathura, Agra, Vrindavan, Gaya, Bodhgaya, etc.)
  const hubRoutes = DESTINATION_HUBS[citySlug];
  if (hubRoutes && Array.isArray(hubRoutes)) {
    for (const h of hubRoutes) {
      const destSlug = slugify(h.to);
      if (seenDests.has(destSlug)) continue;
      seenDests.add(destSlug);

      results.push({
        url: `/${citySlug}/${citySlug}-to-${destSlug}-cab-fare`,
        from: cityName,
        to: h.to,
        distance: h.distance,
        label: `${cityName} to ${h.to} Cab`,
      });

      if (results.length >= limit) {
        return results;
      }
    }
  }

  // 3. Fallback: If still under 5 routes, add connections to prominent Indian hubs
  if (results.length < 5) {
    for (const fb of DEFAULT_FALLBACK_DESTINATIONS) {
      const destSlug = slugify(fb.to);
      if (destSlug === citySlug || seenDests.has(destSlug)) continue;
      seenDests.add(destSlug);

      results.push({
        url: `/${citySlug}/${citySlug}-to-${destSlug}-cab-fare`,
        from: cityName,
        to: fb.to,
        distance: fb.distance,
        label: `${cityName} to ${fb.to} Cab`,
      });

      if (results.length >= limit) {
        break;
      }
    }
  }

  return results;
}
