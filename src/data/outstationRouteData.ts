import { localDominanceData } from "./localDominanceData";
import {
  CITY_INTELLIGENCE,
  CORRIDOR_INTELLIGENCE,
  CityDataEntry,
  CorridorData
} from "./outstationCityIntelligence";

export { CITY_INTELLIGENCE, CORRIDOR_INTELLIGENCE };
export type { CityDataEntry, CorridorData };

// ============================================================
// TYPES
// ============================================================

export interface SightseeingSpot {
  name: string;
  desc: string;
  type: "Temple / Pilgrimage" | "Heritage & Monument" | "Scenic Nature" | "Shopping & Culture" | "Leisure & Family";
}

export interface TransitStop {
  name: string;
  desc: string;
}

export interface FoodStop {
  name: string;
  location: string;
  specialty: string;
}

export interface TravelPurpose {
  title: string;
  desc: string;
  icon: string;
  tag: string;
}

export interface FAQItem {
  q: string;
  a: string;
}

export interface RouteBookingInfo {
  cancellationPolicy: string;
  waitingPolicy: string;
  luggagePolicy: string;
  nightCharges: string;
  bookingSteps: Array<{
    step: string;
    title: string;
    desc: string;
    icon: string;
  }>;
}

export interface RouteIntelligence {
  startCity: string;
  endCity: string;
  distance: number;
  estimatedHours: number;
  highway: string;
  roadCondition: string;
  tollPlazas: number;
  tollEstimate: number;
  majorStops: TransitStop[];
  foodStops: FoodStop[];
  pickupLocalities: string[];
  dropPoints: string[];
  destinationSightseeing: SightseeingSpot[];
  travelPurposes: TravelPurpose[];
  faqs: FAQItem[];
  bookingInfo: RouteBookingInfo;
}

// ============================================================
// HELPER: NORMALIZE CITY STRINGS
// ============================================================

export function normalizeCityName(raw: string): string {
  if (!raw) return "origin";
  return raw
    .toLowerCase()
    .trim()
    .replace(/-cab|-taxi|-car|-fare|-service/g, "")
    .replace(/[^a-z0-9]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function cleanDisplayCity(city: string): string {
  return city
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .replace(/ And /g, " & ")
    .replace(/ Of /g, " of ")
    .trim();
}

// ============================================================
// HEURISTIC / GENERATIVE ENGINE FOR ANY INDIAN ROUTE
// ============================================================

function inferHighway(startCity: string, endCity: string, distance: number): string {
  const s = startCity.toLowerCase();
  const e = endCity.toLowerCase();

  // 1. Dedicated Expressways
  if (
    (s.includes("delhi") || s.includes("noida") || s.includes("greater noida")) &&
    (e.includes("agra") || e.includes("mathura") || e.includes("vrindavan") || e.includes("fatehpur sikri"))
  ) {
    return "Yamuna Expressway (Taj Express Corridor)";
  }

  if (
    (s.includes("agra") || s.includes("firozabad") || s.includes("etawah")) &&
    (e.includes("lucknow") || e.includes("kanpur") || e.includes("unnao"))
  ) {
    return "Agra-Lucknow Expressway (High-Speed Access-Controlled Corridor)";
  }

  if (
    (s.includes("lucknow") || s.includes("barabanki")) &&
    (e.includes("ayodhya") || e.includes("sultanpur") || e.includes("azamgarh") || e.includes("ghazipur") || e.includes("ballia") || e.includes("varanasi"))
  ) {
    return "Purvanchal Expressway (6-Lane Access-Controlled Corridor)";
  }

  if (s.includes("mumbai") && (e.includes("pune") || e.includes("lonavala") || e.includes("khandala"))) {
    return "Mumbai-Pune Expressway (Yashwantrao Chavan Expressway)";
  }

  if (
    s.includes("mumbai") &&
    (e.includes("nagpur") || e.includes("shirdi") || e.includes("aurangabad") || e.includes("jalna") || e.includes("amravati"))
  ) {
    return "Hindu Hrudaysamrat Balasaheb Thackeray Samruddhi Mahamarg (Mumbai-Nagpur Expressway)";
  }

  if (
    (s.includes("ahmedabad") || s.includes("gandhinagar")) &&
    (e.includes("vadodara") || e.includes("anand") || e.includes("nadiad"))
  ) {
    return "National Expressway 1 (NE-1 / Mahatma Gandhi Expressway)";
  }

  if (
    (s.includes("bengaluru") || s.includes("bangalore")) &&
    (e.includes("mysore") || e.includes("mysuru") || e.includes("mandya") || e.includes("srirangapatna"))
  ) {
    return "Bengaluru-Mysuru 10-Lane Access-Controlled Expressway (NH-275)";
  }

  if (
    (s.includes("delhi") || s.includes("ghaziabad")) &&
    (e.includes("meerut") || e.includes("muzaffarnagar") || e.includes("roorkee") || e.includes("haridwar") || e.includes("dehradun"))
  ) {
    return "Delhi-Meerut Expressway & National Highway 334 (NH-334)";
  }

  if (
    (s.includes("delhi") || s.includes("gurgaon") || s.includes("gurugram")) &&
    (e.includes("jaipur") || e.includes("dausa") || e.includes("neemrana") || e.includes("behror") || e.includes("kota"))
  ) {
    return "National Highway 48 (Delhi-Jaipur Highway) & Delhi-Mumbai Expressway";
  }

  // 2. Western Golden Quadrilateral (NH-48)
  if (
    (s.includes("ahmedabad") || s.includes("surat") || s.includes("vadodara") || s.includes("mumbai") || s.includes("pune") || s.includes("vapi") || s.includes("valsad") || s.includes("bharuch") || s.includes("ankleshwar") || s.includes("navsari")) &&
    (e.includes("surat") || e.includes("mumbai") || e.includes("vapi") || e.includes("valsad") || e.includes("bharuch") || e.includes("ankleshwar") || e.includes("navsari") || e.includes("pune") || e.includes("satara") || e.includes("kolhapur") || e.includes("belgaum"))
  ) {
    return "National Highway 48 (Western Golden Quadrilateral Corridor)";
  }

  // 3. North-South National Highway (NH-44)
  if (
    (s.includes("delhi") || s.includes("panipat") || s.includes("karnal") || s.includes("kurukshetra") || s.includes("ambala") || s.includes("chandigarh") || s.includes("ludhiana") || s.includes("jalandhar") || s.includes("amritsar")) &&
    (e.includes("chandigarh") || e.includes("ludhiana") || e.includes("jalandhar") || e.includes("amritsar") || e.includes("panipat") || e.includes("karnal") || e.includes("delhi") || e.includes("jammu"))
  ) {
    return "National Highway 44 (Grand Trunk Road North Corridor)";
  }

  if (
    (s.includes("gwalior") || s.includes("jhansi") || s.includes("nagpur") || s.includes("hyderabad") || s.includes("bangalore") || s.includes("bengaluru") || s.includes("salem") || s.includes("madurai") || s.includes("kanyakumari")) &&
    (e.includes("gwalior") || e.includes("jhansi") || e.includes("nagpur") || e.includes("hyderabad") || e.includes("bangalore") || e.includes("bengaluru") || e.includes("salem") || e.includes("madurai") || e.includes("kanyakumari"))
  ) {
    return "National Highway 44 (North-South National Highway Corridor)";
  }

  // 4. Grand Trunk Road / Eastern Corridor (NH-19)
  if (
    (s.includes("varanasi") || s.includes("prayagraj") || s.includes("allahabad") || s.includes("kanpur") || s.includes("sasaram") || s.includes("gaya") || s.includes("bodhgaya") || s.includes("dhanbad") || s.includes("asansol") || s.includes("kolkata")) &&
    (e.includes("varanasi") || e.includes("prayagraj") || e.includes("allahabad") || e.includes("kanpur") || e.includes("sasaram") || e.includes("gaya") || e.includes("bodhgaya") || e.includes("dhanbad") || e.includes("asansol") || e.includes("kolkata"))
  ) {
    return "National Highway 19 (Grand Trunk Road 6-Lane Corridor)";
  }

  // 5. East-West Saurashtra-Assam Corridor (NH-27)
  if (
    (s.includes("rajkot") || s.includes("porbandar") || s.includes("morbi") || s.includes("jamnagar") || s.includes("palanpur") || s.includes("abu road") || s.includes("udaipur") || s.includes("kota") || s.includes("jhansi") || s.includes("gorakhpur")) &&
    (e.includes("rajkot") || e.includes("porbandar") || e.includes("morbi") || e.includes("jamnagar") || e.includes("palanpur") || e.includes("abu road") || e.includes("udaipur") || e.includes("kota") || e.includes("jhansi") || e.includes("gorakhpur"))
  ) {
    return "National Highway 27 (East-West National Highway Corridor)";
  }

  // 6. Coastal Saurashtra Highway (NH-51)
  if (
    (s.includes("dwarka") || s.includes("porbandar") || s.includes("somnath") || s.includes("veraval") || s.includes("bhavnagar") || s.includes("diu")) &&
    (e.includes("dwarka") || e.includes("porbandar") || e.includes("somnath") || e.includes("veraval") || e.includes("bhavnagar") || e.includes("diu"))
  ) {
    return "National Highway 51 (Coastal Saurashtra Ocean Highway)";
  }

  // 7. Eastern Coast Corridor (NH-16)
  if (
    (s.includes("chennai") || s.includes("nellore") || s.includes("vijayawada") || s.includes("visakhapatnam") || s.includes("bhubaneswar") || s.includes("puri") || s.includes("cuttack")) &&
    (e.includes("chennai") || e.includes("nellore") || e.includes("vijayawada") || e.includes("visakhapatnam") || e.includes("bhubaneswar") || e.includes("puri") || e.includes("cuttack"))
  ) {
    return "National Highway 16 (Eastern Golden Quadrilateral Corridor)";
  }

  // 8. Deccan Arterial Corridor (NH-65)
  if (
    (s.includes("hyderabad") || s.includes("secunderabad") || s.includes("vijayawada") || s.includes("suryapet") || s.includes("solapur")) &&
    (e.includes("hyderabad") || e.includes("secunderabad") || e.includes("vijayawada") || e.includes("suryapet") || e.includes("solapur"))
  ) {
    return "National Highway 65 (Hyderabad-Vijayawada Highway Corridor)";
  }

  // 9. East Coast Road (ECR / NH-332A)
  if (
    (s.includes("chennai") || s.includes("mahabalipuram")) &&
    (e.includes("pondicherry") || e.includes("puducherry") || e.includes("auroville"))
  ) {
    return "East Coast Road (ECR / NH-332A Scenic Marine Drive)";
  }

  // 10. Rameshwaram & Pamban Corridor (NH-87)
  if (
    (s.includes("madurai") || s.includes("trichy") || s.includes("tirunelveli")) &&
    (e.includes("rameshwaram") || e.includes("dhanushkodi") || e.includes("ramanathapuram"))
  ) {
    return "National Highway 87 (Pamban Bridge & Rameshwaram Highway)";
  }

  // 11. Statue of Unity Tourism Corridor (SH-11)
  if (
    (s.includes("vadodara") || s.includes("surat") || s.includes("bharuch")) &&
    (e.includes("kevadia") || e.includes("statue of unity") || e.includes("ekta nagar") || e.includes("dabhoi"))
  ) {
    return "Vadodara-Kevadia Tourism Expressway (SH-11 Corridor)";
  }

  // 12. Central MP Corridors (NH-46 & NH-52)
  if (
    (s.includes("bhopal") || s.includes("indore") || s.includes("ujjain") || s.includes("gwalior") || s.includes("jabalpur")) &&
    (e.includes("bhopal") || e.includes("indore") || e.includes("ujjain") || e.includes("gwalior") || e.includes("jabalpur"))
  ) {
    return "National Highway 46 & NH-52 (Central Madhya Pradesh Arterial Highway)";
  }

  // 13. Fallbacks by distance
  if (distance > 300) {
    return "National Highway Arterial Corridor (4 to 6 Lane Fastag Tollway)";
  }
  if (distance > 100) {
    return "National Highway Corridor (Multi-Lane Divided Fastag Highway)";
  }
  return "National & State Highway Multi-Lane Express Link";
}

function generateTransitStops(startCity: string, endCity: string, distance: number): TransitStop[] {
  if (distance <= 50) {
    return [
      {
        name: `${startCity} Arterial Ring Road`,
        desc: `Direct signal-free feeder link avoiding inner town peak-hour traffic.`
      },
      {
        name: `${endCity} Terminal Approach Junction`,
        desc: `Dedicated arrival approach road and smooth passenger drop lane.`
      }
    ];
  }

  return [
    {
      name: `${startCity} Outer Bypass Junction`,
      desc: `Smooth multi-lane interchange routing traffic directly onto the national highway corridor.`
    },
    {
      name: `Midway Fastag Toll Plaza & Rest Area`,
      desc: `Clean commercial food court, automated Fastag electronic tolling, fuel stations and sanitized bio-break facilities.`
    },
    {
      name: `${endCity} City Gateway Circle`,
      desc: `Direct access feeder road connecting smoothly to residential colonies, star hotels, and tourist attractions in ${endCity}.`
    }
  ];
}

function generateFoodStops(startCity: string, endCity: string): FoodStop[] {
  const combined = (startCity + " " + endCity).toLowerCase();

  // Gujarat
  if (
    combined.includes("ahmedabad") || combined.includes("surat") || combined.includes("vadodara") ||
    combined.includes("rajkot") || combined.includes("somnath") || combined.includes("dwarka") ||
    combined.includes("bhuj") || combined.includes("anand") || combined.includes("bharuch") ||
    combined.includes("vapi") || combined.includes("valsad") || combined.includes("gandhinagar")
  ) {
    return [
      {
        name: "Honest Highway Restaurant & Food Plaza",
        location: `Midway on ${startCity} to ${endCity} Highway`,
        specialty: "Pure vegetarian pav bhaji, Gujarati thali, south Indian snacks, grilled sandwiches and fresh tea."
      },
      {
        name: "Kathiyawadi Village Dhaba",
        location: `En route ${startCity} to ${endCity}`,
        specialty: "Authentic sev tameta, baingan bharta, bajra rotla with white butter, fresh chaas and jaggery."
      }
    ];
  }

  // South India
  if (
    combined.includes("bangalore") || combined.includes("bengaluru") || combined.includes("mysore") ||
    combined.includes("chennai") || combined.includes("hyderabad") || combined.includes("madurai") ||
    combined.includes("rameshwaram") || combined.includes("kanyakumari") || combined.includes("pondicherry")
  ) {
    return [
      {
        name: "A2B (Adyar Ananda Bhavan) Highway Food Court",
        location: `Midway on ${startCity} to ${endCity} Highway`,
        specialty: "Ghee roast dosa, hot idli-vada, filter coffee, South Indian thali meals and clean washrooms."
      },
      {
        name: "Kamat Lokaruchi / Grand 7 Food Court",
        location: `En route ${startCity} to ${endCity}`,
        specialty: "Traditional regional tiffins, curd rice, Mysore pak, and refreshing beverages."
      }
    ];
  }

  // Maharashtra & West
  if (
    combined.includes("mumbai") || combined.includes("pune") || combined.includes("nashik") ||
    combined.includes("shirdi") || combined.includes("nagpur") || combined.includes("aurangabad") || combined.includes("goa")
  ) {
    return [
      {
        name: "Food Mall Highway Plaza",
        location: `Midway on ${startCity} to ${endCity} Highway`,
        specialty: "Kamat's South Indian, batata vada, misal pav, multi-cuisine family meals and 24x7 restrooms."
      },
      {
        name: "Dutta Snacks / Vitthal Kamat",
        location: `En route ${startCity} to ${endCity}`,
        specialty: "Crispy sabudana vada, thalipeeth, kothimbir vadi, cutting chai and filter coffee."
      }
    ];
  }

  // North India / UP / Delhi NCR default
  return [
    {
      name: "Shiva Tourist Dhaba / Amrik Sukhdev Plaza",
      location: `Midway on ${startCity} to ${endCity} Highway`,
      specialty: "Fresh tandoori stuffed parathas with white butter, dal makhani, paneer bhurji, sweet lassi and hot tea."
    },
    {
      name: "Sagar Ratna / Bikanervala Highway Mall",
      location: `En route ${startCity} to ${endCity}`,
      specialty: "Pure vegetarian South Indian dosas, North Indian thalis, traditional sweets and sanitized restrooms."
    }
  ];
}

function generateDestinationSightseeing(endCity: string): SightseeingSpot[] {
  return [
    {
      name: `${endCity} Historic Heritage Monument & Palace`,
      desc: `Renowned historical landmarks, public architecture, and cultural heritage of ${endCity}.`,
      type: "Heritage & Monument"
    },
    {
      name: `Revered Temple & Spiritual Shrine of ${endCity}`,
      desc: `Ancient devotional sanctuary visited by pilgrims and travellers throughout the year.`,
      type: "Temple / Pilgrimage"
    },
    {
      name: `${endCity} Scenic Nature & Lake Promenade`,
      desc: `Peaceful natural getaways, botanical gardens, and scenic viewpoints around ${endCity}.`,
      type: "Scenic Nature"
    },
    {
      name: `${endCity} Traditional Handicraft & Cultural Bazaar`,
      desc: `Vibrant regional bazaar featuring local handlooms, artisanal crafts, and street delicacies.`,
      type: "Shopping & Culture"
    }
  ];
}

function generatePickupLocalities(city: string): string[] {
  return [
    `${city} Main Railway Junction Terminal`,
    `${city} Domestic / International Airport Area`,
    `${city} Central Bus Station & City Circle`,
    `${city} Civil Lines & Administrative District`,
    `${city} Prominent Star Hotels & Resort Hub`,
    `${city} Prime Residential Sectors & High-Rise Townships`,
    `${city} Commercial IT & Business Park Zone`,
    `${city} Highway Bypass & Ring Road Interchange`
  ];
}

function generateDropPoints(city: string): string[] {
  return [
    `${city} City Centre & Main Commercial Market`,
    `${city} Major Railway Station Gate`,
    `${city} Airport Terminal Arrivals / Departures`,
    `${city} Renowned Heritage Temples & Pilgrimage Shrines`,
    `${city} Leading Luxury Hotels & Heritage Resorts`,
    `${city} Doorstep Residential Address Drop Anywhere in ${city}`
  ];
}

function generateTravelPurposes(startCity: string, endCity: string): TravelPurpose[] {
  return [
    {
      title: "Airport Transfers & Flights",
      desc: `On-time guaranteed pickup from ${startCity} doorstep with timely drop at ${endCity} or transit airport terminals. Never miss a flight with our flight-tracked chauffeurs.`,
      icon: "✈️",
      tag: "Guaranteed Punctuality"
    },
    {
      title: "Corporate & Business Travel",
      desc: `Professional chauffeur-driven sedans and Innova Crysta cabs for corporate meetings, industrial plant visits, client conferences, and inter-city business delegations.`,
      icon: "💼",
      tag: "GST Invoice Available"
    },
    {
      title: "Family Vacations & Sightseeing",
      desc: `Spacious, clean 6-seater Ertiga, 7-seater Innova, or 12-seater Tempo Travellers with ample luggage room for peaceful family getaways and weekend tours.`,
      icon: "👨‍👩‍👧‍👦",
      tag: "Spacious & Sanitized"
    },
    {
      title: "Pilgrimage & Sacred Yatras",
      desc: `Dedicated spiritual tours from ${startCity} to holy shrines in and around ${endCity}. Enjoy smooth temple visits, elderly care assistance, and zero-hurry holy snan breaks.`,
      icon: "🕉️",
      tag: "Elderly Friendly"
    },
    {
      title: "Weddings, Events & Outstation Functions",
      desc: `Book multiple synchronized outstation cabs or luxury Tempo Travellers for wedding baraats, family reunions, festival gatherings, and destination celebrations.`,
      icon: "🎉",
      tag: "Group Travel"
    }
  ];
}

function generateFaqs(
  startCity: string,
  endCity: string,
  distance: number,
  hours: number,
  highway: string,
  sedanFare: number,
  suvFare: number,
  innovaFare: number,
  tempoFare: number
): FAQItem[] {
  return [
    {
      q: `What is the ${startCity} to ${endCity} cab fare for one-way and round-trip?`,
      a: `The ${startCity} to ${endCity} one-way cab fare starts from ₹${sedanFare.toLocaleString("en-IN")} for an executive AC Sedan (Dzire or Amaze at ₹9/km). Spacious 6-seater SUVs (Maruti Ertiga) start from ₹${suvFare.toLocaleString("en-IN")} (₹13/km), premium 7-seater Toyota Innova Crysta starts from ₹${innovaFare.toLocaleString("en-IN")} (₹16/km), and 9 to 12-seater Tempo Travellers start from ₹${tempoFare.toLocaleString("en-IN")} (₹20–28/km). Round-trip bookings enjoy up to 10% discount on total return mileage.`
    },
    {
      q: `What is the exact road distance and driving time from ${startCity} to ${endCity}?`,
      a: `The road distance between ${startCity} and ${endCity} is approximately ${distance} km via ${highway}. Under normal highway traffic conditions with standard dining and bio pauses, the journey takes around ${hours} to ${hours + 1} hours. Journey time can vary slightly depending on city exit times, toll booth queues, and seasonal weather.`
    },
    {
      q: `Can I book a dedicated one-way taxi from ${startCity} to ${endCity} without paying return fare?`,
      a: `Yes, 100%. Chiku Cabs guarantees dedicated point-to-point one-way taxi booking on the ${startCity} to ${endCity} route. You only pay for the one-way distance of ${distance} km from your doorstep pickup location to your destination address. You are never billed for the driver's return trip or empty return mileage.`
    },
    {
      q: `Which highway is taken from ${startCity} to ${endCity} and what are the road conditions?`,
      a: `The route is primarily navigated via ${highway}. This highway corridor is a multi-lane, well-engineered arterial roadway featuring dedicated flyovers, bypasses around crowded transit towns, well-lit signboards, and electronic Fastag toll plazas, ensuring a smooth and safe long-distance journey.`
    },
    {
      q: `Are highway toll taxes, state border permits, and GST included in the fare?`,
      a: `Our base quotes transparently cover vehicle hire, fuel expenses, driver allowance (batta), and applicable 5% GST. Highway toll charges across electronic toll plazas on the route are billed at actuals via Fastag receipts. If traveling across state borders, commercial road entry permits and parking fees (if any) are payable at actuals with zero hidden surcharges.`
    },
    {
      q: `Which car is best recommended for travel from ${startCity} to ${endCity}?`,
      a: `For solo travelers, couples, or small families with 1–2 suitcases, an AC Sedan (Maruti Dzire or Honda Amaze) offers the most economical and comfortable ride. For families with elderly parents, children, or 3–4 luggage bags, the 6-seater Maruti Ertiga offers superior legroom. For executive comfort, business travel, or long journeys, the 7-seater Toyota Innova Crysta is top-tier. For groups of 9 to 16 passengers, our luxury Force Tempo Travellers are best suited.`
    },
    {
      q: `Does Chiku Cabs provide doorstep pickup in ${startCity} and drop across ${endCity}?`,
      a: `Yes. We provide 100% doorstep pickup from any residential colony, hotel, airport terminal, or railway station across ${startCity}, and drop you directly at your specific hotel, residence, temple, or office address in ${endCity} with zero hidden local pick-up or drop surcharges.`
    },
    {
      q: `Can we stop for meals, tea, and washrooms along the ${startCity} to ${endCity} route?`,
      a: `Yes, absolutely. Our experienced highway chauffeurs are familiar with the best family highway food plazas, hygienic dhabas, and clean washroom facilities along ${highway}. You can pause whenever needed for breakfast, lunch, or tea at your convenience without extra waiting charges during transit.`
    },
    {
      q: `What is the cancellation and refund policy for a ${startCity} to ${endCity} taxi booking?`,
      a: `Chiku Cabs offers a 100% risk-free cancellation policy. You can cancel your ${startCity} to ${endCity} cab booking up to 24 hours prior to your scheduled pickup time for a full 100% refund with zero cancellation penalty. Refunds are processed back to your original payment mode within 24 to 48 hours.`
    },
    {
      q: `Is 24x7 and late-night cab booking available from ${startCity} to ${endCity}?`,
      a: `Yes. Chiku Cabs operates 24 hours a day, 7 days a week. You can book an early morning, late-evening, or midnight cab from ${startCity} to ${endCity}. A standard night driving allowance (₹250) applies only if the trip is actively running between 10:00 PM and 6:00 AM.`
    },
    {
      q: `Can I book an Innova Crysta or Tempo Traveller from ${startCity} to ${endCity}?`,
      a: `Yes. Toyota Innova Crysta (6+1 and 7+1 configurations) and Force Tempo Travellers (9, 10, 12, 15, 16, 18, 20, and 26 seaters) can be booked easily for ${startCity} to ${endCity}. These vehicles feature pushback luxury seats, powerful dual AC, large luggage boots, and certified highway drivers.`
    },
    {
      q: `How do I book a cab from ${startCity} to ${endCity} and what payment options are accepted?`,
      a: `Booking takes less than 2 minutes online via our booking form, or directly via WhatsApp (+91-916280820037) and phone (+91-8448445504). We accept UPI (Google Pay, PhonePe, Paytm), Debit/Credit Cards, Net Banking, and cash or digital balance payment to the chauffeur upon arrival.`
    }
  ];
}

function generateBookingInfo(startCity: string, endCity: string): RouteBookingInfo {
  return {
    cancellationPolicy: "100% Free Cancellation up to 24 hours prior to scheduled pickup. Instant full refund with zero cancellation charges.",
    waitingPolicy: "Free 45 minutes complimentary waiting time for airport pickups. Zero waiting charges during highway meal and washroom pauses.",
    luggagePolicy: "Sedan: 2 Large Suitcases + 2 Handbags. SUV/Ertiga: 3-4 Suitcases. Innova Crysta: 4-5 Suitcases. Tempo Traveller: Dedicated roof luggage carrier & boot for 8-15 bags.",
    nightCharges: "Standard driver night allowance of ₹250 applies only if journey extends between 10:00 PM and 6:00 AM.",
    bookingSteps: [
      {
        step: "01",
        title: "Select Route & Date",
        desc: `Enter pickup in ${startCity}, drop in ${endCity}, date, time, and one-way or round-trip choice.`,
        icon: "📍"
      },
      {
        step: "02",
        title: "Pick Your Vehicle",
        desc: "Choose from AC Sedan (Dzire/Amaze), SUV (Ertiga), Luxury SUV (Innova Crysta), or Tempo Traveller.",
        icon: "🚘"
      },
      {
        step: "03",
        title: "Instant Confirmation",
        desc: "Get upfront transparent fare quotation via WhatsApp or phone with immediate driver & cab dispatch details.",
        icon: "💬"
      },
      {
        step: "04",
        title: "Enjoy Your Journey",
        desc: `Chauffeur arrives at your ${startCity} doorstep on time. Relax and travel safely to ${endCity}.`,
        icon: "✅"
      }
    ]
  };
}

// ============================================================
// MAIN EXPORTED FUNCTION: getRouteDetails()
// ============================================================

export function getRouteDetails(
  rawStartCity: string,
  rawEndCity: string,
  distance: number
): RouteIntelligence {
  const startKey = normalizeCityName(rawStartCity);
  const endKey = normalizeCityName(rawEndCity);

  const startCity = cleanDisplayCity(rawStartCity);
  const endCity = cleanDisplayCity(rawEndCity);

  const estimatedHours = Math.max(1, Math.ceil(distance / 55));

  // Check explicit corridor
  const corridorKey1 = `${startKey}-${endKey}`;
  const corridorKey2 = `${endKey}-${startKey}`;
  const explicitCorridor = CORRIDOR_INTELLIGENCE[corridorKey1] || CORRIDOR_INTELLIGENCE[corridorKey2];

  const highway = explicitCorridor ? explicitCorridor.highway : inferHighway(startCity, endCity, distance);
  const roadCondition = explicitCorridor
    ? explicitCorridor.roadCondition
    : "Multi-lane national highway corridor with smooth asphalt, electronic Fastag toll plazas, and well-maintained bypass routes.";

  const tollPlazas = explicitCorridor
    ? explicitCorridor.tollPlazas
    : Math.max(1, Math.round(distance / 70));

  const tollEstimate = explicitCorridor
    ? explicitCorridor.tollEstimate
    : Math.round(distance * 1.35);

  const majorStops = explicitCorridor
    ? explicitCorridor.majorStops
    : generateTransitStops(startCity, endCity, distance);

  const foodStops = explicitCorridor
    ? explicitCorridor.foodStops
    : generateFoodStops(startCity, endCity);

  // City Intelligence Lookups
  const startIntel = CITY_INTELLIGENCE[startKey] || (localDominanceData as any)[startKey];
  const endIntel = CITY_INTELLIGENCE[endKey] || (localDominanceData as any)[endKey];

  // Pickup Localities
  let pickupLocalities: string[] = [];
  if (startIntel && Array.isArray(startIntel.localAreas) && startIntel.localAreas.length > 0) {
    pickupLocalities = startIntel.localAreas.slice(0, 12);
  } else {
    pickupLocalities = generatePickupLocalities(startCity);
  }

  // Destination Sightseeing ("Destination ke aas-paas ke locations")
  let destinationSightseeing: SightseeingSpot[] = [];
  if (endIntel && Array.isArray(endIntel.touristPlaces) && endIntel.touristPlaces.length > 0) {
    const rawPlaces = endIntel.touristPlaces as any[];
    if (typeof rawPlaces[0] === "object" && rawPlaces[0] !== null && "name" in rawPlaces[0]) {
      destinationSightseeing = (rawPlaces as SightseeingSpot[]).slice(0, 8);
    } else {
      // If strings from localDominanceData
      destinationSightseeing = rawPlaces
        .filter((t: any) => typeof t === "string" && t.trim() !== "" && t !== "-")
        .slice(0, 8)
        .map((t: string) => ({
          name: t,
          desc: `Top rated tourist attraction and sightseeing spot in and around ${endCity}.`,
          type: "Scenic Nature" as const
        }));
    }
  }

  // If destination was an airport or local area, try resolving parent city
  if (destinationSightseeing.length === 0) {
    if (endKey.includes("airport")) {
      const parentCityKey = endKey.replace(/-airport$/, "").replace(/-international-airport$/, "");
      const parentIntel = CITY_INTELLIGENCE[parentCityKey] || (localDominanceData as any)[parentCityKey];
      if (parentIntel && Array.isArray(parentIntel.touristPlaces) && parentIntel.touristPlaces.length > 0) {
        const rawPlaces = parentIntel.touristPlaces as any[];
        if (typeof rawPlaces[0] === "object" && rawPlaces[0] !== null && "name" in rawPlaces[0]) {
          destinationSightseeing = (rawPlaces as SightseeingSpot[]).slice(0, 8);
        }
      }
    }
  }

  // If destination is a local attraction or area within the start city (distance <= 50 km)
  if (
    destinationSightseeing.length === 0 &&
    distance <= 50 &&
    startIntel &&
    Array.isArray(startIntel.touristPlaces) &&
    startIntel.touristPlaces.length > 0
  ) {
    const rawPlaces = startIntel.touristPlaces as any[];
    if (typeof rawPlaces[0] === "object" && rawPlaces[0] !== null && "name" in rawPlaces[0]) {
      destinationSightseeing = (rawPlaces as SightseeingSpot[]).slice(0, 8);
    }
  }

  if (destinationSightseeing.length === 0) {
    destinationSightseeing = generateDestinationSightseeing(endCity);
  }

  // Drop Points
  let dropPoints: string[] = [];
  if (endIntel) {
    const areas = Array.isArray(endIntel.localAreas) ? endIntel.localAreas : [];
    const stations = Array.isArray(endIntel.railwayStations) ? endIntel.railwayStations : [];
    const airports = Array.isArray(endIntel.airports) ? endIntel.airports : [];

    dropPoints = [
      ...airports.slice(0, 1),
      ...stations.slice(0, 1),
      ...areas.slice(0, 4)
    ].filter(Boolean);
  }
  if (dropPoints.length === 0) {
    dropPoints = generateDropPoints(endCity);
  }

  // Travel Purposes
  const travelPurposes = generateTravelPurposes(startCity, endCity);

  // Fares calculation for FAQs
  const DRIVER_ALLOWANCE = 500;
  const sedanFare = Math.round(distance * 1.5 * 9 + DRIVER_ALLOWANCE);
  const suvFare = Math.round(distance * 1.5 * 13 + DRIVER_ALLOWANCE);
  const innovaFare = Math.round(distance * 1.5 * 16 + DRIVER_ALLOWANCE);
  const tempoFare = Math.round(distance * 1.5 * 20 + DRIVER_ALLOWANCE);

  // FAQs
  const faqs = generateFaqs(
    startCity,
    endCity,
    distance,
    estimatedHours,
    highway,
    sedanFare,
    suvFare,
    innovaFare,
    tempoFare
  );

  // Booking Info
  const bookingInfo = generateBookingInfo(startCity, endCity);

  return {
    startCity,
    endCity,
    distance,
    estimatedHours,
    highway,
    roadCondition,
    tollPlazas,
    tollEstimate,
    majorStops,
    foodStops,
    pickupLocalities,
    dropPoints,
    destinationSightseeing,
    travelPurposes,
    faqs,
    bookingInfo
  };
}
