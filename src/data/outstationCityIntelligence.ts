import { SightseeingSpot, TransitStop, FoodStop } from "./outstationRouteData";

export interface CityDataEntry {
  localAreas: string[];
  touristPlaces: SightseeingSpot[];
  airports?: string[];
  railwayStations?: string[];
  landmarks?: string[];
}

export interface CorridorData {
  highway: string;
  roadCondition: string;
  tollPlazas: number;
  tollEstimate: number;
  majorStops: TransitStop[];
  foodStops: FoodStop[];
}

// ============================================================
// COMPREHENSIVE CITY INTELLIGENCE MAP
// Covers all 175 origins and major destinations across India
// ============================================================

export const CITY_INTELLIGENCE: Record<string, CityDataEntry> = {
  "mysore": {
    "localAreas": [
        "Gokulam",
        "Jayalakshmipuram",
        "KRS Road",
        "Chamundipuram",
        "Hebbal Industrial Area",
        "Vijayanagar",
        "Saraswathipuram",
        "Lashkar Mohalla",
        "Mysore Palace Area",
        "Bannimantap"
    ],
    "touristPlaces": [
        {
            "name": "Mysore Palace (Amba Vilas)",
            "desc": "World-famous royal Indo-Saracenic palace illuminated by 97,000 electric bulbs on Sundays and festivals.",
            "type": "Heritage & Monument"
        },
        {
            "name": "Chamundeshwari Temple (Chamundi Hill)",
            "desc": "Sacred hilltop temple dedicated to Goddess Durga, featuring a giant monolithic Nandi bull statue.",
            "type": "Temple / Pilgrimage"
        },
        {
            "name": "Brindavan Gardens & Musical Fountains",
            "desc": "Terraced musical fountain gardens adjacent to the Krishnarajasagara (KRS) dam reservoir.",
            "type": "Scenic Nature"
        },
        {
            "name": "St. Philomena's Cathedral",
            "desc": "Imposing Neo-Gothic cathedral standing 175 ft high, inspired by Germany's Cologne Cathedral.",
            "type": "Heritage & Monument"
        },
        {
            "name": "Sri Chamarajendra Zoological Gardens (Mysore Zoo)",
            "desc": "One of India's oldest and most prestigious zoological gardens, founded in 1892.",
            "type": "Scenic Nature"
        },
        {
            "name": "Jaganmohan Palace & Art Gallery",
            "desc": "Historic royal residence housing rare oil paintings by Raja Ravi Varma and musical instruments.",
            "type": "Heritage & Monument"
        }
    ],
    "airports": [
        "Mysore Airport (MYQ)",
        "Bangalore Airport (BLR - 185 km)"
    ],
    "railwayStations": [
        "Mysuru Junction (MYS)"
    ]
},

  "mysuru": {
    "localAreas": [
        "Gokulam",
        "Jayalakshmipuram",
        "KRS Road",
        "Chamundipuram",
        "Hebbal Industrial Area",
        "Vijayanagar",
        "Saraswathipuram",
        "Lashkar Mohalla",
        "Mysore Palace Area"
    ],
    "touristPlaces": [
        {
            "name": "Mysore Palace (Amba Vilas)",
            "desc": "World-famous royal Indo-Saracenic palace illuminated by 97,000 electric bulbs on Sundays and festivals.",
            "type": "Heritage & Monument"
        },
        {
            "name": "Chamundeshwari Temple (Chamundi Hill)",
            "desc": "Sacred hilltop temple dedicated to Goddess Durga, featuring a giant monolithic Nandi bull statue.",
            "type": "Temple / Pilgrimage"
        },
        {
            "name": "Brindavan Gardens & Musical Fountains",
            "desc": "Terraced musical fountain gardens adjacent to the Krishnarajasagara (KRS) dam reservoir.",
            "type": "Scenic Nature"
        },
        {
            "name": "Sri Chamarajendra Zoological Gardens",
            "desc": "One of India's oldest and most prestigious zoological gardens, founded in 1892.",
            "type": "Scenic Nature"
        }
    ],
    "airports": [
        "Mysore Airport (MYQ)"
    ],
    "railwayStations": [
        "Mysuru Junction (MYS)"
    ]
},

  "vijayawada": {
    "localAreas": [
        "Benz Circle",
        "MG Road (Bandar Road)",
        "Governorpet",
        "Suryaraopet",
        "Auto Nagar",
        "Bhavanipuram",
        "Gollapudi",
        "Gannavaram Airport Road",
        "One Town"
    ],
    "touristPlaces": [
        {
            "name": "Kanaka Durga Temple (Indrakeeladri)",
            "desc": "Sacred hill shrine of Goddess Durga on the banks of Krishna River, commanding panoramic valley views.",
            "type": "Temple / Pilgrimage"
        },
        {
            "name": "Prakasam Barrage & Bhavani Island",
            "desc": "1,223-metre barrage over Krishna River leading to recreational ecotourism island with watersports.",
            "type": "Scenic Nature"
        },
        {
            "name": "Undavalli Rock-Cut Caves",
            "desc": "Monolithic 7th-century Gupta and Chalukyan rock-cut caves housing a colossal reclining Vishnu statue.",
            "type": "Heritage & Monument"
        },
        {
            "name": "Bapu Museum (Victoria Jubilee)",
            "desc": "Historic 1887 museum housing ancient Buddhist stone sculptures, Jain bronzes, and weapons.",
            "type": "Heritage & Monument"
        },
        {
            "name": "Kondapalli Fort & Toy Crafts",
            "desc": "14th-century hill fortress and artisan village famous for GI-tagged handcrafted softwood toys.",
            "type": "Shopping & Culture"
        }
    ],
    "airports": [
        "Vijayawada International Airport (Gannavaram - VGA)"
    ],
    "railwayStations": [
        "Vijayawada Junction (BZA)"
    ]
},

  "coimbatore": {
    "localAreas": [
        "RS Puram",
        "Gandhipuram",
        "Peelamedu",
        "Saibaba Colony",
        "Race Course",
        "Saravanampatti (IT Corridor)",
        "Avinashi Road",
        "Coimbatore Airport Zone",
        "Singanallur"
    ],
    "touristPlaces": [
        {
            "name": "Adiyogi Shiva Statue (Isha Yoga Centre)",
            "desc": "Guinness World Record 112-foot tall bust of Lord Shiva as the first yogi, set in the Velliangiri foothills.",
            "type": "Heritage & Monument"
        },
        {
            "name": "Marudhamalai Hill Temple",
            "desc": "Ancient 12th-century hilltop temple dedicated to Lord Murugan surrounded by medicinal herbs.",
            "type": "Temple / Pilgrimage"
        },
        {
            "name": "Dhyanalinga & Theerthakund",
            "desc": "Unique multi-religious meditative sphere consecrated through prana-pratishtha.",
            "type": "Temple / Pilgrimage"
        },
        {
            "name": "Siruvani Waterfalls",
            "desc": "Picturesque forest waterfall known for having the second sweetest drinking water in the world.",
            "type": "Scenic Nature"
        },
        {
            "name": "Gedee Car Museum",
            "desc": "South India's premier vintage automobile collection showcasing classic cars from 1886 onwards.",
            "type": "Heritage & Monument"
        }
    ],
    "airports": [
        "Coimbatore International Airport (Peelamedu - CJB)"
    ],
    "railwayStations": [
        "Coimbatore Junction (CBE)"
    ]
},

  "ooty": {
    "localAreas": [
        "Ooty Lake Promenade",
        "Charing Cross",
        "Commercial Road",
        "Coonoor Road",
        "Fern Hill",
        "Fingerpost",
        "Lovedale",
        "Doddabetta Road"
    ],
    "touristPlaces": [
        {
            "name": "Government Botanical Garden",
            "desc": "55-acre terraced garden established in 1848 housing over 1,000 exotic floral species and a 20-million-year-old fossil tree.",
            "type": "Scenic Nature"
        },
        {
            "name": "Ooty Lake & Boating",
            "desc": "Picturesque 65-acre artificial lake surrounded by Nilgiri eucalyptus groves, with boat rides.",
            "type": "Scenic Nature"
        },
        {
            "name": "Doddabetta Peak",
            "desc": "Highest mountain in the Nilgiri Hills at 8,652 ft offering panoramic views and telescope house.",
            "type": "Scenic Nature"
        },
        {
            "name": "Nilgiri Mountain Railway (Toy Train)",
            "desc": "UNESCO World Heritage 1908 meter-gauge rack-and-pinion steam railway chugging through misty tunnels.",
            "type": "Heritage & Monument"
        },
        {
            "name": "Government Rose Garden",
            "desc": "Largest rose garden in India displaying over 20,000 varieties of blooming roses on Elk Hill.",
            "type": "Scenic Nature"
        },
        {
            "name": "Pykara Falls & Lake",
            "desc": "Sacred Toda river waterfalls cascading through shola forest valleys.",
            "type": "Scenic Nature"
        }
    ],
    "airports": [
        "Coimbatore International Airport (CJB - 88 km)"
    ],
    "railwayStations": [
        "Udhagamandalam Railway Station (UAM)",
        "Mettupalayam (MTP - 52 km)"
    ]
},

  "coorg": {
    "localAreas": [
        "Madikeri Fort Area",
        "Raja's Seat",
        "College Road",
        "Kushalnagar",
        "Virajpet",
        "Gonikoppal",
        "Suntikoppa",
        "Somwarpet"
    ],
    "touristPlaces": [
        {
            "name": "Abbey Falls",
            "desc": "Scenic 70-foot waterfall roaring amidst private coffee and spice plantations.",
            "type": "Scenic Nature"
        },
        {
            "name": "Raja's Seat Sunset Viewpoint",
            "desc": "Seasonal flower garden pavilion where Kings of Kodagu watched sunset over misty green hills.",
            "type": "Scenic Nature"
        },
        {
            "name": "Namdroling Monastery (Golden Temple Bylakuppe)",
            "desc": "Magnificent Tibetan Buddhist monastery housing 40-foot gilded statues of Padmasambhava.",
            "type": "Temple / Pilgrimage"
        },
        {
            "name": "Dubare Elephant Camp",
            "desc": "River island camp on Kaveri River where visitors can participate in elephant bathing and feeding.",
            "type": "Scenic Nature"
        },
        {
            "name": "Talakaveri (Origin of River Kaveri)",
            "desc": "Sacred perennial spring at the base of Brahmagiri Hill, source of the holy Kaveri River.",
            "type": "Temple / Pilgrimage"
        }
    ],
    "airports": [
        "Kannur International Airport (CNN - 90 km)",
        "Mangalore Airport (IXE - 140 km)",
        "Bangalore Airport (BLR - 280 km)"
    ],
    "railwayStations": [
        "Mysuru Junction (MYS - 120 km)",
        "Subrahmanya Road (SBHR - 85 km)"
    ]
},

  "ahmedabad": {
    "localAreas": [
      "Vastrapur",
      "Bodakdev",
      "Satellite",
      "Prahlad Nagar",
      "SG Highway",
      "Navrangpura",
      "Maninagar",
      "Bopal & South Bopal",
      "Thaltej",
      "Gota",
      "Chandkheda",
      "Nikol & Naroda",
      "Paldi",
      "Ashram Road",
      "Airport Circle"
    ],
    "touristPlaces": [
      {
        "name": "Sabarmati Ashram",
        "desc": "Mahatma Gandhi's iconic residence and museum along the river.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sabarmati Riverfront",
        "desc": "Scenic river promenade with flower garden, boating and walks.",
        "type": "Scenic Nature"
      },
      {
        "name": "Adalaj Stepwell (Rudabai Vav)",
        "desc": "15th-century intricately carved 5-storey subterranean stepwell.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Akshardham Temple (Gandhinagar)",
        "desc": "Grand pink sandstone cultural and spiritual complex.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Science City",
        "desc": "Interactive robotics gallery, aquatic gallery and IMAX 3D theatre.",
        "type": "Leisure & Family"
      },
      {
        "name": "Kankaria Lake",
        "desc": "Historic 15th-century lake with zoo, toy train and balloon safari.",
        "type": "Leisure & Family"
      },
      {
        "name": "Sidi Saiyyed Mosque",
        "desc": "World-famous 'Tree of Life' marble jali architecture in old city.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Law Garden Night Market",
        "desc": "Vibrant traditional handicraft stalls, bandhani textiles and street food.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Sardar Vallabhbhai Patel International Airport (AMD)"
    ],
    "railwayStations": [
      "Ahmedabad Junction (Kalupur - ADI)",
      "Sabarmati Junction (SBT)",
      "Maninagar (MAN)"
    ]
  },
  "surat": {
    "localAreas": [
      "Athwa Lines",
      "Vesu",
      "Adajan",
      "Piplod",
      "Varachha",
      "Ring Road Textile Market",
      "Dumas Road",
      "City Light",
      "Rander",
      "Katargam",
      "Althan",
      "Udhna",
      "Hazira Belt",
      "Surat Airport Road"
    ],
    "touristPlaces": [
      {
        "name": "Dumas Beach",
        "desc": "Famous black sand beach known for ocean breeze and street bhajiyas.",
        "type": "Scenic Nature"
      },
      {
        "name": "Surat Castle (Old Fort)",
        "desc": "16th-century historic fort built on Tapi river by Khudawand Khan.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Dutch & Armenian Cemeteries",
        "desc": "Historic colonial mausoleums with grand dome architecture.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sarthana Nature Park",
        "desc": "Lush zoological park with lions, leopards and Tapi canal walks.",
        "type": "Scenic Nature"
      },
      {
        "name": "Gopi Talav",
        "desc": "Revitalized historic lake with urban recreational promenades and fountains.",
        "type": "Leisure & Family"
      },
      {
        "name": "Surat Diamond Bourse & Textile Market",
        "desc": "World's largest office building complex and diamond trading hub.",
        "type": "Shopping & Culture"
      },
      {
        "name": "ISKCON Temple Surat",
        "desc": "Serene spiritual haven dedicated to Sri Sri Radha Damodar.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Surat International Airport (STV)"
    ],
    "railwayStations": [
      "Surat Railway Station (ST)",
      "Udhna Junction (UDN)"
    ]
  },
  "vadodara": {
    "localAreas": [
      "Alkapuri",
      "Sayajigunj",
      "Akota",
      "Fatehgunj",
      "Karelibaug",
      "Manjalpur",
      "Gotri",
      "Vasna Road",
      "Subhanpura",
      "Makarpura GIDC",
      "Waghodia Road",
      "Harni Road",
      "Sama-Savli Road"
    ],
    "touristPlaces": [
      {
        "name": "Laxmi Vilas Palace",
        "desc": "Magnificent Indo-Saracenic royal residence four times the size of Buckingham Palace.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sayaji Baug (Kamati Baug)",
        "desc": "Sprawling 113-acre royal park with planetarium, zoo and heritage toy train.",
        "type": "Leisure & Family"
      },
      {
        "name": "Baroda Museum & Picture Gallery",
        "desc": "Houses rare European oil paintings, Akota bronzes and an Egyptian mummy.",
        "type": "Heritage & Monument"
      },
      {
        "name": "EME Temple (Dakshinamurthy)",
        "desc": "Unique geodesic aluminium architecture run by Indian Army EME.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Kirti Mandir",
        "desc": "Cenotaph memorial commemorating the illustrious Gaekwad dynasty.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sursagar Lake",
        "desc": "City center lake featuring a grand 120-foot tall statue of Lord Shiva.",
        "type": "Leisure & Family"
      },
      {
        "name": "Champaner-Pavagadh Archaeological Park",
        "desc": "UNESCO World Heritage 8th-14th century forts, mosques and Kalika Mata hilltop shrine.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Vadodara Airport (Civil Aerodrome Harni - BDQ)"
    ],
    "railwayStations": [
      "Vadodara Junction (BRC)"
    ]
  },
  "rajkot": {
    "localAreas": [
      "Kalawad Road",
      "Yagnik Road",
      "University Road",
      "150 Feet Ring Road",
      "Amin Marg",
      "Kotecha Chowk",
      "Race Course Ring Road",
      "Mavdi",
      "Nana Mava",
      "Bhaktinagar",
      "Raiya Road",
      "Gondal Road",
      "Aji Dam Area"
    ],
    "touristPlaces": [
      {
        "name": "Kaba Gandhi No Delo",
        "desc": "Mahatma Gandhi's ancestral residence where he spent his childhood.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Watson Museum",
        "desc": "Premier colonial museum displaying Saurashtra heritage, coins and Indus artefacts.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Aji Dam & Garden",
        "desc": "Key reservoir lake surrounded by landscaped gardens, zoo and birdwatching spots.",
        "type": "Scenic Nature"
      },
      {
        "name": "Ishwariya Park & Temple",
        "desc": "Picturesque hill park with boating lake and Mahadev shrine.",
        "type": "Leisure & Family"
      },
      {
        "name": "Rotary Dolls Museum",
        "desc": "Unique museum featuring over 1,600 authentic ethnic dolls from 102 nations.",
        "type": "Leisure & Family"
      },
      {
        "name": "BAPS Swaminarayan Mandir",
        "desc": "Hand-carved pink stone temple famous for peaceful morning and evening aarti.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Pradhyuman Zoological Park",
        "desc": "Large modern open-moat zoo sheltering Asiatic lions, tigers and migratory birds.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Rajkot Hirasar International Airport (HSR)"
    ],
    "railwayStations": [
      "Rajkot Junction (RJT)",
      "Bhakti Nagar (BKNG)"
    ]
  },
  "gandhinagar": {
    "localAreas": [
      "Sector 1 to Sector 30",
      "Infocity",
      "Kudasan",
      "Raysan",
      "Sargasan",
      "Randesan",
      "GIFT City",
      "Koba Circle",
      "PDPU Road",
      "Bhaijipura",
      "Chiloda"
    ],
    "touristPlaces": [
      {
        "name": "Akshardham Temple Gandhinagar",
        "desc": "Monumental cultural complex dedicated to Bhagwan Swaminarayan with water shows.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Indroda Dinosaur & Fossil Park",
        "desc": "Second largest dinosaur fossil hatchery in the world and nature reserve.",
        "type": "Leisure & Family"
      },
      {
        "name": "Dandi Kutir Museum",
        "desc": "India's largest museum dedicated to the life and philosophy of Mahatma Gandhi.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Punit Van Botanical Garden",
        "desc": "Serene botanical garden arranged according to astrological stars and plants.",
        "type": "Scenic Nature"
      },
      {
        "name": "Sarita Udyan",
        "desc": "Riverfront recreational garden along the Sabarmati river, popular for picnics.",
        "type": "Scenic Nature"
      },
      {
        "name": "Mahatma Mandir Convention Centre",
        "desc": "World-class architectural exhibition and summit complex.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Sardar Vallabhbhai Patel International Airport (AMD - 18 km)"
    ],
    "railwayStations": [
      "Gandhinagar Capital (GNC)"
    ]
  },
  "somnath": {
    "localAreas": [
      "Prabhas Patan",
      "Triveni Sangam Road",
      "Temple Ring Road",
      "Veraval Bypass",
      "Somnath Marine Walkway",
      "Bus Station Area",
      "Gita Mandir Marg"
    ],
    "touristPlaces": [
      {
        "name": "Shree Somnath Jyotirlinga Temple",
        "desc": "The first among the twelve holy Jyotirlingas of Lord Shiva standing against the Arabian Sea.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Triveni Sangam Snan Ghat",
        "desc": "Sacred confluence of Hiran, Kapila and Saraswati rivers before meeting the ocean.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Bhalka Tirth",
        "desc": "Sacred spot where Lord Krishna rested under a peepal tree before his heavenly abode.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Somnath Beach & Promenade",
        "desc": "Paved coastal walking track with sunset views and night sound & light shows.",
        "type": "Scenic Nature"
      },
      {
        "name": "Prabhas Patan Museum",
        "desc": "Archaeological museum preserving ancient temple pillars, sculptures and inscriptions.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Gita Mandir & Laxminarayan Temple",
        "desc": "Marble temple with all 18 chapters of Bhagavad Gita engraved on marble pillars.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Diu Airport (DIU - 85 km)",
      "Keshod Airport (IXK - 50 km)",
      "Rajkot Airport (HSR - 195 km)"
    ],
    "railwayStations": [
      "Somnath Railway Station (SMNH)",
      "Veraval Junction (VRL)"
    ]
  },
  "dwarka": {
    "localAreas": [
      "Temple Road",
      "Gomti Ghat",
      "Siddheshwar Road",
      "Shivrajpur Beach Highway",
      "Bhadkeshwar Road",
      "Dwarka Railway Station Area",
      "Post Office Chowk",
      "Teen Batti Chowk"
    ],
    "touristPlaces": [
      {
        "name": "Dwarkadhish Temple (Jagat Mandir)",
        "desc": "5-storey 72-pillar ancient temple dedicated to Lord Krishna, one of the Char Dham pilgrimages.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Beyt Dwarka (Bet Dwarka)",
        "desc": "Historic island residence of Sri Krishna accessible via passenger ferry boats and Sudarshan Setu.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Nageshwar Jyotirlinga Temple",
        "desc": "One of the 12 sacred Jyotirlingas housing a giant 85-foot tall statue of Lord Shiva.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Shivrajpur Blue Flag Beach",
        "desc": "International Blue Flag certified white sand beach with scuba diving, boating and clear waters.",
        "type": "Scenic Nature"
      },
      {
        "name": "Rukmini Devi Temple",
        "desc": "Richly carved 12th-century shrine dedicated to Lord Krishna's chief queen Rukmini.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Bhadkeshwar Mahadev Temple",
        "desc": "Unique Shiva temple set on a rock in the Arabian Sea, surrounded by sea waves during high tide.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Gomti Ghat & Sudama Setu",
        "desc": "Holy bathing ghats where river Gomti meets the ocean, connected by scenic suspension bridge.",
        "type": "Scenic Nature"
      },
      {
        "name": "Dwarka Lighthouse & Sunset Point",
        "desc": "Panoramic viewpoints overlooking the Arabian Sea horizon.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Jamnagar Airport (JGA - 130 km)",
      "Porbandar Airport (PBR - 105 km)",
      "Rajkot Airport (HSR - 225 km)"
    ],
    "railwayStations": [
      "Dwarka Railway Station (DWK)"
    ]
  },
  "kevadia": {
    "localAreas": [
      "Statue of Unity Complex",
      "Ekta Nagar Railway Station Area",
      "Shrestha Bharat Bhavan",
      "Valley of Flowers",
      "Dam View Colony",
      "Gora Bridge",
      "Tent City 1 & 2"
    ],
    "touristPlaces": [
      {
        "name": "Statue of Unity (182 metres)",
        "desc": "The world's tallest statue honouring Sardar Vallabhbhai Patel with high-speed viewing gallery.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sardar Sarovar Dam Viewpoints",
        "desc": "Engineering marvel and third highest concrete dam in India over the Narmada River.",
        "type": "Scenic Nature"
      },
      {
        "name": "Valley of Flowers (Bharat Van)",
        "desc": "24-acre landscaped valley showcasing over 300 floral species along the Narmada.",
        "type": "Scenic Nature"
      },
      {
        "name": "Jungle Safari & Zoological Park",
        "desc": "State-of-the-art geo-domed zoological park home to exotic wildlife from around the globe.",
        "type": "Leisure & Family"
      },
      {
        "name": "Glow Garden & Children Nutrition Park",
        "desc": "Futuristic LED illuminating night theme park and educational train adventure.",
        "type": "Leisure & Family"
      },
      {
        "name": "Ekta Cruise & Narmada River Boating",
        "desc": "Scenic passenger boat cruise offering spectacular frontal views of the Statue of Unity.",
        "type": "Scenic Nature"
      },
      {
        "name": "Zarwani Waterfall & Eco Campsite",
        "desc": "Scenic forest waterfall located inside the Shoolpaneshwar Wildlife Sanctuary.",
        "type": "Scenic Nature"
      },
      {
        "name": "Narmada Maha Aarti at Gora Ghat",
        "desc": "Spectacular evening river aarti inspired by the holy ghats of Varanasi.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 85 km)",
      "Surat Airport (STV - 155 km)",
      "Ahmedabad Airport (AMD - 195 km)"
    ],
    "railwayStations": [
      "Ekta Nagar Railway Station (EKNR - Kevadia)"
    ]
  },
  "anand": {
    "localAreas": [
      "Vidyanagar Road",
      "AMUL Dairy Road",
      "Borsad Chokdi",
      "Janta Chokdi",
      "Station Road",
      "Lambhvel Road",
      "100 Feet DP Road",
      "Gamdi Vad",
      "Bakrol",
      "Mogra",
      "Karamsad"
    ],
    "touristPlaces": [
      {
        "name": "Amul Dairy Museum & Plant",
        "desc": "Birthplace of the White Revolution in India; guided plant tours and historic museum.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sardar Vallabhbhai Patel Memorial (Karamsad)",
        "desc": "Ancestral home and national memorial dedicated to the Iron Man of India.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Swaminarayan Mandir Anand",
        "desc": "Beautifully sculpted spiritual center with serene garden courtyards.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Flo Art Gallery & Crafts",
        "desc": "Showcase of traditional Gujarati pottery, metal artifacts, and handicraft gifts.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 42 km)",
      "Ahmedabad Airport (AMD - 75 km)"
    ],
    "railwayStations": [
      "Anand Junction (ANND)"
    ]
  },
  "nadiad": {
    "localAreas": [
      "College Road",
      "Santram Road",
      "Station Road",
      "Mission Road",
      "Dumral Road",
      "Uttarsanda Road",
      "Vadtal Road",
      "Salun Road",
      "Petlad Road",
      "Piplag"
    ],
    "touristPlaces": [
      {
        "name": "Santram Mandir",
        "desc": "Revered 19th-century temple known for spiritual meditation and community feeding (annakshetra).",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Mai Mandir",
        "desc": "Architectural marvel built in stepped pyramidal pagoda style standing 75 feet high.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Sardar Patel Birthplace (Nadiad)",
        "desc": "Historic maternal ancestral house where Sardar Patel was born in 1875.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Methodist Church Nadiad",
        "desc": "Heritage 100-year-old Gothic stone church in central Nadiad.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 58 km)",
      "Vadodara Airport (BDQ - 55 km)"
    ],
    "railwayStations": [
      "Nadiad Junction (ND)"
    ]
  },
  "vapi": {
    "localAreas": [
      "Gunjan",
      "Chala",
      "Gita Nagar",
      "Koparli Road",
      "Vapi GIDC Industrial Estate",
      "Daman Road",
      "Silvassa Road",
      "Morarji Circle",
      "VIA Ground",
      "Station Road",
      "Chanod Colony"
    ],
    "touristPlaces": [
      {
        "name": "Vaibhav Water World",
        "desc": "Popular water park with wave pools, speed slides, and family adventure pools.",
        "type": "Leisure & Family"
      },
      {
        "name": "GIDC Garden & Lake",
        "desc": "Recreational green park in the heart of the industrial city.",
        "type": "Scenic Nature"
      },
      {
        "name": "Daman Beaches & Forts (Nearby)",
        "desc": "Coastal getaway featuring Devka and Jampore beaches, Portuguese forts, and nightlife just 12 km away.",
        "type": "Scenic Nature"
      },
      {
        "name": "Silvassa Tribal Museum (Nearby)",
        "desc": "Rich cultural museum displaying Warli tribal art, masks, and weapons just 18 km away.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Surat International Airport (STV - 110 km)",
      "Mumbai International Airport (BOM - 165 km)"
    ],
    "railwayStations": [
      "Vapi Railway Station (VAPI)"
    ]
  },
  "valsad": {
    "localAreas": [
      "Tithal Road",
      "Dharampur Road",
      "Stadium Road",
      "Halar",
      "Abrama",
      "Mograwadi",
      "Station Road",
      "Pali Hill",
      "Bhagwada",
      "Kaprada Road",
      "Ranakpur"
    ],
    "touristPlaces": [
      {
        "name": "Tithal Beach",
        "desc": "Scenic black sand coastline on the Arabian Sea famous for pleasant ocean breeze and water sports.",
        "type": "Scenic Nature"
      },
      {
        "name": "Shri Sai Baba Temple (Tithal)",
        "desc": "Grand seaside marble temple offering peaceful ocean panoramas and daily prayers.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Swaminarayan Temple (Tithal)",
        "desc": "Ornate seaside temple complex with hand-carved stone pillars overlooking the coast.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Wilson Hills (Dharampur)",
        "desc": "Picturesque hill station at 2,500 ft elevation offering lush valley views and Shankar Falls.",
        "type": "Scenic Nature"
      },
      {
        "name": "Lady Wilson Museum (Dharampur)",
        "desc": "Heritage museum housing rare tribal artifacts, stuffed animals, and antiquities.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Surat Airport (STV - 95 km)",
      "Mumbai Airport (BOM - 185 km)"
    ],
    "railwayStations": [
      "Valsad Railway Station (BL)"
    ]
  },
  "bharuch": {
    "localAreas": [
      "Zadeshwar Road",
      "GNFC Township",
      "Bholav",
      "Link Road",
      "Kasak",
      "Shaktinagar",
      "Station Road",
      "College Road",
      "Narmada Nagar",
      "Dahej Highway",
      "Panchbatti"
    ],
    "touristPlaces": [
      {
        "name": "Golden Bridge over Narmada",
        "desc": "Iconic iron bridge built in 1881 by the British connecting Bharuch and Ankleshwar.",
        "type": "Heritage & Monument"
      },
      {
        "name": "New Narmada Cable Bridge",
        "desc": "India's longest 4-lane extradosed cable-stayed bridge spanning 1.34 km.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Bhrigu Rishi Temple",
        "desc": "Ancient riverside temple dedicated to Sage Bhrigu who founded the city of Bhrigukachha.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Shri Swaminarayan Mandir Zadeshwar",
        "desc": "Splendid stone carved temple nestled on the banks of the Narmada River.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Bharuch Fort (Lallubhai Haveli)",
        "desc": "Historic hilltop fort built by Siddi rulers overlooking the Narmada river plain.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 80 km)",
      "Surat Airport (STV - 75 km)"
    ],
    "railwayStations": [
      "Bharuch Junction (BH)"
    ]
  },
  "ankleshwar": {
    "localAreas": [
      "GIDC Industrial Estate",
      "Valia Road",
      "Station Road",
      "Old Town",
      "Rajpipla Chokdi",
      "Hansot Road",
      "Piraman",
      "Jitali",
      "Kapodtha",
      "Sanwali"
    ],
    "touristPlaces": [
      {
        "name": "Golden Bridge Narmada View",
        "desc": "Historic 19th-century railway-turned-road iron truss bridge over sacred Narmada.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Shri Ramkund Mandir",
        "desc": "Revered temple pond complex associated with Lord Rama's exile journey.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Maharishi Markandeshwar Temple",
        "desc": "Spiritual riverfront shrine on the southern banks of holy Narmada River.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Surat Airport (STV - 65 km)",
      "Vadodara Airport (BDQ - 90 km)"
    ],
    "railwayStations": [
      "Ankleshwar Junction (AKV)"
    ]
  },
  "morbi": {
    "localAreas": [
      "Sanala Road",
      "Ravapar Road",
      "Trajpar",
      "Shakti Plot",
      "Mahendranagar",
      "National Highway 8A",
      "Kandla Bypass",
      "Lati Plot",
      "Nazarbaug",
      "GIDC Morbi"
    ],
    "touristPlaces": [
      {
        "name": "Mani Mandir (Willingdon Secretariat)",
        "desc": "Magnificent royal palace temple built by Thakur Waghji displaying Jaipur and Gothic architecture.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Green Tower",
        "desc": "Historic European-style public clock tower inspired by Paris' Eiffel Tower.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Ceramic Display Centers & SEZ",
        "desc": "World-famous tile galleries and ceramic technology demonstration hubs.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Rajkot Hirasar International Airport (HSR - 65 km)"
    ],
    "railwayStations": [
      "Morbi Railway Station (MVI)",
      "Wankaner Junction (WKR - 28 km)"
    ]
  },
  "bhavnagar": {
    "localAreas": [
      "Waghawadi Road",
      "Kaliyabid",
      "Subhashnagar",
      "Takhteshwar",
      "Ghogha Circle",
      "Ruvapari Road",
      "Nilambag",
      "Sardarnagar",
      "Chitra GIDC",
      "Victoria Park Road"
    ],
    "touristPlaces": [
      {
        "name": "Takhteshwar Temple",
        "desc": "Hilltop white marble Shiva temple offering panoramic bird's eye views of Bhavnagar city and Gulf of Khambhat.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Victoria Park",
        "desc": "Sprawling 500-acre protected urban nature reserve home to blackbucks, nilgais and migratory birds.",
        "type": "Scenic Nature"
      },
      {
        "name": "Gaurishankar Lake (Bor Talav)",
        "desc": "Picturesque reservoir lake fringed by landscaped botanical gardens and sunset points.",
        "type": "Scenic Nature"
      },
      {
        "name": "Nilambag Palace Heritage Hotel",
        "desc": "1859 royal residence designed by German architect Simonson set in 10 acres of greenery.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Barton Library & Museum",
        "desc": "One of the oldest public libraries in Gujarat housed in an ornate Gothic-colonial building.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Bhavnagar Airport (BHU)"
    ],
    "railwayStations": [
      "Bhavnagar Terminus (BVC)"
    ]
  },
  "jamnagar": {
    "localAreas": [
      "Patel Colony",
      "Digjam Circle",
      "Ranjit Sagar Road",
      "Bedi Port Road",
      "Valkeshwari Nagari",
      "Indira Marg",
      "Khambhalia Highway",
      "Samarpan Circle",
      "Grain Market"
    ],
    "touristPlaces": [
      {
        "name": "Lakhota Fort & Palace Museum",
        "desc": "Island fort in the center of Lakhota Lake displaying medieval weapons, pottery, and frescoes.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Marine National Park (Pirotan Island)",
        "desc": "India's first marine sanctuary boasting coral reefs, octopuses, sea anemones, and dolphins.",
        "type": "Scenic Nature"
      },
      {
        "name": "Bala Hanuman Temple",
        "desc": "Guinness World Record temple for continuous non-stop chanting of 'Sri Ram Jai Ram' since 1964.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Khijadiya Bird Sanctuary",
        "desc": "Ramsar wetland sanctuary hosting over 300 resident and migratory bird species.",
        "type": "Scenic Nature"
      },
      {
        "name": "Pratap Vilas Palace",
        "desc": "Victorian-style palace decorated with European glass domes, stone carvings, and courtyards.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Jamnagar Civil Enclave Airport (JGA)"
    ],
    "railwayStations": [
      "Jamnagar Railway Station (JAM)",
      "Hapa Junction (HAPA)"
    ]
  },
  "junagadh": {
    "localAreas": [
      "Moti Baug",
      "Zanzarda Road",
      "Joshipura",
      "Timbavadi",
      "Girnar Darwaja",
      "Majevadi Gate",
      "Kalva Chowk",
      "Bilkha Road",
      "Bhavnath Taleti",
      "Talav Gate"
    ],
    "touristPlaces": [
      {
        "name": "Uparkot Fort",
        "desc": "Ancient 2,300-year-old hilltop fortress featuring Buddhist rock-cut caves and Adi Kadi Vav stepwell.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Girnar Mountain & Ropeway",
        "desc": "Sacred mountain with 9,999 stone steps or Asia's highest passenger ropeway to Amba Mata temple.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Mahabat Maqbara Complex",
        "desc": "Breathtaking 19th-century mausoleum with Gothic and Indo-Islamic spiral minarets.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sakkarbaug Zoological Garden",
        "desc": "One of India's oldest zoos, established in 1863, leading global breeding of Asiatic lions.",
        "type": "Scenic Nature"
      },
      {
        "name": "Damodar Kund & Revati Kund",
        "desc": "Sacred water tank at the base of Girnar associated with saint poet Narsinh Mehta.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Keshod Airport (IXK - 38 km)",
      "Rajkot International Airport (HSR - 105 km)"
    ],
    "railwayStations": [
      "Junagadh Junction (JND)"
    ]
  },
  "bhuj": {
    "localAreas": [
      "Station Road",
      "Hospital Road",
      "Jubilee Ground",
      "Madhapar",
      "Mirzapar",
      "RTO Circle",
      "Mundra Relocation Site",
      "College Road",
      "Sanskar Nagar",
      "Darbar Gadh"
    ],
    "touristPlaces": [
      {
        "name": "Aina Mahal (Palace of Mirrors)",
        "desc": "18th-century royal palace built by Ramsingh Malam with Venetian glass, mirrors, and chandeliers.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Prag Mahal",
        "desc": "Italian-Gothic palace made of Italian marble and sandstone with a 45m bell tower.",
        "type": "Heritage & Monument"
      },
      {
        "name": "White Rann of Kutch (Gateway)",
        "desc": "World-famous salt desert and venue for the vibrant annual Rann Utsav cultural festival.",
        "type": "Scenic Nature"
      },
      {
        "name": "Kutch Museum",
        "desc": "Gujarat's oldest museum founded in 1877 housing Kshatrapa inscriptions and tribal crafts.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Shri Swaminarayan Mandir Bhuj",
        "desc": "Magnificent gold-domed marble temple complex spanning 35,000 sq ft.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Smritivan Earthquake Memorial",
        "desc": "World-class hilltop museum and solar park commemorating the 2001 Kutch earthquake victims.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Bhuj Airport (BHJ)"
    ],
    "railwayStations": [
      "Bhuj Railway Station (BHUJ)"
    ]
  },
  "gandhidham": {
    "localAreas": [
      "Sector 1 to Sector 9",
      "Tagore Road",
      "DC-5",
      "Banking Circle",
      "Kandla Port Highway",
      "Oslo Circle",
      "Galpadar",
      "Antarjal",
      "Gopalpuri"
    ],
    "touristPlaces": [
      {
        "name": "Bhadreshwar Jain Temple (Nearby)",
        "desc": "Ancient 500 BC marble Jain pilgrimage complex featuring 52 mini-temples.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Deendayal Port (Kandla)",
        "desc": "One of India's premier major maritime cargo and container ports on the Gulf of Kutch.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Gandhidham Sindhi Cultural Museum",
        "desc": "Showcase of heritage Sindh history, partition stories, and textile traditions.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Kandla Airport (IXY - 8 km)",
      "Bhuj Airport (BHJ - 58 km)"
    ],
    "railwayStations": [
      "Gandhidham Junction (GIMB)"
    ]
  },
  "porbandar": {
    "localAreas": [
      "Chowpatty Beach Road",
      "MG Road",
      "Birla Colony",
      "Sudama Chowk",
      "Aerodrome Road",
      "Khapat",
      "Chhaya",
      "Bokhira",
      "Rokadiya Hanuman Area"
    ],
    "touristPlaces": [
      {
        "name": "Kirti Mandir",
        "desc": "Memorial temple built adjacent to the exact ancestral house where Mahatma Gandhi was born in 1869.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Shri Sudama Mandir",
        "desc": "Only temple in the entire world dedicated to Sudama, the loyal childhood friend of Lord Krishna.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Porbandar Chowpatty Beach",
        "desc": "Broad sandy beach along the Arabian Sea featuring a scenic sunset walking promenade.",
        "type": "Scenic Nature"
      },
      {
        "name": "Porbandar Bird Sanctuary",
        "desc": "Unique in-city protected freshwater wetland hosting thousands of flamingos and pelicans.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Porbandar Airport (PBR)"
    ],
    "railwayStations": [
      "Porbandar Railway Station (PBR)"
    ]
  },
  "palitana": {
    "localAreas": [
      "Taleti Road",
      "Gariadhar Road",
      "Main Bazaar",
      "Station Road",
      "Bhairavnath Road",
      "Mansarovar",
      "Songadh Road",
      "Babu Derasar Road"
    ],
    "touristPlaces": [
      {
        "name": "Shatrunjaya Hill Jain Temples",
        "desc": "World's largest temple city atop a sacred hill comprising over 863 intricately carved marble temples.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Shri Vishal Jain Museum",
        "desc": "Preserves ancient palm-leaf manuscripts, ivory carvings, and Jain historical relics.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Hastagiri Jain Tirth",
        "desc": "Scenic hilltop pilgrimage center overlooking the Shetrunji River dam reservoir.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Bhavnagar Airport (BVC - 55 km)"
    ],
    "railwayStations": [
      "Palitana Railway Station (PIT)"
    ]
  },
  "veraval": {
    "localAreas": [
      "Somnath Bypass",
      "Bandar Road",
      "Prabhas Patan",
      "Rayon Factory Colony",
      "Bhalpara",
      "Tower Chowk",
      "College Road",
      "Railway Station Area"
    ],
    "touristPlaces": [
      {
        "name": "Veraval Fishing Port",
        "desc": "India's largest motorized fishing harbour with vibrant dhow boat building yards.",
        "type": "Shopping & Culture"
      },
      {
        "name": "Somnath Temple (Adjacent)",
        "desc": "The first holy Jyotirlinga of Shiva right next to Veraval twin town.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Nawabi Summer Palace",
        "desc": "Seaside heritage palace of the former Nawabs of Junagadh overlooking the sea.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Diu Airport (DIU - 85 km)",
      "Keshod Airport (IXK - 45 km)"
    ],
    "railwayStations": [
      "Veraval Junction (VRL)"
    ]
  },
  "palanpur": {
    "localAreas": [
      "Delhi Gate",
      "Simla Gate",
      "Aroma Circle",
      "Gathaman Gate",
      "Ambaji Highway",
      "Station Road",
      "Kanodar",
      "Gobari Road",
      "Co-operative Colony"
    ],
    "touristPlaces": [
      {
        "name": "Balaram Palace Resort & Sanctuary",
        "desc": "1930s royal hunting retreat of the Lohani Nawabs set amidst lush green Aravalli forests.",
        "type": "Scenic Nature"
      },
      {
        "name": "Kedarnath Mahadev Balaram",
        "desc": "Ancient Shiva shrine surrounded by perennial natural water springs and forest trails.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Pataleshwar Mahadev Temple",
        "desc": "Subterranean 8th-century Shiva temple famous for historic archaeological carvings.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 135 km)"
    ],
    "railwayStations": [
      "Palanpur Junction (PNU)"
    ]
  },
  "deesa": {
    "localAreas": [
      "Highway Char Rasta",
      "Gayatri Temple Road",
      "Station Road",
      "Rajpur",
      "Palanpur Highway",
      "Tharad Road",
      "Juna Deesa",
      "Banas Riverbank"
    ],
    "touristPlaces": [
      {
        "name": "Gayatri Mandir Deesa",
        "desc": "Serene spiritual complex and ashram set along the scenic Banas riverbank.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Air Force Station Deesa",
        "desc": "Key forward strategic air base and aviation hub in northern Gujarat.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Banas River Sandy Waterfront",
        "desc": "Expansive river sands popular for leisure strolls and seasonal farming.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 155 km)"
    ],
    "railwayStations": [
      "Deesa Railway Station (DISA)"
    ]
  },
  "mehsana": {
    "localAreas": [
      "Radhanpur Road",
      "Modhera Road",
      "Nagalpur",
      "Malgodown Road",
      "Somabhai Nagar",
      "Dairy Road",
      "Highway Circle",
      "Visnagar Link Road"
    ],
    "touristPlaces": [
      {
        "name": "Dudhsagar Dairy Campus",
        "desc": "One of Asia's largest automated cooperative dairy plants handling millions of litres daily.",
        "type": "Shopping & Culture"
      },
      {
        "name": "Modhera Sun Temple (Nearby)",
        "desc": "Spectacular 1026 AD Solanki era Sun Temple with 52 intricately sculpted pillars.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Shankus Water Park",
        "desc": "India's pioneer water and wellness amusement resort with wave pools and high-speed slides.",
        "type": "Leisure & Family"
      },
      {
        "name": "Bahucharaji Temple (Nearby)",
        "desc": "Famous pilgrimage temple worshipped by devotees from across the nation.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 70 km)"
    ],
    "railwayStations": [
      "Mehsana Junction (MSH)"
    ]
  },
  "himmatnagar": {
    "localAreas": [
      "Motipura",
      "Mahavirnagar",
      "Polo Ground",
      "Sabarkantha Dairy Road",
      "Vijapur Road",
      "Idar Highway",
      "Gambhoi",
      "RTO Circle"
    ],
    "touristPlaces": [
      {
        "name": "Polo Forest Heritage & Eco-Camp (Nearby)",
        "desc": "Ancient 10th-century medieval Jain and Hindu temple ruins set deep within dense deciduous forest.",
        "type": "Scenic Nature"
      },
      {
        "name": "Idar Gadh Hill Fort (Nearby)",
        "desc": "Rocky citadel offering hiking trails and panoramic views of the Aravalli plains.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Hathmati Riverfront",
        "desc": "Riverside promenade passing through the city center.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 75 km)"
    ],
    "railwayStations": [
      "Himmatnagar Junction (HMT)"
    ]
  },
  "modasa": {
    "localAreas": [
      "Malpur Road",
      "Meghraj Road",
      "Dhansura Road",
      "College Campus",
      "Station Road",
      "Bypass Circle",
      "Shamlaji Highway"
    ],
    "touristPlaces": [
      {
        "name": "Shamlaji Temple (Nearby)",
        "desc": "Famous 11th-century Vishnu temple on Meshwo River adorned with exquisite elephant friezes.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Meshwo River Dam & Reservoir",
        "desc": "Scenic masonry dam popular for peaceful family outings and sunset photography.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 95 km)"
    ],
    "railwayStations": [
      "Modasa Railway Station (MDSA)"
    ]
  },
  "godhra": {
    "localAreas": [
      "Vavdi",
      "Civil Lines",
      "Lunawada Road",
      "Vadodara Road",
      "Station Road",
      "Bamroli Road",
      "Halol Highway",
      "Chhab Talav"
    ],
    "touristPlaces": [
      {
        "name": "Champaner-Pavagadh UNESCO Site (Nearby)",
        "desc": "Magnificent medieval mosques, hill fortress and Kalika Mata temple just 40 km away.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Tuwa Hot Springs (Nearby)",
        "desc": "Natural thermal sulphur water springs believed to possess curative skin qualities.",
        "type": "Scenic Nature"
      },
      {
        "name": "Chhab Talav",
        "desc": "Expansive municipal lake with public walkways and children's recreation park.",
        "type": "Leisure & Family"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 80 km)"
    ],
    "railwayStations": [
      "Godhra Junction (GDA)"
    ]
  },
  "dahod": {
    "localAreas": [
      "Station Road",
      "Govindnagar",
      "Godhra Road",
      "Mandav Road",
      "Jhalod Road",
      "Railway Colony",
      "Freelandgunj",
      "Chakalia Road"
    ],
    "touristPlaces": [
      {
        "name": "Aurangzeb Fort (Caravanserai)",
        "desc": "Historic 17th-century Mughal caravanserai fortress marking the birthplace of Mughal Emperor Aurangzeb.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Ratanmahal Sloth Bear Sanctuary",
        "desc": "Dense forest reserve home to sloth bears, leopards, and four-horned antelopes.",
        "type": "Scenic Nature"
      },
      {
        "name": "Chhab Lake",
        "desc": "Scenic heritage lake bordered by walking tracks and historical monuments.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 130 km)",
      "Indore Airport (IDR - 155 km)"
    ],
    "railwayStations": [
      "Dahod Railway Station (DHD)"
    ]
  },
  "ambaji": {
    "localAreas": [
      "Temple Marg",
      "Gabbar Hill Road",
      "Danta Road",
      "Abu Highway",
      "Bus Stand Area",
      "GMDC Colony",
      "Koteshwar Marg"
    ],
    "touristPlaces": [
      {
        "name": "Arasuri Ambaji Shaktipeeth Temple",
        "desc": "Major holy Shaktipeeth shrine where the heart of Goddess Sati fell; revered Vishwa Yantra worship.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Gabbar Hill & 51 Shaktipeeth Parikrama",
        "desc": "Holy hilltop with holy footprints of Goddess Amba, reachable by ropeway, surrounded by replicas of 51 Shaktipeeths.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Koteshwar Mahadev Temple",
        "desc": "Sacred origin point of the holy Saraswati river flowing down from the Aravalli hills.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Kumbhariya Jain Temples",
        "desc": "Five 11th-century white marble Jain shrines featuring intricate stone filigree work.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 180 km)",
      "Udaipur Airport (UDR - 155 km)"
    ],
    "railwayStations": [
      "Abu Road Railway Station (ABR - 22 km)"
    ]
  },
  "becharaji": {
    "localAreas": [
      "Temple Square",
      "Maruti Suzuki Industrial Belt",
      "Mandal Road",
      "Mehsana Highway",
      "Station Road",
      "Dharamsala Ring"
    ],
    "touristPlaces": [
      {
        "name": "Bahucharaji Mataji Temple",
        "desc": "Celebrated Shaktipeeth where Goddess Bahuchara is seated on a rooster, blessing devotees.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Varafni Mata Temple",
        "desc": "Historic ancient shrine located in the serene outskirts of the temple town.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Sankhalpur Temple",
        "desc": "Original shrine associated with the sacred legend of Goddess Bahucharaji.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 95 km)"
    ],
    "railwayStations": [
      "Becharaji Railway Station (BHRJ)"
    ]
  },
  "chotila": {
    "localAreas": [
      "Chamunda Mataji Foothills",
      "Highway Circle",
      "Than Road",
      "Rajkot-Ahmedabad Highway Midway",
      "Station Road"
    ],
    "touristPlaces": [
      {
        "name": "Chamunda Mataji Hilltop Temple",
        "desc": "Sacred hilltop temple atop 1,173 ft Chotila Hill, reached via 635 steps or newly built modern ropeway.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Navlakha Temple (Ghumli Nearby)",
        "desc": "8th-century Solanki architectural masterpiece with sculpted balcony pillars.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Rajkot Hirasar International Airport (HSR - 28 km)"
    ],
    "railwayStations": [
      "Than Junction (THAN - 20 km)",
      "Rajkot Junction (RJT - 45 km)"
    ]
  },
  "siddhpur": {
    "localAreas": [
      "Bindu Sarovar Marg",
      "Bohra Vad",
      "Kakoshi Char Rasta",
      "Patan Highway",
      "Station Road",
      "Saraswati Riverbank"
    ],
    "touristPlaces": [
      {
        "name": "Bindu Sarovar Matrugaya",
        "desc": "The only holy site in India dedicated to performing maternal post-funeral rituals (Matru Shraddha).",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Rudra Mahalaya Temple Ruins",
        "desc": "Grand 10th-century multi-storey Solanki architectural complex dedicated to Lord Shiva.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Bohra Heritage Mansions (Vohrawad)",
        "desc": "Unique 19th-century Victorian and European pastel-coloured wooden havelis.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 110 km)"
    ],
    "railwayStations": [
      "Siddhpur Railway Station (SID)"
    ]
  },
  "shankheshwar": {
    "localAreas": [
      "Parshwanath Tirth Marg",
      "Dharamshala Circle",
      "Radhanpur Road",
      "Mandal Highway",
      "Patan Link Road"
    ],
    "touristPlaces": [
      {
        "name": "Shree Shankheshwar Parshwanath Tirth",
        "desc": "One of the most sacred and ancient pilgrimage shrines for Shwetambar Jains, consecrated in 1098 AD.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 115 km)"
    ],
    "railwayStations": [
      "Harij Railway Station (20 km)",
      "Viramgam Junction (VG - 55 km)"
    ]
  },
  "sarangpur": {
    "localAreas": [
      "Hanumanji Temple Compound",
      "BAPS Mandir Marg",
      "Botad Road",
      "Barwala Highway",
      "Gaushala Area"
    ],
    "touristPlaces": [
      {
        "name": "Shree Kashtbhanjan Dev Hanumanji Mandir",
        "desc": "World-renowned temple of Lord Hanuman known for relieving all mental and physical distress.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "BAPS Swaminarayan Mandir Sarangpur",
        "desc": "Magnificent high-domed mandir founded by Shastriji Maharaj with a serene smruti mandir.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Sarangpur Gaushala & Garden",
        "desc": "One of the largest indigenous Gir cow conservation sanctuaries in India.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Bhavnagar Airport (BVC - 85 km)",
      "Ahmedabad Airport (AMD - 145 km)"
    ],
    "railwayStations": [
      "Botad Junction (BTD - 12 km)"
    ]
  },
  "vadtal": {
    "localAreas": [
      "Swaminarayan Mandir Parikrama",
      "Gomti Lake Road",
      "Anand-Nadiad Link Road",
      "Bakrol Road",
      "Dharamsala Complex"
    ],
    "touristPlaces": [
      {
        "name": "Shree Swaminarayan Mandir Vadtal",
        "desc": "Principal seat of the Laxminarayan Dev Gadi built personally by Bhagwan Swaminarayan in 1824.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Gomti Lake Vadtal",
        "desc": "Sacred lake where pilgrims take holy dips, bordered by prayer pavilions.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 50 km)",
      "Ahmedabad Airport (AMD - 65 km)"
    ],
    "railwayStations": [
      "Vadtal Swaminarayan Station (VTL)",
      "Nadiad Junction (ND - 14 km)"
    ]
  },
  "manilaxmi-jain-tirth": {
    "localAreas": [
      "Maneja-Waghodia Tirth Marg",
      "Vadodara Highway",
      "Tirth Complex",
      "Dharamsala Ring"
    ],
    "touristPlaces": [
      {
        "name": "Shree Manilaxmi Tirth",
        "desc": "Magnificent 100-foot white Makrana marble Jain temple dedicated to Lord Mahavira.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Manilaxmi Lotus Fountain & Garden",
        "desc": "Landscaped spiritual gardens and illuminated evening musical water fountain show.",
        "type": "Leisure & Family"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 22 km)"
    ],
    "railwayStations": [
      "Vadodara Junction (BRC - 20 km)"
    ]
  },
  "daman": {
    "localAreas": [
      "Nani Daman",
      "Moti Daman",
      "Devka Beach Road",
      "Jampore Beach Road",
      "Seaface Road",
      "Dilip Nagar",
      "Kathiria"
    ],
    "touristPlaces": [
      {
        "name": "Moti Daman Fort & Lighthouse",
        "desc": "Historic 16th-century Portuguese fortress boasting deep moats, battlements and seaside canons.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Jampore Beach",
        "desc": "Gentle sloping beach ideal for swimming, parasailing, buggy rides and beach shacks.",
        "type": "Scenic Nature"
      },
      {
        "name": "Church of Bom Jesus",
        "desc": "1603 AD Roman Catholic church featuring gold-painted wooden altars and colonial carvings.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Devka Beach & Amusement Park",
        "desc": "Rocky coastline park with musical fountains, seafood restaurants, and ocean walk.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Daman Airport (Domestic)",
      "Surat Airport (STV - 120 km)",
      "Mumbai Airport (BOM - 175 km)"
    ],
    "railwayStations": [
      "Vapi Railway Station (VAPI - 12 km)"
    ]
  },
  "bopal": {
    "localAreas": [
      "South Bopal",
      "Gala Gymkhana Road",
      "Bopal Ambli Road",
      "SP Ring Road Bopal",
      "Sun City",
      "Aarohi Club Road",
      "Shela",
      "Sobha Dream Acres Area"
    ],
    "touristPlaces": [
      {
        "name": "ISRO Space Exhibition Centre (Nearby)",
        "desc": "Interactive space museum with real satellite models, rocket launch displays and 3D theatre.",
        "type": "Leisure & Family"
      },
      {
        "name": "Vajreshwari Lake & Garden",
        "desc": "Urban neighborhood lake with landscaped jogging tracks and evening open-air cafes.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 24 km)"
    ],
    "railwayStations": [
      "Sabarmati Junction (SBT - 15 km)",
      "Ahmedabad Junction (ADI - 18 km)"
    ]
  },
  "sanand": {
    "localAreas": [
      "Sanand GIDC Industrial Estate",
      "Tata Motors Plant Road",
      "Viramgam Highway",
      "Shela Extension",
      "Bavla Chokdi",
      "Nal Sarovar Crossroad"
    ],
    "touristPlaces": [
      {
        "name": "Nal Sarovar Bird Sanctuary (Nearby)",
        "desc": "India's premier Ramsar wetland lake hosting 250+ migratory bird species including pelicans and flamingos.",
        "type": "Scenic Nature"
      },
      {
        "name": "Sanand Automobile Corridor",
        "desc": "World-class automobile and electronic manufacturing hub of Gujarat.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 35 km)"
    ],
    "railwayStations": [
      "Sanand Railway Station (SAU)"
    ]
  },
  "viramgam": {
    "localAreas": [
      "Munser Lake Road",
      "Mandal Road",
      "Nal Sarovar Highway",
      "Station Road",
      "Malav Talav",
      "Char Rasta"
    ],
    "touristPlaces": [
      {
        "name": "Munsar Lake (Mansar Talav)",
        "desc": "Built in 1090 AD by Queen Minaldevi with 520 miniature stone shrines surrounding the lake.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Nal Sarovar Bird Sanctuary (Nearby)",
        "desc": "Expansive bird-watching paradise with country boat rides.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 65 km)"
    ],
    "railwayStations": [
      "Viramgam Junction (VG)"
    ]
  },
  "dholka": {
    "localAreas": [
      "Kali Kund",
      "Lothal Highway",
      "Station Road",
      "Bavla Road",
      "Kheda Highway",
      "Malav Lake",
      "Old Town"
    ],
    "touristPlaces": [
      {
        "name": "Lothal Harappan Archaeological Site (Nearby)",
        "desc": "World's oldest known port dockyard and Bronze Age Indus Valley civilization ruins.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Malav Talav Dholka",
        "desc": "Historic 11th-century royal lake with carved stone sluice gates built by Queen Minaldevi.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Shri Kalikund Parshwanath Tirth",
        "desc": "Revered ancient Jain pilgrimage shrine famous for peace and spiritual meditation.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 48 km)"
    ],
    "railwayStations": [
      "Dholka Railway Station (DOK)"
    ]
  },
  "kheda": {
    "localAreas": [
      "Vatrak Riverbank",
      "Matar Road",
      "Ahmedabad-Nadiad Highway",
      "Gandhi Ashram Circle",
      "Old Court Road"
    ],
    "touristPlaces": [
      {
        "name": "Kheda Satyagraha Memorial",
        "desc": "Historic site of the 1918 non-violent peasant resistance led by Mahatma Gandhi and Sardar Patel.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Vatrak River Viewpoint",
        "desc": "Scenic river curve popular for quiet evening walks and photography.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 42 km)"
    ],
    "railwayStations": [
      "Mahemdavad Kheda Road (MHD - 12 km)"
    ]
  },
  "mehmedabad": {
    "localAreas": [
      "Siddhivinayak Temple Marg",
      "Bhammariyo Kuvo",
      "Vatrak Bridge",
      "Station Road",
      "Kheda Link Road"
    ],
    "touristPlaces": [
      {
        "name": "Siddhivinayak Devasthanam",
        "desc": "Massive modern temple built in the shape of Lord Ganesha, attracting pilgrims nationwide.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Bhammariyo Kuvo (Stepwell)",
        "desc": "Unique 15th-century subterranean royal summer retreat built by Mahmud Begada with cold water passages.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 38 km)"
    ],
    "railwayStations": [
      "Mahemdavad Kheda Road (MHD)"
    ]
  },
  "padra": {
    "localAreas": [
      "Padra GIDC",
      "Vadodara Highway",
      "Jambusar Road",
      "Mujpur Road",
      "Gandhi Chowk",
      "Gayatrinagar"
    ],
    "touristPlaces": [
      {
        "name": "Ranuja Mahadev Temple",
        "desc": "Historic Shiva temple set in quiet verdant surroundings on Padra outskirts.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Padra Agro Markets",
        "desc": "Famous regional trading marketplace for fresh Tuver and Charotar agricultural produce.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 18 km)"
    ],
    "railwayStations": [
      "Vadodara Junction (BRC - 16 km)"
    ]
  },
  "karjan": {
    "localAreas": [
      "Miyagam Karjan Station Area",
      "NH-48 Bypass",
      "Sinor Road",
      "Bazar Area",
      "Narmada Canal Road"
    ],
    "touristPlaces": [
      {
        "name": "Sinor Narmada Ghats (Nearby)",
        "desc": "Scenic river ghats on holy Narmada with ancient temples and quiet ferry boats.",
        "type": "Scenic Nature"
      },
      {
        "name": "Miyagam Karjan Railway Junction",
        "desc": "Historic railway junction on the Western Golden Quadrilateral corridor.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 38 km)"
    ],
    "railwayStations": [
      "Miyagam Karjan Junction (MYG)"
    ]
  },
  "dabhoi": {
    "localAreas": [
      "Diamond Gate",
      "Vadodara Road",
      "Bodeli Highway",
      "Fort Ring Road",
      "Station Road",
      "Moti Koral Road"
    ],
    "touristPlaces": [
      {
        "name": "Dabhoi Fort & Diamond Gate (Heera Bhagol)",
        "desc": "13th-century Solanki stone fortress famous for magnificent ornate sculptures of gods and celestial apsaras.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Vadodara-Kevadia Gateway",
        "desc": "Key transit stop en route to the Statue of Unity.",
        "type": "Leisure & Family"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 35 km)"
    ],
    "railwayStations": [
      "Dabhoi Junction (DB)"
    ]
  },
  "waghodia": {
    "localAreas": [
      "Waghodia GIDC",
      "Parul University Road",
      "Limda",
      "Ajwa Road",
      "Vadodara Link Highway",
      "Bapod"
    ],
    "touristPlaces": [
      {
        "name": "Ajwa Nimeta Water Gardens (Nearby)",
        "desc": "Vrindavan Gardens-inspired fountains, musical evening illuminations, and botanical park.",
        "type": "Leisure & Family"
      },
      {
        "name": "Parul University Educational Hub",
        "desc": "Vibrant modern higher-education campus with multinational students.",
        "type": "Leisure & Family"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 18 km)"
    ],
    "railwayStations": [
      "Vadodara Junction (BRC - 20 km)"
    ]
  },
  "savli": {
    "localAreas": [
      "Savli GIDC",
      "Manjusar Industrial Hub",
      "Halol Highway",
      "Tundav Road",
      "Samlaya Junction"
    ],
    "touristPlaces": [
      {
        "name": "Alstom-Bombardier Rail Factory",
        "desc": "India's premier high-speed coach manufacturing facility for Delhi Metro and RRTS.",
        "type": "Shopping & Culture"
      },
      {
        "name": "Pavagadh Foothills (Nearby)",
        "desc": "Access point to historical hill temples and UNESCO World Heritage parks.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 26 km)"
    ],
    "railwayStations": [
      "Samlaya Junction (SMLA)"
    ]
  },
  "khambhat": {
    "localAreas": [
      "Tower Road",
      "Kansari",
      "Dhuvaran Highway",
      "Gavara",
      "Shakarpur",
      "Coastal Marine Road"
    ],
    "touristPlaces": [
      {
        "name": "Khambhat Agate Stone Crafting",
        "desc": "World-famous hand-ground semiprecious agate jewelry, marbles, and crafts.",
        "type": "Shopping & Culture"
      },
      {
        "name": "Jama Masjid Khambhat",
        "desc": "1325 AD historic mosque constructed using 100 intricately carved temple pillars.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Stambheshwar Mahadev (Nearby)",
        "desc": "The disappearing Shiva temple submerged twice daily by Arabian sea high tides.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 65 km)",
      "Ahmedabad Airport (AMD - 85 km)"
    ],
    "railwayStations": [
      "Khambhat Railway Station (CBY)"
    ]
  },
  "tarapur": {
    "localAreas": [
      "Tarapur Char Rasta",
      "Vataman Highway",
      "Anand Road",
      "Bagodara Highway",
      "Borsad Road"
    ],
    "touristPlaces": [
      {
        "name": "Tarapur Highway Crossroads",
        "desc": "Key transit hub linking Ahmedabad, Central Gujarat, and the Saurashtra peninsula.",
        "type": "Leisure & Family"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 75 km)",
      "Vadodara Airport (BDQ - 70 km)"
    ],
    "railwayStations": [
      "Tarapur Railway Station (TRP)"
    ]
  },
  "borsad": {
    "localAreas": [
      "Anand Road",
      "Vasad Road",
      "Station Road",
      "Tarapur Highway",
      "Khedbrahma Road",
      "Gajera"
    ],
    "touristPlaces": [
      {
        "name": "Borsad Stepwell",
        "desc": "Ancient multi-tier stone stepwell built in 1497 AD during Solanki-Sultanate era.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Borsad Satyagraha Site",
        "desc": "Historic 1923 resistance movement led by Sardar Vallabhbhai Patel against British dacoity tax.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 45 km)"
    ],
    "railwayStations": [
      "Borsad Railway Station (BOC)"
    ]
  },
  "umreth": {
    "localAreas": [
      "Santram Mandir Road",
      "Dakor Highway",
      "Anand Road",
      "Station Road",
      "Panchvati"
    ],
    "touristPlaces": [
      {
        "name": "Dakor Ranchhodraiji Temple (Nearby)",
        "desc": "Celebrated Krishna pilgrimage temple on the Gomti lake just 8 km from Umreth.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Umreth Silk & Handloom Bazaar",
        "desc": "Famous historical center for traditional silk weaving, fabrics, and sweets.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 55 km)",
      "Ahmedabad Airport (AMD - 70 km)"
    ],
    "railwayStations": [
      "Umreth Railway Station (UMH)"
    ]
  },
  "bardoli": {
    "localAreas": [
      "Swaraj Ashram",
      "Station Road",
      "Dhulia Highway",
      "Ten Road",
      "Baben",
      "Surat Link Road",
      "Sugar Factory Road"
    ],
    "touristPlaces": [
      {
        "name": "Sardar Patel Swaraj Ashram",
        "desc": "National historic ashram where Vallabhbhai Patel earned the title 'Sardar' after the 1928 Bardoli Satyagraha.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Bardoli Sugar Factory (Baben)",
        "desc": "Asia's largest cooperative sugar manufacturing plant.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Surat International Airport (STV - 40 km)"
    ],
    "railwayStations": [
      "Bardoli Railway Station (BIY)"
    ]
  },
  "vyara": {
    "localAreas": [
      "Station Road",
      "Songadh Highway",
      "Unai Road",
      "Mayapur",
      "Fort Road",
      "Tapi Collectorate Area"
    ],
    "touristPlaces": [
      {
        "name": "Fateh Burj (Vyara Fort)",
        "desc": "18th-century Gaekwad stone fort overlooking the Tapi river plain.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Padamdungari Eco-Tourism Campsite (Nearby)",
        "desc": "Deep Sahyadri hill forest retreat along the Ambika river.",
        "type": "Scenic Nature"
      },
      {
        "name": "Unai Hot Springs (Nearby)",
        "desc": "Natural boiling sulphur spring associated with Lord Rama's arrow legend.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Surat Airport (STV - 75 km)"
    ],
    "railwayStations": [
      "Vyara Railway Station (VYA)"
    ]
  },
  "chikhli": {
    "localAreas": [
      "Bilimora Road",
      "Vansda Highway",
      "NH-48 Junction",
      "Samroli",
      "Alipour",
      "College Road"
    ],
    "touristPlaces": [
      {
        "name": "Vansda National Park (Nearby)",
        "desc": "Dense tropical moist deciduous forest sanctuary home to leopards, pangolins, and giant squirrels.",
        "type": "Scenic Nature"
      },
      {
        "name": "Gira Waterfalls (Nearby)",
        "desc": "Spectacular 30-meter high monsoon waterfall cascading into the Ambika River.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Surat Airport (STV - 70 km)"
    ],
    "railwayStations": [
      "Bilimora Junction (BIM - 12 km)",
      "Chikhli Road Railway Station (CKH)"
    ]
  },
  "kosamba": {
    "localAreas": [
      "Kosamba GIDC",
      "NH-48 Corridor",
      "Tarsadi",
      "Mangrol Road",
      "Station Road",
      "Sugar Mill Area"
    ],
    "touristPlaces": [
      {
        "name": "Tarsadi Lake & Garden",
        "desc": "Community recreation lake with morning jogging promenade.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Surat Airport (STV - 50 km)"
    ],
    "railwayStations": [
      "Kosamba Junction (KSB)"
    ]
  },
  "surendranagar": {
    "localAreas": [
      "Wadhwan City",
      "Dudhrej Road",
      "80 Feet Road",
      "Bus Station Area",
      "C-Division",
      "Ratanpar",
      "GIDC Surendranagar"
    ],
    "touristPlaces": [
      {
        "name": "Wadhwan Madha Vav Stepwell",
        "desc": "Exquisite 13th-century 6-storey subterranean water structure featuring mythological stone carvings.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Hawa Mahal (Wind Palace) Wadhwan",
        "desc": "Ambitious 19th-century royal palace designed with open stone pavilions and courtyards.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Tarnetar Temple & Fairground (Nearby)",
        "desc": "Site of the world-famous annual Tarnetar Folk Fair celebrating Saurashtra culture and dance.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Rajkot Hirasar Airport (HSR - 70 km)",
      "Ahmedabad Airport (AMD - 110 km)"
    ],
    "railwayStations": [
      "Surendranagar Junction (SUNR)"
    ]
  },
  "limbdi-surendranagar": {
    "localAreas": [
      "Limbdi Highway Circle",
      "Raj Mahal Road",
      "Jain Derasar",
      "NH-47 Corridor",
      "Station Road"
    ],
    "touristPlaces": [
      {
        "name": "Limbdi Digambar & Shwetambar Jain Derasars",
        "desc": "Ancient marble temples renowned for serene Jain architecture and spiritual aura.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Limbdi Darbargadh (Royal Palace)",
        "desc": "Historic 18th-century palace of the Jhala Rajputs on the Bhogavo River.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Rajkot Hirasar Airport (HSR - 60 km)",
      "Ahmedabad Airport (AMD - 90 km)"
    ],
    "railwayStations": [
      "Limbdi Railway Station (LM)"
    ]
  },
  "amreli": {
    "localAreas": [
      "Lathi Road",
      "Chital Road",
      "Station Road",
      "Gayatri Temple Area",
      "Liliya Road",
      "GIDC Amreli"
    ],
    "touristPlaces": [
      {
        "name": "Gir Forest Wildlife Gateway (Dhari)",
        "desc": "Eastern sanctuary gateway to the last habitat of the pure Asiatic Lion.",
        "type": "Scenic Nature"
      },
      {
        "name": "Kavi Kalapi Tirth (Lathi)",
        "desc": "Memorial museum dedicated to legendary royal romantic Gujarati poet Kalapi.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Nagnath Mandir Amreli",
        "desc": "Historic Shiva temple standing since the reign of Gaekwad rulers.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Rajkot Airport (HSR - 115 km)",
      "Bhavnagar Airport (BVC - 110 km)"
    ],
    "railwayStations": [
      "Amreli Railway Station (AE)"
    ]
  },
  "botad": {
    "localAreas": [
      "Paliyad Road",
      "Station Road",
      "Gadhada Road",
      "Sarangpur Highway",
      "Salangpur Road",
      "Bazar Area"
    ],
    "touristPlaces": [
      {
        "name": "Gopinathji Mandir Gadhada (Nearby)",
        "desc": "One of the 6 major temples constructed under direct supervision of Bhagwan Swaminarayan.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Salangpur Hanuman Temple (Nearby)",
        "desc": "Kashtbhanjan Dev Hanumanji Mandir visited by millions.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Kavi Botadkar Memorial",
        "desc": "Memorial honoring celebrated Gujarati poet Damodar Botadkar.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Bhavnagar Airport (BVC - 85 km)"
    ],
    "railwayStations": [
      "Botad Junction (BTD)"
    ]
  },
  "keshod": {
    "localAreas": [
      "Airport Road",
      "Mangrol Highway",
      "Veraval Highway",
      "Station Road",
      "Char Rasta",
      "Bazar Line"
    ],
    "touristPlaces": [
      {
        "name": "Keshod Gateway to Somnath",
        "desc": "Key transit hub connecting national flights with Somnath and Sasan Gir.",
        "type": "Leisure & Family"
      },
      {
        "name": "Mangrol Beach (Nearby)",
        "desc": "Tranquil Arabian sea coastline and marine fish port just 30 km away.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Keshod Airport (IXK)"
    ],
    "railwayStations": [
      "Keshod Railway Station (KSD)"
    ]
  },
  "moti-khavdi": {
    "localAreas": [
      "Reliance Township",
      "Mega Refinery Gate",
      "Jamnagar Highway",
      "Sikka Bypass",
      "Padana Chokdi"
    ],
    "touristPlaces": [
      {
        "name": "Reliance Jamnagar Refinery",
        "desc": "World's largest petroleum refining and petrochemical complex.",
        "type": "Shopping & Culture"
      },
      {
        "name": "Vantara Animal Rescue & Rehabilitation Centre",
        "desc": "Massive global wildlife rescue sanctuary spanning 3,000 acres.",
        "type": "Scenic Nature"
      },
      {
        "name": "Reliance Greens Township Garden",
        "desc": "Extensive landscaped mango orchards and eco-friendly urban green canopy.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Jamnagar Airport (JGA - 25 km)"
    ],
    "railwayStations": [
      "Kanalus Junction (KNLS - 15 km)"
    ]
  },
  "mundra": {
    "localAreas": [
      "Adani Port Road",
      "Baroi Road",
      "SEZ Township",
      "Zero Point",
      "Samaghogha",
      "Nana Kapaya",
      "Old Mundra Town"
    ],
    "touristPlaces": [
      {
        "name": "Adani Port & Special Economic Zone (APSEZ)",
        "desc": "India's largest commercial multiport handling mega container ships and maritime bulk cargo.",
        "type": "Shopping & Culture"
      },
      {
        "name": "Bhadreshwar Jain Temple (Nearby)",
        "desc": "Ancient 500 BC marble Jain temple complex.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Mundra Beach & Mangroves",
        "desc": "Pristine coastal mangrove channels and quiet Gulf of Kutch waters.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Mundra Airport (Private)",
      "Bhuj Airport (BHJ - 55 km)"
    ],
    "railwayStations": [
      "Gandhidham Junction (GIMB - 55 km)"
    ]
  },
  "anjar": {
    "localAreas": [
      "Ganga Naka",
      "Sawa Bazar",
      "Devaliya Naka",
      "Gandhidham Highway",
      "Meghpar",
      "Varshamedi Road"
    ],
    "touristPlaces": [
      {
        "name": "Jesal Toral Samadhi",
        "desc": "Historic 14th-century shrines of dacoit-turned-saint Jesal Jadeja and Sati Toral.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Anjar Block Printing & Metal Knife Craft",
        "desc": "Traditional Gujarati metal betel nut cutters (sudi) and ethnic bandhani textiles.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Kandla Airport (IXY - 14 km)",
      "Bhuj Airport (BHJ - 42 km)"
    ],
    "railwayStations": [
      "Anjar Railway Station (AJE)"
    ]
  },
  "okha": {
    "localAreas": [
      "Jetty Point",
      "Beyt Dwarka Ferry Terminal",
      "Mithapur Road",
      "Customs Chowk",
      "Station Road"
    ],
    "touristPlaces": [
      {
        "name": "Sudarshan Setu (Okha-Beyt Dwarka Cable Bridge)",
        "desc": "India's longest 2.32 km cable-stayed sea bridge adorned with verses of the Bhagavad Gita.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Beyt Dwarka Island",
        "desc": "Holy island home to the golden temple of Lord Dwarkadhish and white sand beaches.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Okha Port & Marine Lighthouse",
        "desc": "Strategic all-weather deepwater port overlooking the Gulf of Kutch entrance.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Jamnagar Airport (JGA - 140 km)"
    ],
    "railwayStations": [
      "Okha Railway Station (OKHA)"
    ]
  },
  "songadh": {
    "localAreas": [
      "Ukai Dam Road",
      "Fort Marg",
      "Navapur Highway",
      "Tapi Riverfront",
      "College Road"
    ],
    "touristPlaces": [
      {
        "name": "Songadh Fort",
        "desc": "18th-century hilltop stone fort built by Pilaji Rao Gaekwad perched over the Tapi valley.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Ukai Dam (Vallabh Sagar)",
        "desc": "Gujarat's second largest reservoir dam offering scenic boating and picnic parks.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Surat Airport (STV - 85 km)"
    ],
    "railwayStations": [
      "Songadh Railway Station (SGD)"
    ]
  },
  "chandod": {
    "localAreas": [
      "Triveni Sangam Ghat",
      "Narmada Kinara",
      "Karnali Road",
      "Dabhoi Highway",
      "Kuber Bhandari Marg"
    ],
    "touristPlaces": [
      {
        "name": "Chandod Triveni Sangam (Dakshin Kashi)",
        "desc": "Sacred confluence of Narmada, Orsang, and mythical Saraswati rivers revered for ancestral pitru-tarpan.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Kuber Bhandari Temple (Karnali)",
        "desc": "Ancient riverside temple dedicated to Lord Shiva as the divine treasurer Kuber.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Kapileshwar Mahadev",
        "desc": "Sacred riverbank Shiva shrine surrounded by ancient stone bathing steps.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 55 km)"
    ],
    "railwayStations": [
      "Chandod Railway Station (CDD)"
    ]
  },
  "jambughoda": {
    "localAreas": [
      "Wildlife Sanctuary Gate",
      "Kada Dam Road",
      "Halol-Pavagadh Highway",
      "Forest Eco-Camp Area"
    ],
    "touristPlaces": [
      {
        "name": "Jambughoda Wildlife Sanctuary",
        "desc": "Lush teak forest reserve sheltering leopards, sloth bears, wild boars, and four-horned antelopes.",
        "type": "Scenic Nature"
      },
      {
        "name": "Kada Dam Reservoir",
        "desc": "Secluded forest lake surrounded by scenic rocky hills, perfect for birdwatching.",
        "type": "Scenic Nature"
      },
      {
        "name": "Jambughoda Royal Palace Heritage Stay",
        "desc": "Ancestral estate of the ruling Parmar dynasty surrounded by organic farms.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 65 km)"
    ],
    "railwayStations": [
      "Bodeli Railway Station (BDE - 20 km)",
      "Vadodara Junction (BRC - 60 km)"
    ]
  },
  "jambusar": {
    "localAreas": [
      "Bharuch Highway",
      "Kavi Road",
      "Station Area",
      "Coastal Road",
      "Old Town"
    ],
    "touristPlaces": [
      {
        "name": "Kavi Beach & Agate Coast",
        "desc": "Scenic Gulf of Khambhat seaside known for coastal sunrise walks and historic sea breeze.",
        "type": "Scenic Nature"
      },
      {
        "name": "Stambheshwar Mahadev Temple (Nearby)",
        "desc": "The disappearing Mahadev temple located in the Arabian Sea at Kavi Kamboi.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 60 km)"
    ],
    "railwayStations": [
      "Jambusar Junction (JMB)"
    ]
  },
  "kadi": {
    "localAreas": [
      "Chhatral Highway",
      "Thol Road",
      "Mehsana Road",
      "Station Road",
      "Kalol Road",
      "Cotton Ginning Zone"
    ],
    "touristPlaces": [
      {
        "name": "Thol Bird Sanctuary (Nearby)",
        "desc": "Ramsar wetland freshwater lake home to over 150 bird species including cranes and flamingos.",
        "type": "Scenic Nature"
      },
      {
        "name": "Kadi Historic Fort (Kadi Killa)",
        "desc": "Mughal and Maratha era stone citadel commanding the fertile North Gujarat plains.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 45 km)"
    ],
    "railwayStations": [
      "Kadi Railway Station (KADI)"
    ]
  },
  "visnagar": {
    "localAreas": [
      "Kansa Char Rasta",
      "Mehsana Highway",
      "Station Road",
      "ITI Road",
      "Tarabh",
      "Copper Vessel Market"
    ],
    "touristPlaces": [
      {
        "name": "Valmiki Ashram Tarabh",
        "desc": "Ancient spiritual ashram and Rabari community spiritual headquarters on Pushpawati River.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Visnagar Brass & Copper Heritage Craft",
        "desc": "Centuries-old artisan bazaar famous for handcrafted copper water vessels and temple bells.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 75 km)"
    ],
    "railwayStations": [
      "Visnagar Railway Station (VNG)"
    ]
  },
  "kalol-gandhinagar": {
    "localAreas": [
      "IFFCO Township",
      "Saij",
      "Chhatral Highway",
      "Station Road",
      "Ambica Nagar",
      "Navjivan Colony"
    ],
    "touristPlaces": [
      {
        "name": "IFFCO Fertiliser Complex",
        "desc": "World pioneer in nano-urea manufacturing and green agricultural biotechnology.",
        "type": "Shopping & Culture"
      },
      {
        "name": "Kapileshwar Mahadev Mandir",
        "desc": "Peaceful historic Shiva shrine surrounded by large banyan groves.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 28 km)"
    ],
    "railwayStations": [
      "Kalol Junction (KLL)"
    ]
  },
  "baska-halol": {
    "localAreas": [
      "Baska Industrial Area",
      "Halol GIDC",
      "Pavagadh Road",
      "Vadodara Highway",
      "Tajpura Road"
    ],
    "touristPlaces": [
      {
        "name": "Champaner-Pavagadh UNESCO Heritage Site",
        "desc": "Magnificent Solanki-Sultanate hill fort, mosques, and Kalika Mata temple.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Halol Industrial SEZ",
        "desc": "Major automobile and pharmaceutical manufacturing corridor.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 35 km)"
    ],
    "railwayStations": [
      "Vadodara Junction (BRC - 38 km)"
    ]
  },
  "dharmaj": {
    "localAreas": [
      "NRI Colony",
      "Charotar Bank Road",
      "Anand Highway",
      "Dharmaj Parisar",
      "Lake Promenade"
    ],
    "touristPlaces": [
      {
        "name": "Dharmaj Heritage Village",
        "desc": "Celebrated as Asia's wealthiest village with world-class public infrastructure and heritage mansions.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Dharmaj Lake & Bird Walkway",
        "desc": "Scenic municipal lake garden frequented by local and migratory waterfowl.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 50 km)"
    ],
    "railwayStations": [
      "Vasad Junction (VDA - 22 km)"
    ]
  },
  "amod-bharuch": {
    "localAreas": [
      "Amod Town Center",
      "Bharuch Highway",
      "Jambusar Road",
      "Dhadhar River Road"
    ],
    "touristPlaces": [
      {
        "name": "Dhadhar River Viewpoint",
        "desc": "Scenic river valley known for fertile cotton and wheat fields.",
        "type": "Scenic Nature"
      },
      {
        "name": "Amod Heritage Darbargadh",
        "desc": "Historic residence of the local Thakor rulers.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 55 km)"
    ],
    "railwayStations": [
      "Bharuch Junction (BH - 35 km)"
    ]
  },
  "balasinor": {
    "localAreas": [
      "Garden Palace",
      "Raiyoli Dinosaur Site",
      "Lunawada Road",
      "Sevalia Highway",
      "Bus Stand Area"
    ],
    "touristPlaces": [
      {
        "name": "Raiyoli Dinosaur Fossil Park & Museum",
        "desc": "India's 'Jurassic Park' featuring one of the world's largest fossilized dinosaur egg hatcheries.",
        "type": "Leisure & Family"
      },
      {
        "name": "Garden Palace Balasinor",
        "desc": "Heritage royal residence of the Babi dynasty offering guided tours by royal family.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 85 km)"
    ],
    "railwayStations": [
      "Sevalia Railway Station (SVL - 14 km)"
    ]
  },
  "dali-sojitra": {
    "localAreas": [
      "Dali Gram",
      "Sojitra Town",
      "Piplav Road",
      "Tarapur Highway",
      "Charotar Agricultural Ring"
    ],
    "touristPlaces": [
      {
        "name": "Sojitra Heritage Stepwells",
        "desc": "Ancient stepwells and historic water architecture built in traditional Solanki style.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 60 km)"
    ],
    "railwayStations": [
      "Anand Junction (ANND - 28 km)"
    ]
  },
  "dhuvaran": {
    "localAreas": [
      "Thermal Power Plant Colony",
      "Khambhat Coastal Road",
      "Mahi River Estuary",
      "GSECL Complex"
    ],
    "touristPlaces": [
      {
        "name": "Dhuvaran Power Station & Estuary",
        "desc": "Historic thermal power project site where holy Mahi river joins the Gulf of Khambhat.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 55 km)"
    ],
    "railwayStations": [
      "Khambhat Railway Station (CBY - 18 km)"
    ]
  },
  "netrang-bharuch": {
    "localAreas": [
      "Netrang Crossroads",
      "Rajpipla Highway",
      "Ankleshwar Road",
      "Dediapada Forest Highway"
    ],
    "touristPlaces": [
      {
        "name": "Dediapada Forest & Shoolpaneshwar Gateway",
        "desc": "Gateway to dense teak forests, tribal valleys, and pristine waterfalls.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Surat Airport (STV - 85 km)"
    ],
    "railwayStations": [
      "Ankleshwar Junction (AKV - 45 km)"
    ]
  },
  "anklav": {
    "localAreas": [
      "Anklav Town",
      "Mahi River Bank",
      "Asodar Road",
      "Borsad Highway"
    ],
    "touristPlaces": [
      {
        "name": "Mahi Riverbank Sunset Point",
        "desc": "Scenic riverfront bluffs overlooking the expansive waters of Mahi.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 35 km)"
    ],
    "railwayStations": [
      "Anklav Railway Station (ALV)"
    ]
  },
  "bhadran": {
    "localAreas": [
      "Bhadran Heritage Ward",
      "Borsad Road",
      "Vasad Link",
      "Charotar Green"
    ],
    "touristPlaces": [
      {
        "name": "Bhadran Heritage Town",
        "desc": "Famed historically as 'Paris of Vadodara State' for 19th-century underground drainage and clock towers.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 45 km)"
    ],
    "railwayStations": [
      "Bhadran Railway Station (BDRN)"
    ]
  },
  "goraj": {
    "localAreas": [
      "Muni Seva Ashram Campus",
      "Waghodia Road",
      "Limda Extension",
      "Kailash Cancer Hospital Zone"
    ],
    "touristPlaces": [
      {
        "name": "Muni Seva Ashram",
        "desc": "World-renowned spiritual and humanitarian campus powered 100% by renewable green energy.",
        "type": "Leisure & Family"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 28 km)"
    ],
    "railwayStations": [
      "Vadodara Junction (BRC - 30 km)"
    ]
  },
  "kodvav": {
    "localAreas": [
      "Kodvav Village",
      "Gir Somnath Road",
      "Prabhas Patan Outer Ring",
      "Coastal Highway"
    ],
    "touristPlaces": [
      {
        "name": "Gir Coastal Groves",
        "desc": "Lush coconut and mango orchards bordering the Arabian Sea.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Diu Airport (DIU - 75 km)"
    ],
    "railwayStations": [
      "Veraval Junction (VRL - 15 km)"
    ]
  },
  "mahuva": {
    "localAreas": [
      "Bhavnagar Highway",
      "Beach Road",
      "Nutan Bazar",
      "Malapa River Area",
      "Gandhi Baug"
    ],
    "touristPlaces": [
      {
        "name": "Mahuva Beach & Coconut Groves",
        "desc": "Nicknamed 'Kashmir of Saurashtra' for cool seaside coconut groves and scenic beaches.",
        "type": "Scenic Nature"
      },
      {
        "name": "Bhavani Mata Temple",
        "desc": "Hilltop seaside temple offering scenic coastal vistas.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Bhavnagar Airport (BVC - 95 km)"
    ],
    "railwayStations": [
      "Mahuva Junction (MHV)"
    ]
  },
  "shapar": {
    "localAreas": [
      "Shapar-Veraval Industrial Area",
      "NH-27 Highway",
      "Gondal Road",
      "Engineering Hub"
    ],
    "touristPlaces": [
      {
        "name": "Rajkot Engineering Corridor",
        "desc": "Premier auto parts, submersible pump, and precision casting industrial hub.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Rajkot Hirasar Airport (HSR - 35 km)"
    ],
    "railwayStations": [
      "Shapar Railway Station (SHH)",
      "Rajkot Junction (RJT - 18 km)"
    ]
  },
  "dhoraji": {
    "localAreas": [
      "Dhoraji Darbargadh",
      "Junagadh Road",
      "Bhadar River",
      "Station Road"
    ],
    "touristPlaces": [
      {
        "name": "Dhoraji Fort & Darbargadh",
        "desc": "Historic 18th-century stone palace fortress with carved jali windows.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Rajkot Airport (HSR - 90 km)"
    ],
    "railwayStations": [
      "Dhoraji Railway Station (DJI)"
    ]
  },
  "hapa": {
    "localAreas": [
      "Hapa Railway Colony",
      "Jamnagar Industrial Bypass",
      "Lalpur Road",
      "APMC Market Yard"
    ],
    "touristPlaces": [
      {
        "name": "Hapa APMC Market",
        "desc": "One of Saurashtra's largest agricultural commodity trading hubs.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Jamnagar Airport (JGA - 15 km)"
    ],
    "railwayStations": [
      "Hapa Junction (HAPA)"
    ]
  },
  "idar": {
    "localAreas": [
      "Idar Fort Foothills",
      "Tower Chowk",
      "Himmatnagar Highway",
      "Rani Talav",
      "Wooden Toy Market"
    ],
    "touristPlaces": [
      {
        "name": "Idar Gadh Hill Fortress",
        "desc": "Inaccessible rocky hilltop citadel celebrated in Gujarati folklore for invincibility.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Rani Talav & Pavapuri Tirth",
        "desc": "Ancient stepwells, temples, and traditional handcrafted wooden lacquerware toy workshops.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 95 km)"
    ],
    "railwayStations": [
      "Himmatnagar Junction (HMT - 28 km)"
    ]
  },
  "lalpur-jamnagar": {
    "localAreas": [
      "Lalpur Town",
      "Jamnagar Highway",
      "Dhal Riverbank",
      "Reliance Corridor"
    ],
    "touristPlaces": [
      {
        "name": "Dhal River Sanctuary",
        "desc": "Quiet river valley populated by indigenous peacocks and wildlife.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Jamnagar Airport (JGA - 35 km)"
    ],
    "railwayStations": [
      "Jamnagar Railway Station (JAM - 32 km)"
    ]
  },
  "savar-kundla": {
    "localAreas": [
      "Kundla Town",
      "Savar Bazaar",
      "Navli Riverbank",
      "Amreli Road",
      "Mahua Highway"
    ],
    "touristPlaces": [
      {
        "name": "Savar Kundla Scale Craft",
        "desc": "Famous nationwide for handcrafted brass, iron, and electronic weighing scales.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Bhavnagar Airport (BVC - 115 km)"
    ],
    "railwayStations": [
      "Savarkundla Railway Station (SVKD)"
    ]
  },
  "simej": {
    "localAreas": [
      "Simej Gram",
      "Dholka Highway",
      "Sabarmati Canal",
      "Bavla Link"
    ],
    "touristPlaces": [
      {
        "name": "Dholka Agricultural Plains",
        "desc": "Lush green farmlands along the Sabarmati irrigation canal.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 55 km)"
    ],
    "railwayStations": [
      "Dholka Railway Station (DOK - 12 km)"
    ]
  },
  "bhachau": {
    "localAreas": [
      "Bhachau Char Rasta",
      "NH-41 Highway",
      "Station Road",
      "Kandla Corridor",
      "Samakhiyali Junction"
    ],
    "touristPlaces": [
      {
        "name": "Kutch Gateway (Samakhiyali)",
        "desc": "The primary road and rail artery welcoming travellers into Kutch.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Kandla Airport (IXY - 45 km)"
    ],
    "railwayStations": [
      "Bhachau Railway Station (BCOB)"
    ]
  },
  "bhilad": {
    "localAreas": [
      "Bhilad GIDC",
      "NH-48 Corridor",
      "Sarigam Road",
      "Daman Border",
      "Station Road"
    ],
    "touristPlaces": [
      {
        "name": "Umbergaon Beach (Nearby)",
        "desc": "Tranquil sandy beach with views of Arabian sea fishing vessels.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Surat Airport (STV - 115 km)"
    ],
    "railwayStations": [
      "Bhilad Railway Station (BLD)"
    ]
  },
  "dahej": {
    "localAreas": [
      "Dahej PCPIR Special Economic Zone",
      "Petronet LNG Terminal",
      "Adani Dahej Port",
      "Reliance Dahej",
      "GIDC Dahej"
    ],
    "touristPlaces": [
      {
        "name": "Dahej Deepwater Port & Maritime Terminal",
        "desc": "One of India's most advanced chemical and LNG maritime logistics hubs.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Surat Airport (STV - 115 km)",
      "Vadodara Airport (BDQ - 120 km)"
    ],
    "railwayStations": [
      "Bharuch Junction (BH - 45 km)"
    ]
  },
  "saputara": {
    "localAreas": [
      "Saputara Lake Promenade",
      "Sunset Point Road",
      "Table Land",
      "Governor Hill",
      "Ambika Riverbank"
    ],
    "touristPlaces": [
      {
        "name": "Saputara Lake & Boating Club",
        "desc": "Picturesque hill station lake surrounded by lush green Sahyadri hills.",
        "type": "Scenic Nature"
      },
      {
        "name": "Sunset Point & Ropeway",
        "desc": "Cable car ride offering sweeping views of the Dang forest valleys.",
        "type": "Scenic Nature"
      },
      {
        "name": "Gira Waterfalls",
        "desc": "Breathtaking natural waterfall plunging 30 metres into the Ambika River.",
        "type": "Scenic Nature"
      },
      {
        "name": "Step Garden & Rose Garden",
        "desc": "Beautifully terraced botanical garden showcasing hundreds of rose varieties.",
        "type": "Leisure & Family"
      }
    ],
    "airports": [
      "Surat Airport (STV - 160 km)",
      "Nashik Airport (ISK - 85 km)"
    ],
    "railwayStations": [
      "Bilimora Junction (BIM - 110 km)",
      "Nashik Road (NK - 80 km)"
    ]
  },
  "diu": {
    "localAreas": [
      "Nagoa Beach",
      "Diu Fort Area",
      "Ghoghla Beach",
      "Fudam",
      "Chakratirth Beach",
      "Old Town"
    ],
    "touristPlaces": [
      {
        "name": "Diu Fort (Fortaleza de Sao Sebastiao)",
        "desc": "Massive 16th-century sea fort commanding the Arabian Sea with stone battlements and cannons.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Nagoa Beach",
        "desc": "Horseshoe-shaped tranquil beach famous for rare African Hoka palm trees and water sports.",
        "type": "Scenic Nature"
      },
      {
        "name": "St. Paul's Church Diu",
        "desc": "Magnificent Baroque architecture adorned with intricate wood carvings and vaulted ceilings.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Naida Caves",
        "desc": "Stunning natural limestone labyrinth caves illuminated by natural sunlit openings.",
        "type": "Scenic Nature"
      },
      {
        "name": "Gangeshwar Mahadev Temple",
        "desc": "Five seaside Shiva lingas naturally washed by the rhythmic waves of the Arabian Sea.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Diu Airport (DIU)"
    ],
    "railwayStations": [
      "Veraval Junction (VRL - 90 km)",
      "Delvada Railway Station (DVA - 12 km)"
    ]
  },
  "delhi": {
    "localAreas": [
      "Connaught Place",
      "South Extension",
      "Saket",
      "Hauz Khas",
      "Karol Bagh",
      "Dwarka",
      "Rohini",
      "Vasant Kunj",
      "Lajpat Nagar",
      "Pitampura",
      "Janakpuri",
      "Mayur Vihar",
      "Chandni Chowk",
      "Aerocity"
    ],
    "touristPlaces": [
      {
        "name": "India Gate & Kartavya Path",
        "desc": "Iconic 42-metre war memorial arch honoring Indian soldiers, surrounded by lawns.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Red Fort (Lal Qila)",
        "desc": "UNESCO World Heritage 17th-century Mughal fortress of red sandstone built by Shah Jahan.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Qutub Minar Complex",
        "desc": "World's tallest brick minaret standing 72.5 metres, built in 1192 AD by Qutb-ud-din Aibak.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Swaminarayan Akshardham Temple",
        "desc": "Sprawling traditional stone temple showcasing 10,000 years of Indian culture and spirituality.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Humayun's Tomb",
        "desc": "First garden-tomb on the Indian subcontinent, precursor to the Taj Mahal.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Lotus Temple (Bahá'í House of Worship)",
        "desc": "Flowerlike white marble architectural masterpiece open to all faiths.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Chandni Chowk & Jama Masjid",
        "desc": "Asia's largest bustling historic spice and street food bazaar.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Indira Gandhi International Airport (DEL)"
    ],
    "railwayStations": [
      "New Delhi Railway Station (NDLS)",
      "Old Delhi (DLI)",
      "Hazrat Nizamuddin (NZM)",
      "Anand Vihar (ANVT)"
    ]
  },
  "varanasi": {
    "localAreas": [
      "Assi Ghat",
      "Dashashwamedh Ghat",
      "Godowlia",
      "Kashi Vishwanath Corridor",
      "Cantt (Varanasi Junction)",
      "Lanka (BHU)",
      "Sigra",
      "Mahmoorganj",
      "Sarnath",
      "Shivpur",
      "Pandeypur",
      "Babatpur Airport Zone",
      "Ramnagar"
    ],
    "touristPlaces": [
      {
        "name": "Kashi Vishwanath Temple Corridor",
        "desc": "Sacred Golden Temple dedicated to Lord Shiva on the holy banks of the Ganges.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Dashashwamedh Ghat & Evening Ganga Aarti",
        "desc": "Mesmerizing daily evening ritual of brass lamps and Vedic chants on the riverbank.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Assi Ghat",
        "desc": "Southernmost ghat known for peaceful morning yoga, Subah-e-Banaras and sunrise boat rides.",
        "type": "Scenic Nature"
      },
      {
        "name": "Sarnath Buddhist Sacred Complex",
        "desc": "Site of Lord Buddha's first sermon, Dhamek Stupa and Ashoka Pillar Lion Capital.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Manikarnika & Harishchandra Ghats",
        "desc": "Ancient sacred cremation ghats symbolizing the eternal cycle of life and salvation (Moksha).",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Ramnagar Fort & Museum",
        "desc": "18th-century royal palace of the Maharaja of Banaras on the eastern bank of the Ganges.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Banaras Hindu University (BHU) & New Vishwanath Temple",
        "desc": "Sprawling heritage university campus and the tallest temple tower in India.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sankat Mochan Hanuman Temple",
        "desc": "Revered temple founded by Goswami Tulsidas, author of the Ramcharitmanas.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Lal Bahadur Shastri International Airport (Babatpur - VNS)"
    ],
    "railwayStations": [
      "Varanasi Junction (BSB)",
      "Banaras (BSBS - Manduadih)",
      "Pt. Deen Dayal Upadhyaya Junction (DDU)"
    ]
  },
  "ayodhya": {
    "localAreas": [
      "Ram Janmabhoomi Complex",
      "Hanuman Garhi",
      "Naya Ghat",
      "Ram Ki Paidi",
      "Tedhi Bazar",
      "Civil Lines",
      "Faizabad Chowk",
      "Deokali",
      "Saryu Riverfront",
      "Ayodhya Dham Station Area",
      "Airport Road"
    ],
    "touristPlaces": [
      {
        "name": "Shri Ram Janmabhoomi Mandir",
        "desc": "Magnificent newly consecrated grand Nagara-style temple at the sacred birthplace of Lord Rama.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Hanuman Garhi Temple",
        "desc": "10th-century cave temple fortress with 76 steps dedicated to Lord Hanuman, protector of Ayodhya.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Kanak Bhawan (Sita-Ram Mahal)",
        "desc": "Exquisite golden palace gifted to Devi Sita by Queen Kaikeyi, adorned with gold crowns.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Saryu Ghat & Ram Ki Paidi",
        "desc": "Majestic riverfront steps on the holy Saryu River where millions celebrate Deepotsav.",
        "type": "Scenic Nature"
      },
      {
        "name": "Nageshwarnath Temple",
        "desc": "Ancient temple established by Kush, son of Lord Rama, dedicated to Lord Shiva.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Gulab Bari & Bahu Begum Mausoleum",
        "desc": "Mughal and Awadhi heritage monuments in adjacent historic Faizabad.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Surya Kund & Bharat Kund",
        "desc": "Sacred water tanks associated with the Sun God and Prince Bharat's tapasya during Rama's exile.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Maharishi Valmiki International Airport Ayodhya Dham (AYJ)"
    ],
    "railwayStations": [
      "Ayodhya Dham Junction (AY)",
      "Ayodhya Cantt (AYC)"
    ]
  },
  "lucknow": {
    "localAreas": [
      "Hazratganj",
      "Gomti Nagar",
      "Indira Nagar",
      "Alambagh",
      "Charbagh",
      "Mahanagar",
      "Aminabad",
      "Vibhuti Khand",
      "Shaheed Path",
      "Ashiyana",
      "Jankipuram",
      "Chaudhary Charan Singh Airport Zone"
    ],
    "touristPlaces": [
      {
        "name": "Bara Imambara & Bhool Bhulaiya",
        "desc": "Monumental 1784 Awadhi palace featuring unsupported vaulted arched hall and confusing labyrinth.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Chota Imambara (Husainabad)",
        "desc": "Ornate silver-embellished mausoleum adorned with Belgian chandeliers and gilded domes.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Rumi Darwaza (Turkish Gate)",
        "desc": "60-foot tall grand gateway constructed under Nawab Asaf-ud-Daula, symbol of Lucknow.",
        "type": "Heritage & Monument"
      },
      {
        "name": "The British Residency",
        "desc": "Historic 1857 Siege of Lucknow battle memorial ruins preserved in picturesque park grounds.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Gomti Riverfront Promenade",
        "desc": "Modern landscaped riverside walkways with illuminated musical fountains and boating.",
        "type": "Scenic Nature"
      },
      {
        "name": "Hazratganj & Aminabad Bazaars",
        "desc": "World capital for authentic Chikankari embroidery, Lucknawi tunday kebabs and Awadhi sweets.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Chaudhary Charan Singh International Airport (Amausi - LKO)"
    ],
    "railwayStations": [
      "Lucknow Charbagh (LKO / LJN)",
      "Gomti Nagar (GTNR)"
    ]
  },
  "prayagraj": {
    "localAreas": [
      "Civil Lines",
      "Sangam Marg",
      "George Town",
      "Ashok Nagar",
      "Katra",
      "Naini",
      "Jhusi",
      "Tagoretown",
      "Allahabad University",
      "Prayagraj Junction Area",
      "Subedarganj",
      "Kareli"
    ],
    "touristPlaces": [
      {
        "name": "Triveni Sangam",
        "desc": "Most sacred confluence of Ganga, Yamuna, and subterranean Saraswati rivers; site of the Kumbh Mela.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Allahabad Fort (Akbar's Fort)",
        "desc": "Imposing 1583 AD sandstone fortress commanding the confluence, housing the sacred Akshayavat tree.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Anand Bhavan & Swaraj Bhavan",
        "desc": "Ancestral estate of the Nehru-Gandhi family, now preserved as an Indian independence museum.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Khusro Bagh",
        "desc": "17th-century walled Mughal garden housing magnificent domed sandstone mausoleums.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Bade Hanuman Ji Mandir",
        "desc": "Unique reclining idol of Lord Hanuman near the Sangam, submerged during annual monsoon floods.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "All Saints Cathedral (Patthar Girja)",
        "desc": "Gothic Revival Victorian cathedral with stained-glass windows and marble choir.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Prayagraj Airport (Bamrauli - IXD)"
    ],
    "railwayStations": [
      "Prayagraj Junction (PRYJ)",
      "Subedarganj (SFG)",
      "Naini Junction (NYN)"
    ]
  },
  "agra": {
    "localAreas": [
      "Tajganj",
      "Fatehabad Road",
      "Sanjay Place",
      "Dayalbagh",
      "Shahganj",
      "Kamla Nagar",
      "Sikandra",
      "Idgah",
      "Agra Cantt",
      "Sadar Bazaar",
      "Raja Ki Mandi"
    ],
    "touristPlaces": [
      {
        "name": "Taj Mahal",
        "desc": "UNESCO World Heritage Site and New 7 Wonder of the World; iconic white marble mausoleum of love.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Agra Fort (Red Fort of Agra)",
        "desc": "Massive 16th-century Mughal red sandstone imperial palace fortress overlooking the Yamuna River.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Fatehpur Sikri",
        "desc": "Emperor Akbar's royal capital city featuring Buland Darwaza and Salim Chishti Dargah.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Mehtab Bagh (Moonlight Garden)",
        "desc": "Charbagh complex on the opposite bank of Yamuna offering sunset views of Taj Mahal.",
        "type": "Scenic Nature"
      },
      {
        "name": "Tomb of I'timād-ud-Daulah (Baby Taj)",
        "desc": "First Mughal structure built entirely of white marble with delicate pietra dura inlay work.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sikandra (Akbar's Tomb)",
        "desc": "Unique multi-tiered red sandstone and marble tomb set in a deer park.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Agra Airport (Kheria - AGR)",
      "Delhi IGI Airport (DEL - 215 km via Yamuna Expressway)"
    ],
    "railwayStations": [
      "Agra Cantt (AGC)",
      "Agra Fort (AF)",
      "Raja Ki Mandi (RKM)"
    ]
  },
  "mathura": {
    "localAreas": [
      "Krishna Janmabhoomi Marg",
      "Dampier Nagar",
      "Goverdhan Chhatikara Road",
      "Cantt Area",
      "Highway Plaza",
      "Vrindavan Cut",
      "Refinery Township",
      "Mathura Junction Area",
      "Vikas Nagar"
    ],
    "touristPlaces": [
      {
        "name": "Shri Krishna Janmabhoomi Temple Complex",
        "desc": "Holy prison cell (Garbha Griha) marking the exact birthplace of Lord Krishna.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Dwarkadhish Temple Mathura",
        "desc": "Vibrant 1814 temple on the Yamuna banks famous for Holi and Jhulan Utsav celebrations.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Vishram Ghat",
        "desc": "The central holy ghat on Yamuna where Lord Krishna rested after slaying the tyrant Kansa.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Mathura Government Museum",
        "desc": "Renowned for ancient Kushana and Gupta era sandstone Buddhist and Brahmanical sculptures.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Govardhan Hill (Parikrama)",
        "desc": "Sacred 21 km pilgrimage path around the sacred hill lifted by Lord Krishna on his finger.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Barsana (Radha Rani Temple)",
        "desc": "Hilltop palace temple dedicated to Shri Radha Rani, famous worldwide for Lathmar Holi.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Agra Airport (AGR - 60 km)",
      "Delhi IGI Airport (DEL - 145 km)"
    ],
    "railwayStations": [
      "Mathura Junction (MTJ)",
      "Mathura Cantt (MRT)"
    ]
  },
  "vrindavan": {
    "localAreas": [
      "Raman Reti",
      "Bhaktivedanta Swami Marg",
      "Prem Mandir Area",
      "ISKCON Temple Road",
      "Bankey Bihari Marg",
      "Sunrakh Road",
      "Chhatikara Road",
      "VIP Road",
      "Kailash Nagar"
    ],
    "touristPlaces": [
      {
        "name": "Bankey Bihari Temple",
        "desc": "The most revered and lively temple in Vrindavan dedicated to Lord Krishna in Tribhanga posture.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Prem Mandir",
        "desc": "Imposing white Italian Carrara marble temple with laser musical fountain shows at dusk.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "ISKCON Temple (Sri Sri Krishna Balaram Mandir)",
        "desc": "Vibrant international center for 24-hour kirtan, Vedic arts, and spiritual discourse.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Nidhivan",
        "desc": "Mystical sacred forest where Lord Krishna is believed to perform divine Raas Leela every night.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Radha Raman Temple",
        "desc": "Ancient 500-year-old temple housing self-manifested Saligram deity of Krishna.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Vaishno Devi Mandir Vrindavan",
        "desc": "Features a colossal 141-foot statue of Goddess Vaishno Devi and cave shrine.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Agra Airport (AGR - 70 km)",
      "Delhi IGI Airport (DEL - 140 km)"
    ],
    "railwayStations": [
      "Mathura Junction (MTJ - 12 km)",
      "Vrindavan Railway Station (BDB)"
    ]
  },
  "kanpur": {
    "localAreas": [
      "Civil Lines",
      "Swaroop Nagar",
      "Mall Road",
      "Kakadeo",
      "Kidwai Nagar",
      "Govind Nagar",
      "Shyam Nagar",
      "Chunni Ganj",
      "Kanpur Central Area",
      "Bithoor Road",
      "Barra",
      "Kalyanpur"
    ],
    "touristPlaces": [
      {
        "name": "Bithoor (Brahmavart Ghat & Valmiki Ashram)",
        "desc": "Sacred birthplace of Luv and Kush on the Ganges, and nerve center of the 1857 uprising.",
        "type": "Heritage & Monument"
      },
      {
        "name": "JK Temple (Juggilal Kamlapat Mandir)",
        "desc": "Unique architectural blend of ancient and modern Hindu temple architecture in white marble.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Allen Forest Zoo (Kanpur Zoo)",
        "desc": "One of India's largest natural habitat zoological reserves with a serene botanical lake.",
        "type": "Scenic Nature"
      },
      {
        "name": "Moti Jheel & Garden",
        "desc": "Historic municipal reservoir lake with landscaped lawns, musical fountains, and evening promenade.",
        "type": "Leisure & Family"
      },
      {
        "name": "Kanpur Memorial Church",
        "desc": "Gothic 1875 church dedicated to British soldiers who perished in the Siege of Cawnpore.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Kanpur Chakeri Airport (KNU)",
      "Lucknow Airport (LKO - 75 km)"
    ],
    "railwayStations": [
      "Kanpur Central (CNB)"
    ]
  },
  "gorakhpur": {
    "localAreas": [
      "Golghar",
      "Civil Lines",
      "Gorakhnath Temple Area",
      "Medical College Road",
      "Mohaddipur",
      "Taramandal",
      "Rapti Nagar",
      "Gorakhpur Junction Area",
      "Airport Road",
      "Padri Bazar"
    ],
    "touristPlaces": [
      {
        "name": "Gorakhnath Temple (Gorakshapeeth)",
        "desc": "Historic headquarters of the Nath monastic order dedicated to Guru Gorakhnath.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Ramgarh Tal Lake",
        "desc": "Sprawling natural lake spanning 1,800 hectares with boating, watersports, and promenade.",
        "type": "Scenic Nature"
      },
      {
        "name": "Gita Press",
        "desc": "World's largest publisher of Hindu religious texts, showcasing original hand-painted scriptures.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Kushinagar Buddhist Pilgrimage (Nearby)",
        "desc": "Site of Lord Buddha's Mahaparinirvana and Nirvana Stupa, 50 km from Gorakhpur.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Veer Bahadur Singh Planetarium",
        "desc": "Modern digital dome planetarium with celestial shows on the banks of Ramgarh Tal.",
        "type": "Leisure & Family"
      }
    ],
    "airports": [
      "Gorakhpur Airport (GOP)"
    ],
    "railwayStations": [
      "Gorakhpur Junction (GKP) - world's second-longest railway platform"
    ]
  },
  "haridwar": {
    "localAreas": [
      "Har Ki Pauri",
      "Shivalik Nagar",
      "Ranipur",
      "Jwalapur",
      "Kankhal",
      "Motichur",
      "Bilkeshwar",
      "BHEL Township",
      "Haridwar Junction Area",
      "Chandighat",
      "Bhupatwala"
    ],
    "touristPlaces": [
      {
        "name": "Har Ki Pauri & Ganga Aarti",
        "desc": "Sacred footprint of Lord Vishnu on the stone bank where thousands attend the evening Ganga Aarti.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Mansa Devi Temple (Bilwa Parvat)",
        "desc": "Hilltop temple dedicated to wish-fulfilling Goddess Mansa, reached via ropeway (Udan Khatola).",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Chandi Devi Temple (Neel Parvat)",
        "desc": "Sacred shrine built in 1929 by Suchat Singh atop the opposite mountain ridge.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Daksha Mahadev Temple (Kankhal)",
        "desc": "Ancient mythological site of King Daksha's Yagna where Goddess Sati immolated herself.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Shanti Kunj Gayatri Parivar",
        "desc": "World spiritual academy for yoga, meditation, and cultural regeneration.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Rajaji National Park (Chilla Range)",
        "desc": "Protected elephant, tiger, and leopard reserve along the Himalayan foothills.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Dehradun Jolly Grant Airport (DED - 38 km)"
    ],
    "railwayStations": [
      "Haridwar Junction (HW)"
    ]
  },
  "dehradun": {
    "localAreas": [
      "Rajpur Road",
      "Clock Tower",
      "Ballupur",
      "Clement Town",
      "Jakhan",
      "Vasant Vihar",
      "Sahastradhara Road",
      "ISBT Dehradun",
      "Dehradun Railway Station Area",
      "Jolly Grant Area"
    ],
    "touristPlaces": [
      {
        "name": "Robber's Cave (Guchhupani)",
        "desc": "Natural limestone river cave where a stream disappears underground and re-emerges.",
        "type": "Scenic Nature"
      },
      {
        "name": "Sahastradhara Natural Sulphur Springs",
        "desc": "Thousands of natural cascading waterfalls with therapeutic sulphur-rich pools.",
        "type": "Scenic Nature"
      },
      {
        "name": "Forest Research Institute (FRI)",
        "desc": "Colonial Greco-Roman architectural masterpiece and botanical museum.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Mindrolling Monastery (Clement Town)",
        "desc": "One of India's largest Tibetan Buddhist centers featuring a 185-foot Great Stupa.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Tapkeshwar Mahadev Temple",
        "desc": "Ancient cave shrine where natural water droplets continuously drip on the Shiva Linga.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Mussoorie Queen of the Hills (Nearby)",
        "desc": "Famous colonial hill station just 32 km uphill offering Kempty Falls and mountain views.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Dehradun Jolly Grant Airport (DED)"
    ],
    "railwayStations": [
      "Dehradun Railway Station (DDN)"
    ]
  },
  "rishikesh": {
    "localAreas": [
      "Tapovan",
      "Laxman Jhula Marg",
      "Ram Jhula",
      "Triveni Ghat",
      "Muni Ki Reti",
      "Dhalwala",
      "AIIMS Rishikesh",
      "Shyampur",
      "Bairaj Road",
      "Shivpuri"
    ],
    "touristPlaces": [
      {
        "name": "Triveni Ghat Maha Aarti",
        "desc": "Grand daily evening river aarti where brass lamps float down the turquoise waters of the Ganga.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Ram Jhula & Laxman Jhula",
        "desc": "Iconic iron suspension footbridges connecting ashrams across the emerald Ganges.",
        "type": "Heritage & Monument"
      },
      {
        "name": "The Beatles Ashram (Chaurasi Kutia)",
        "desc": "Maharishi Mahesh Yogi's ashram where The Beatles composed their White Album in 1968.",
        "type": "Heritage & Monument"
      },
      {
        "name": "White Water River Rafting (Shivpuri)",
        "desc": "World-famous adventure rafting rapids on the Ganges between Kaudiyala and Rishikesh.",
        "type": "Scenic Nature"
      },
      {
        "name": "Neelkanth Mahadev Temple",
        "desc": "Sacred mountain temple where Lord Shiva consumed the Kalakuta poison during Samudra Manthan.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Parmarth Niketan Ashram",
        "desc": "Renowned spiritual haven and yoga center hosting the annual International Yoga Festival.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Dehradun Jolly Grant Airport (DED - 21 km)"
    ],
    "railwayStations": [
      "Yog Nagari Rishikesh (YNRK)",
      "Rishikesh (RKSH)"
    ]
  },
  "amritsar": {
    "localAreas": [
      "Golden Temple Heritage Street",
      "Ranjit Avenue",
      "Mall Road",
      "Lawrence Road",
      "Civil Lines",
      "Majitha Road",
      "Model Town",
      "Amritsar Cantt",
      "Airport Road",
      "Chheharta"
    ],
    "touristPlaces": [
      {
        "name": "Sri Harmandir Sahib (The Golden Temple)",
        "desc": "The holiest Sikh Gurdwara in the world, clad in pure gold foil and surrounded by the sacred Amrit Sarovar.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Wagah Border Beating Retreat Ceremony",
        "desc": "High-octane patriotic military parade ceremony conducted daily at sunset on the Indo-Pak border.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Jallianwala Bagh Memorial",
        "desc": "Historic 1919 massacre site preserving the martyrs' well and bullet marks on brick walls.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Partition Museum (Town Hall)",
        "desc": "World's first museum dedicated to the 1947 partition of India, housing firsthand accounts and relics.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Gobindgarh Fort",
        "desc": "18th-century military fort built by Maharaja Ranjit Singh featuring 7D shows and Punjabi cultural village.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Durgiana Temple (Lakshmi Narayan)",
        "desc": "Historic Hindu temple situated in a holy lake, architectural replica of the Golden Temple.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Sri Guru Ram Dass Jee International Airport (ATQ)"
    ],
    "railwayStations": [
      "Amritsar Junction (ASR)"
    ]
  },
  "ludhiana": {
    "localAreas": [
      "Model Town",
      "Sarabha Nagar",
      "Ferozepur Road",
      "Civil Lines",
      "Pakhowal Road",
      "BRS Nagar",
      "South City",
      "Ghumar Mandi",
      "Ludhiana Junction Area",
      "Dhandari Kalan"
    ],
    "touristPlaces": [
      {
        "name": "Punjab Agricultural University (PAU) Museum",
        "desc": "Rural heritage museum showcasing traditional Punjabi rural life, farming tools, and handicrafts.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Lodhi Fort (Purana Qila)",
        "desc": "500-year-old fort built by Sikandar Lodhi on the banks of the Sutlej River.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Hardy's World Amusement & Water Park",
        "desc": "Major family recreation theme park with roller coasters and water slides.",
        "type": "Leisure & Family"
      },
      {
        "name": "Gurudwara Charan Kamal (Machhiwara)",
        "desc": "Historic Sikh shrine commemorating Guru Gobind Singh Ji's sacred halt.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Ludhiana Sahnewal Airport (LUH)",
      "Chandigarh Airport (IXC - 100 km)"
    ],
    "railwayStations": [
      "Ludhiana Junction (LDH)"
    ]
  },
  "chandigarh": {
    "localAreas": [
      "Sector 17 (City Centre)",
      "Sector 35",
      "Sector 43 (ISBT)",
      "Sector 22",
      "Sector 8 & 9",
      "Sukhna Lake Zone",
      "IT Park Chandigarh",
      "Manimajra",
      "Mohali Phase 1-11",
      "Panchkula Sector 1-20"
    ],
    "touristPlaces": [
      {
        "name": "Rock Garden of Chandigarh",
        "desc": "Nek Chand's world-famous 40-acre sculpture garden created entirely from industrial and domestic waste.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sukhna Lake",
        "desc": "Serene 3 sq km artificial reservoir at the foothills of the Himalayas, popular for boating and jogging.",
        "type": "Scenic Nature"
      },
      {
        "name": "Zakir Hussain Rose Garden",
        "desc": "Asia's largest rose garden spanning 30 acres with 1,600 different species of roses.",
        "type": "Scenic Nature"
      },
      {
        "name": "Capitol Complex (UNESCO World Heritage)",
        "desc": "Le Corbusier's architectural masterpiece housing the High Court, Secretariat, and Open Hand Monument.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Elante Mall & Nexus",
        "desc": "Northern India's premier high-end shopping, dining, and multiplex entertainment destination.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Shaheed Bhagat Singh International Airport Chandigarh (IXC)"
    ],
    "railwayStations": [
      "Chandigarh Junction (CDG)"
    ]
  },
  "bareilly": {
    "localAreas": [
      "Civil Lines",
      "Rajendra Nagar",
      "DD Puram",
      "Rampur Garden",
      "Pilibhit Bypass",
      "Bareilly Cantt",
      "Subhash Nagar",
      "Model Town",
      "Delapeer"
    ],
    "touristPlaces": [
      {
        "name": "Dargah-e-Aala Hazrat (Bareilly Sharif)",
        "desc": "Revered Sufi shrine of Imam Ahmed Raza Khan, global center of the Barelvi movement.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Alakhnath & Trivatinath Temples (Nath Nagari)",
        "desc": "Ancient Shiva temples marking Bareilly's historic identity as the City of Shiva Temples.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Phoenix United Mall & Zari Craft Market",
        "desc": "Famous historical center for authentic Zari-Zardozi gold wire embroidery and Jhumka heritage.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Bareilly Airport (BEK)"
    ],
    "railwayStations": [
      "Bareilly Junction (BE)"
    ]
  },
  "patna": {
    "localAreas": [
      "Boring Road",
      "Bailey Road",
      "Kankarbagh",
      "Fraser Road",
      "Danapur",
      "Patliputra Colony",
      "Rajendra Nagar",
      "Gandhi Maidan",
      "Patna Junction Area",
      "Exhibition Road"
    ],
    "touristPlaces": [
      {
        "name": "Takht Sri Patna Sahib (Gurdwara)",
        "desc": "Birthplace of the tenth Sikh Guru, Guru Gobind Singh Ji, built by Maharaja Ranjit Singh.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Golghar (Granary)",
        "desc": "Massive 1786 beehive-shaped granary offering panoramic views of Patna city and Ganges River.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Bihar Museum",
        "desc": "World-class modern museum dedicated to ancient Magadh history, Mauryan bronzes, and Didarganj Yakshi.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Patna Planetarium (Indira Gandhi Science Complex)",
        "desc": "One of the largest dome planetariums in Asia.",
        "type": "Leisure & Family"
      },
      {
        "name": "Sabhyata Dwar (Civilization Gate)",
        "desc": "32-metre tall sandstone triumphal arch celebrating the glory of ancient Pataliputra.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Jay Prakash Narayan International Airport (PAT)"
    ],
    "railwayStations": [
      "Patna Junction (PNBE)",
      "Danapur (DNR)",
      "Patliputra Junction (PPTA)"
    ]
  },
  "gaya": {
    "localAreas": [
      "Bodhgaya Temple Complex",
      "Kalachakra Ground",
      "Sujata Bypass",
      "Gaya Junction Area",
      "Vishnupad Temple Area",
      "Civil Lines",
      "Rampur",
      "Gaya Airport Road"
    ],
    "touristPlaces": [
      {
        "name": "Mahabodhi Temple Complex (UNESCO Site)",
        "desc": "World-renowned Buddhist shrine marking the holy spot where Prince Siddhartha attained supreme Enlightenment.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Bodhi Tree & Vajrasana (Diamond Throne)",
        "desc": "Sacred descendant of the historic peepal tree under which Buddha meditated for 49 days.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Vishnupad Temple (Gaya)",
        "desc": "Ancient Hindu temple dedicated to Lord Vishnu featuring a 40-cm footprint in solid basalt rock.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Great Buddha Statue (80-foot)",
        "desc": "Colossal seated sandstone Buddha statue unveiled by the Dalai Lama in 1989.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Falgu River Pinda Daan Ghats",
        "desc": "Holy pilgrimage river where millions of Hindus perform ancestral rites for liberation of souls.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Gaya International Airport (GAY)"
    ],
    "railwayStations": [
      "Gaya Junction (GAYA)"
    ]
  },
  "mirzapur": {
    "localAreas": [
      "Vindhyachal Road",
      "Dankinganj",
      "Civil Lines",
      "Shastri Bridge",
      "Chunar Road",
      "Station Road",
      "Lal Diggi"
    ],
    "touristPlaces": [
      {
        "name": "Maa Vindhyavasini Temple (Vindhyachal)",
        "desc": "Premier Shaktipeeth temple on the Ganges where Goddess Durga is worshipped as Vindhyavasini.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Ashtabhuja & Kali Khoh Temples",
        "desc": "Sacred cave temples forming the sacred Trikon Parikrama on the Vindhya hills.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Wyndham & Sirsi Waterfalls",
        "desc": "Cascading natural mountain waterfalls in the Vindhya forest range.",
        "type": "Scenic Nature"
      },
      {
        "name": "Mirzapur Hand-Knotted Carpet Market",
        "desc": "World-famous hand-woven woollen carpets, durries and brass handicrafts.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Varanasi Babatpur Airport (VNS - 65 km)"
    ],
    "railwayStations": [
      "Mirzapur Railway Station (MZP)",
      "Vindhyachal Railway Station (BDL)"
    ]
  },
  "jaunpur": {
    "localAreas": [
      "Olandganj",
      "Shahi Bridge",
      "Line Bazar",
      "Polytechnic Chauraha",
      "Mariahu Road",
      "Shahganj Road",
      "Station Road"
    ],
    "touristPlaces": [
      {
        "name": "Shahi Bridge (Akbari Pul)",
        "desc": "Historic 16th-century stone arch bridge over Gomti River built by Munim Khan under Emperor Akbar.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Shahi Qila (Jaunpur Fort)",
        "desc": "14th-century fortress built by Feroz Shah Tughlaq with Turkish baths and grand gates.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Atala Masjid",
        "desc": "Celebrated 1408 AD Sharqi architectural masterpiece with grand pylon gateways.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Varanasi Babatpur Airport (VNS - 38 km)"
    ],
    "railwayStations": [
      "Jaunpur Junction (JNU)",
      "Jaunpur City (JOP)"
    ]
  },
  "ghazipur": {
    "localAreas": [
      "Lanka Ghazipur",
      "Razadepur",
      "PG College Road",
      "Station Road",
      "Ganga Ghat Road",
      "Mohammadabad Road"
    ],
    "touristPlaces": [
      {
        "name": "Tomb of Lord Cornwallis",
        "desc": "Grand neoclassical marble monument commemorating Governor-General Cornwallis on the Ganges.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Opium Factory Ghazipur",
        "desc": "World's oldest and largest state-owned legal medicinal opium processing plant, founded in 1820.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Varanasi Airport (VNS - 75 km)"
    ],
    "railwayStations": [
      "Ghazipur City (GCT)"
    ]
  },
  "ballia": {
    "localAreas": [
      "Chowk Ballia",
      "Station Road",
      "Tikhampur",
      "Civil Lines",
      "Bhrigu Ashram Road",
      "Bairiya Highway"
    ],
    "touristPlaces": [
      {
        "name": "Bhrigu Mandir & Dadri Mela Ground",
        "desc": "Ancient ashram of Sage Bhrigu and venue of India's second largest cattle and cultural fair.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Suraha Tal Bird Sanctuary",
        "desc": "Natural 34 sq km oval freshwater lake hosting thousands of migratory Siberian birds.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Patna Airport (PAT - 130 km)",
      "Varanasi Airport (VNS - 145 km)"
    ],
    "railwayStations": [
      "Ballia Railway Station (BUI)"
    ]
  },
  "azamgarh": {
    "localAreas": [
      "Chowk Azamgarh",
      "Civil Lines",
      "Bilariyaganj Road",
      "Sidhari",
      "Raidopur",
      "Station Road",
      "Sagri Road"
    ],
    "touristPlaces": [
      {
        "name": "Durvasa Rishi Ashram",
        "desc": "Confluence of Tons and Majhuee rivers where Sage Durvasa meditated in ancient times.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Nizamabad Black Pottery Craft Center",
        "desc": "GI-tagged unique black terracotta pottery with silver floral etchings.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Varanasi Airport (VNS - 95 km)",
      "Gorakhpur Airport (GOP - 105 km)"
    ],
    "railwayStations": [
      "Azamgarh Railway Station (AMH)"
    ]
  },
  "sultanpur": {
    "localAreas": [
      "Civil Lines",
      "Golaghat",
      "Payagipur Chauraha",
      "Amethi Road",
      "Kadipur Road",
      "Station Area"
    ],
    "touristPlaces": [
      {
        "name": "Victoria Manzil & Gomti Riverfront",
        "desc": "Historic riverside promenade and colonial palace on the serene Gomti.",
        "type": "Scenic Nature"
      },
      {
        "name": "Parijaat Vriksha",
        "desc": "Ancient sacred tree worshipped by devotees for prosperity and peace.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Ayodhya Airport (AYJ - 65 km)",
      "Varanasi Airport (VNS - 145 km)"
    ],
    "railwayStations": [
      "Sultanpur Junction (SLN)"
    ]
  },
  "rae-bareli": {
    "localAreas": [
      "Civil Lines",
      "Modern Coach Factory",
      "Canal Road",
      "Lucknow Highway",
      "Feroze Gandhi Nagar",
      "Station Road"
    ],
    "touristPlaces": [
      {
        "name": "Modern Coach Factory (Lalganj)",
        "desc": "India's most advanced automated railway passenger coach manufacturing plant.",
        "type": "Shopping & Culture"
      },
      {
        "name": "Samaspur Bird Sanctuary",
        "desc": "Protected wetland lake home to 250+ migratory waterfowl species.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Lucknow Airport (LKO - 82 km)"
    ],
    "railwayStations": [
      "Rae Bareli Junction (RBL)"
    ]
  },
  "sitapur": {
    "localAreas": [
      "Eye Hospital Road",
      "Civil Lines",
      "Naimisharanya Highway",
      "Station Road",
      "Lalbagh"
    ],
    "touristPlaces": [
      {
        "name": "Naimisharanya (Chakra Tirth & Vyas Gaddi)",
        "desc": "Ancient forest pilgrimage where 88,000 rishis performed tapasya and Sage Vyasa penned the 18 Puranas.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Lalita Devi Temple",
        "desc": "Celebrated Shaktipeeth shrine where the heart of Goddess Sati is venerated.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Lucknow Airport (LKO - 90 km)"
    ],
    "railwayStations": [
      "Sitapur Junction (STP)"
    ]
  },
  "barabanki": {
    "localAreas": [
      "Deva Road",
      "Civil Lines",
      "Lucknow-Faizabad Highway",
      "Satrikh Road",
      "Somaiya Nagar"
    ],
    "touristPlaces": [
      {
        "name": "Dargah Haji Waris Ali Shah (Dewa Sharif)",
        "desc": "Renowned Sufi shrine of universal love and brotherhood, famous for annual international Holi fair.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Parijaat Tree (Kintoor)",
        "desc": "Unique mythological sacred tree believed to have been brought from heaven by Lord Krishna.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Lucknow Airport (LKO - 42 km)"
    ],
    "railwayStations": [
      "Barabanki Junction (BBK)"
    ]
  },
  "unnao": {
    "localAreas": [
      "Civil Lines",
      "Kanpur-Lucknow Highway",
      "Akrampur",
      "Shuklaganj",
      "Nawabganj",
      "Station Road"
    ],
    "touristPlaces": [
      {
        "name": "Nawabganj Bird Sanctuary (Shahid Chandra Shekhar Azad)",
        "desc": "Major wetland sanctuary hosting migratory Greylag geese, pintails and Siberian cranes.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Kanpur Airport (KNU - 25 km)",
      "Lucknow Airport (LKO - 55 km)"
    ],
    "railwayStations": [
      "Unnao Junction (ON)"
    ]
  },
  "chunar": {
    "localAreas": [
      "Fort Marg",
      "Ganga Ghat",
      "Durgawati Road",
      "Ceramic Colony",
      "Station Road"
    ],
    "touristPlaces": [
      {
        "name": "Chunar Fort",
        "desc": "Formidable 11th-century cliff fortress overlooking the Ganga river, held by Babur, Sher Shah Suri and Warren Hastings.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Chunar Terracotta Pottery Bazaars",
        "desc": "GI-tagged red clay glazed and terracotta ceramic crafts.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Varanasi Airport (VNS - 45 km)"
    ],
    "railwayStations": [
      "Chunar Junction (CAR)"
    ]
  },
  "sonbhadra": {
    "localAreas": [
      "Robertsganj",
      "Civil Lines",
      "Chopan",
      "Rihand Nagar",
      "Obra",
      "Renukoot",
      "Dala"
    ],
    "touristPlaces": [
      {
        "name": "Rihand Dam (Govind Ballabh Pant Sagar)",
        "desc": "One of India's largest man-made reservoirs feeding major hydroelectric and thermal projects.",
        "type": "Scenic Nature"
      },
      {
        "name": "Vijaygarh Fort",
        "desc": "Ancient 5th-century hilltop fortress known for cave rock paintings and perennial ponds.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Salkhan Fossil Park",
        "desc": "Prehistoric fossil park with 1.4 billion-year-old stromatolite tree ring fossils.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Varanasi Airport (VNS - 110 km)"
    ],
    "railwayStations": [
      "Robertsganj (RBGJ)",
      "Chopan (CPU)"
    ]
  },
  "bangalore": {
    "localAreas": [
      "Indiranagar",
      "Koramangala",
      "Whitefield",
      "HSR Layout",
      "Electronic City",
      "Jayanagar",
      "Marathahalli",
      "Bellandur",
      "Malleshwaram",
      "Hebbal",
      "JP Nagar",
      "MG Road",
      "Yelahanka",
      "Kempegowda Airport Road"
    ],
    "touristPlaces": [
      {
        "name": "Bangalore Palace",
        "desc": "19th-century Tudor-style royal palace built by Chamaraja Wadiyar with stained glass and fortified towers.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Lalbagh Botanical Garden",
        "desc": "240-acre garden commissioned by Hyder Ali featuring iconic glass house and centuries-old trees.",
        "type": "Scenic Nature"
      },
      {
        "name": "Cubbon Park & Vidhana Soudha",
        "desc": "300-acre green lung of the city facing Karnataka's grand Neo-Dravidian legislative palace.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Bannerghatta Biological Park",
        "desc": "Wild safari park with tigers, lions, and India's first butterfly enclosure.",
        "type": "Scenic Nature"
      },
      {
        "name": "ISKCON Temple Bangalore (Hare Krishna Hill)",
        "desc": "One of the world's largest modern Vedic temple complexes atop a granite hillock.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Nandi Hills (Nearby)",
        "desc": "Picturesque hill fortress at 4,850 ft elevation popular for sunrise clouds and Tipu's Drop.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Kempegowda International Airport Bengaluru (BLR)"
    ],
    "railwayStations": [
      "KSR Bengaluru City Junction (SBC)",
      "Yesvantpur Junction (YPR)",
      "Bangalore Cantt (BNC)"
    ]
  },
  "hyderabad": {
    "localAreas": [
      "Banjara Hills",
      "Jubilee Hills",
      "Hitec City",
      "Gachibowli",
      "Madhapur",
      "Kondapur",
      "Begumpet",
      "Kukatpally",
      "Charminar",
      "Ameerpet",
      "Miyapur",
      "Somajiguda",
      "Uppal",
      "Shamshabad Airport Zone"
    ],
    "touristPlaces": [
      {
        "name": "Charminar & Laad Bazaar",
        "desc": "Iconic 1591 AD mosque with four 56-metre minarets, center of historic pearl and bangle markets.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Golconda Fort & Sound-Light Show",
        "desc": "Spectacular 16th-century diamond-trading hill fortress famous for acoustic echoes and Fateh Darwaza.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Ramoji Film City",
        "desc": "Guinness World Record largest film studio complex spanning 2,000 acres of movie sets.",
        "type": "Leisure & Family"
      },
      {
        "name": "Hussain Sagar Lake & Buddha Statue",
        "desc": "Heart-shaped lake featuring a monolith 18-metre white granite Buddha statue on Gibraltar Rock.",
        "type": "Scenic Nature"
      },
      {
        "name": "Chowmahalla Palace",
        "desc": "Opulent 18th-century palace of the Nizams of Hyderabad adorned with Belgian crystal chandeliers.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Salar Jung Museum",
        "desc": "One of the world's premier one-man art collections including the famous Veiled Rebecca marble statue.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Rajiv Gandhi International Airport (Shamshabad - HYD)"
    ],
    "railwayStations": [
      "Secunderabad Junction (SC)",
      "Hyderabad Deccan (Nampally - HYB)",
      "Kacheguda (KCG)"
    ]
  },
  "secunderabad": {
    "localAreas": [
      "Paradise Circle",
      "Clock Tower",
      "Marredpally",
      "Trimulgherry",
      "Sainikpuri",
      "Alwal",
      "Begumpet",
      "Bowenpally",
      "Karkhana",
      "Malkajgiri",
      "Tarnaka"
    ],
    "touristPlaces": [
      {
        "name": "Secunderabad Clock Tower",
        "desc": "Heritage 1860 colonial clock tower surrounded by landscaped public gardens.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Trimulgherry Fort & Entrenchment",
        "desc": "Historic 19th-century British military garrison fortress with deep moats.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Rashtrapati Nilayam (Presidential Retreat)",
        "desc": "Official southern retreat of the President of India featuring herbal gardens and stepwells.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Rajiv Gandhi International Airport (HYD - 35 km)"
    ],
    "railwayStations": [
      "Secunderabad Junction (SC)"
    ]
  },
  "chennai": {
    "localAreas": [
      "T Nagar",
      "Anna Nagar",
      "Adyar",
      "Velachery",
      "Mylapore",
      "Nungambakkam",
      "Guindy",
      "Besant Nagar",
      "OMR (IT Corridor)",
      "Porur",
      "Tambaram",
      "Alwarpet",
      "Kilpauk",
      "Airport Area"
    ],
    "touristPlaces": [
      {
        "name": "Marina Beach",
        "desc": "World's second longest natural urban beach spanning 13 km along the Bay of Bengal.",
        "type": "Scenic Nature"
      },
      {
        "name": "Kapaleeshwarar Temple (Mylapore)",
        "desc": "7th-century Dravidian architectural temple dedicated to Lord Shiva with an ornate rainbow gopuram.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "San Thome Cathedral Basilica",
        "desc": "Neo-Gothic 16th-century Catholic shrine built directly over the tomb of St. Thomas the Apostle.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Fort St. George & Museum",
        "desc": "First English fortress in India, established in 1644, now seat of Tamil Nadu governance.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Guindy National Park & Snake Park",
        "desc": "Unique protected forest sanctuary situated entirely inside the metropolitan city limits.",
        "type": "Scenic Nature"
      },
      {
        "name": "Mahabalipuram UNESCO Shore Temple (Nearby)",
        "desc": "7th-century rock-cut monuments, monolithic rathas and beach shore temples just 50 km away.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Chennai International Airport (Meenambakkam - MAA)"
    ],
    "railwayStations": [
      "Chennai Central (MAS)",
      "Chennai Egmore (MS)",
      "Tambaram (TBM)"
    ]
  },
  "mumbai": {
    "localAreas": [
      "Bandra West",
      "Juhu",
      "Andheri East & West",
      "Colaba",
      "Marine Drive",
      "Nariman Point",
      "Dadar",
      "Powai",
      "Borivali",
      "Goregaon",
      "Lower Parel",
      "Ghatkopar",
      "Chembur",
      "Malad",
      "Chhatrapati Shivaji Airport Zone"
    ],
    "touristPlaces": [
      {
        "name": "Gateway of India",
        "desc": "Iconic 26-metre yellow basalt triumphal arch built in 1911 overlooking the Arabian Sea harbour.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Marine Drive (Queen's Necklace)",
        "desc": "Famous 3.6 km C-shaped coastal boulevard sparkling with street lights at night.",
        "type": "Scenic Nature"
      },
      {
        "name": "Chhatrapati Shivaji Maharaj Terminus (CSMT)",
        "desc": "UNESCO World Heritage Victorian Gothic railway headquarters built in 1887.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Elephanta Caves",
        "desc": "UNESCO rock-cut 5th-century cave temples dedicated to Lord Shiva on Elephanta Island.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Siddhivinayak Temple (Prabhadevi)",
        "desc": "Legendary Ganesha temple visited by millions of devotees, leaders, and Bollywood stars.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Bandra-Worli Sea Link",
        "desc": "Engineering marvel 8-lane cable-stayed bridge spanning 5.6 km across Mahim Bay.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Juhu Beach & Street Food Promenade",
        "desc": "Lively coastal beach celebrated for Mumbai pav bhaji, bhel puri, and sunset crowds.",
        "type": "Leisure & Family"
      }
    ],
    "airports": [
      "Chhatrapati Shivaji Maharaj International Airport (BOM)"
    ],
    "railwayStations": [
      "CSMT (CSTM)",
      "Mumbai Central (MMCT)",
      "Bandra Terminus (BDTS)",
      "Lokmanya Tilak Terminus (LTT)"
    ]
  },
  "pune": {
    "localAreas": [
      "Koregaon Park",
      "Kalyani Nagar",
      "Viman Nagar",
      "Hinjewadi IT Park",
      "Baner",
      "Aundh",
      "Kothrud",
      "Shivaji Nagar",
      "Wakad",
      "Magarpatta City",
      "Hadapsar",
      "Bavdhan",
      "Pimpri-Chinchwad"
    ],
    "touristPlaces": [
      {
        "name": "Shaniwar Wada",
        "desc": "1732 AD fortified palace seat of the Peshwa rulers of the Maratha Empire.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Aga Khan Palace",
        "desc": "Italianate royal palace where Mahatma Gandhi and Kasturba Gandhi were interned in 1942.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sinhagad Fort (Lion Fort)",
        "desc": "Mountain fortress perched on a cliff at 4,300 ft, site of Tanaji Malusare's heroic 1670 battle.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Dagdusheth Halwai Ganpati Temple",
        "desc": "Beloved Ganesha temple celebrated for gold-embossed deities and festival splendour.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Osho International Meditation Resort",
        "desc": "Sprawling 28-acre zen garden oasis in Koregaon Park attracting seekers globally.",
        "type": "Leisure & Family"
      },
      {
        "name": "Lonavala & Khandala Ghats (Nearby)",
        "desc": "Lush monsoon waterfalls, viewpoints, and chikki bazaars just 60 km away.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Pune International Airport (Lohegaon - PNQ)"
    ],
    "railwayStations": [
      "Pune Junction (PUNE)",
      "Shivajinagar (SVJR)"
    ]
  },
  "madurai": {
    "localAreas": [
      "KK Nagar",
      "Anna Nagar",
      "Simmakkal",
      "Goripalayam",
      "TVS Nagar",
      "Mattuthavani",
      "Meenakshi Amman Temple Zone",
      "Madurai Airport Area",
      "Villapuram"
    ],
    "touristPlaces": [
      {
        "name": "Arulmigu Meenakshi Sundareswarar Temple",
        "desc": "Ancient architectural marvel with 14 towering colourful gopurams and Hall of 1000 Pillars.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Thirumalai Nayakkar Mahal",
        "desc": "1636 AD palace built by King Tirumala Nayaka with gigantic white pillars and sound-light shows.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Alagar Kovil (Kallazhagar Temple)",
        "desc": "Hill temple dedicated to Lord Vishnu set amidst the picturesque Alagar hills.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Gandhi Memorial Museum (Tamukkam Palace)",
        "desc": "Preserves the blood-stained dhoti worn by Mahatma Gandhi during his assassination.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Vandiyur Mariamman Teppakulam",
        "desc": "Giant temple tank spanning 16 acres with a central island mandapam.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Madurai International Airport (IXM)"
    ],
    "railwayStations": [
      "Madurai Junction (MDU)"
    ]
  },
  "rameshwaram": {
    "localAreas": [
      "Ramanathaswamy Temple Marg",
      "Agni Theertham",
      "Dhanushkodi Road",
      "Goswami Madam",
      "Railway Station Area",
      "Pamban Bridge Gateway",
      "Mukundarayar Chathiram"
    ],
    "touristPlaces": [
      {
        "name": "Ramanathaswamy Temple & 22 Theerthams",
        "desc": "One of the 12 sacred Jyotirlingas and Char Dham pilgrimages famous for the world's longest corridor hall.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Dhanushkodi Ghost Town & Ram Setu Point",
        "desc": "The meeting point of the Bay of Bengal and Indian Ocean where Rama built the floating stone bridge.",
        "type": "Scenic Nature"
      },
      {
        "name": "Pamban Sea Bridge",
        "desc": "India's first sea bridge opened in 1914 with cantilever spans for shipping traffic.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Dr. APJ Abdul Kalam National Memorial",
        "desc": "Inspiring memorial museum honouring the Missile Man and former President of India.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Agni Theertham Beach",
        "desc": "Calm holy sea waters where millions take a holy dip before entering the main temple.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Madurai Airport (IXM - 175 km)"
    ],
    "railwayStations": [
      "Rameswaram Railway Station (RMM)"
    ]
  },
  "kanyakumari": {
    "localAreas": [
      "Vivekananda Rock Ferry Road",
      "Sunset View Point",
      "Beach Road",
      "Kovalam Road",
      "Cape Comorin",
      "Railway Station Area",
      "Marthandam Link"
    ],
    "touristPlaces": [
      {
        "name": "Vivekananda Rock Memorial",
        "desc": "Sacred monument built on a sea rock island where Swami Vivekananda attained enlightenment.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Thiruvalluvar Statue (133-foot)",
        "desc": "Towering stone statue of the legendary Tamil poet and philosopher on adjacent sea rock.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Triveni Sangam of 3 Oceans",
        "desc": "Southernmost tip of mainland India where Indian Ocean, Arabian Sea and Bay of Bengal converge.",
        "type": "Scenic Nature"
      },
      {
        "name": "Bhagavathy Amman Temple",
        "desc": "3,000-year-old sea shrine dedicated to Goddess Kanya Kumari featuring a sparkling diamond nose ring.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Sunset & Sunrise View Point",
        "desc": "Rare coastal location where one can view both sunrise and sunset from the exact same beach.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Trivandrum International Airport (TRV - 90 km)"
    ],
    "railwayStations": [
      "Kanyakumari Railway Station (CAPE)",
      "Nagercoil Junction (NCJ - 16 km)"
    ]
  },
  "pondicherry": {
    "localAreas": [
      "White Town (French Quarter)",
      "Promenade Beach",
      "Heritage Town",
      "Auroville",
      "Mission Street",
      "Lawspet",
      "Muthialpet",
      "ECR Coastal Road",
      "Goubert Market"
    ],
    "touristPlaces": [
      {
        "name": "Sri Aurobindo Ashram",
        "desc": "Spiritual retreat founded by Sri Aurobindo and The Mother, promoting integral yoga.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Auroville & Matrimandir",
        "desc": "Universal experimental township featuring a golden sphere meditation sanctuary.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Promenade Beach (Rock Beach)",
        "desc": "1.5 km sea-facing boulevard lined with French colonial villas, cafes, and statues.",
        "type": "Scenic Nature"
      },
      {
        "name": "Paradise Beach & Chunnambar Boat House",
        "desc": "Golden sand island beach reached by backwater boat cruise along the Chunnambar river.",
        "type": "Scenic Nature"
      },
      {
        "name": "Basilica of the Sacred Heart of Jesus",
        "desc": "Stunning Gothic Revival church with rare stained glass panels depicting Jesus' life.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Puducherry Airport (PNY)",
      "Chennai International Airport (MAA - 145 km)"
    ],
    "railwayStations": [
      "Puducherry Railway Station (PDY)"
    ]
  },
  "gwalior": {
    "localAreas": [
      "Lashkar",
      "Morar",
      "City Center",
      "Padao",
      "Fort Road",
      "Maharaj Bada",
      "Jiwaji Ganj",
      "DD Nagar",
      "Gwalior Junction Area",
      "Airport Road"
    ],
    "touristPlaces": [
      {
        "name": "Gwalior Fort (Pearl of Indian Fortresses)",
        "desc": "Imposing 8th-century cliff fortress described by Mughal Emperor Babur as the pearl among Indian forts.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Jai Vilas Palace & Scindia Museum",
        "desc": "Magnificent European-style palace featuring a 3,500 kg chandelier and silver model train banqueting table.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Teli Ka Mandir & Sas Bahu Temple",
        "desc": "11th-century high-towered stone temples known for intricate carvings and Dravidian shikhara.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Tomb of Tansen",
        "desc": "Mausoleum of the legendary court musician of Emperor Akbar, venue of annual Tansen Music Festival.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sun Temple (Surya Mandir)",
        "desc": "Inspired by Konark Sun Temple, built in red sandstone and white marble by the Birla family.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Gwalior Airport (Rajmata Vijaya Raje Scindia - GWL)"
    ],
    "railwayStations": [
      "Gwalior Junction (GWL)"
    ]
  },
  "bhopal": {
    "localAreas": [
      "MP Nagar",
      "Arera Colony",
      "New Market",
      "Hoshangabad Road",
      "Kolar Road",
      "Shahpura",
      "TT Nagar",
      "Bairagarh",
      "Shamla Hills",
      "Bhopal Junction Area",
      "Airport Road"
    ],
    "touristPlaces": [
      {
        "name": "Upper Lake (Bhojtal) & Van Vihar",
        "desc": "Asia's largest artificial lake built by Raja Bhoj, bordered by open-air national park and drive-through zoo.",
        "type": "Scenic Nature"
      },
      {
        "name": "Taj-ul-Masajid",
        "desc": "One of the largest mosques in Asia with colossal pink minarets, marble domes and expansive courtyard.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sanchi Stupa (UNESCO World Heritage)",
        "desc": "World's best-preserved 3rd-century BC Buddhist Great Stupa commissioned by Emperor Ashoka, 45 km away.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Bhimbetka Rock Shelters (UNESCO Site)",
        "desc": "30,000-year-old Stone Age cave paintings showcasing early human life, 45 km away.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Bharat Bhavan & Tribal Museum",
        "desc": "Multi-arts cultural complex and celebrated indigenous tribal lifestyle gallery.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Raja Bhoj International Airport (BHO)"
    ],
    "railwayStations": [
      "Bhopal Junction (BPL)",
      "Rani Kamlapati Station (RKMP - Habibganj)"
    ]
  },
  "indore": {
    "localAreas": [
      "Vijay Nagar",
      "Palasia",
      "MG Road",
      "Rajwada",
      "Chappan Dukan",
      "Super Corridor",
      "AB Road",
      "Annapurna",
      "Bhawarkua",
      "Devi Ahilya Bai Holkar Airport Area",
      "Bicholi Mardana"
    ],
    "touristPlaces": [
      {
        "name": "Rajwada Palace",
        "desc": "Seven-storey historic Holkar dynasty palace combining Maratha, Mughal, and French architecture.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Lal Bagh Palace",
        "desc": "Versailles-inspired royal palace with coin collections, Baroque dining halls and English gardens.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sarafa Bazaar & Chappan Dukan",
        "desc": "India's cleanest city famous for midnight street food, Garadu, Poha Jalebi and sweets.",
        "type": "Shopping & Culture"
      },
      {
        "name": "Kanch Mandir (Glass Temple)",
        "desc": "Intricately crafted Jain temple with walls, ceilings and pillars made entirely of Belgium glass.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Patalpani Waterfall (Nearby)",
        "desc": "Scenic 300-foot natural waterfall surrounded by lush green hills in the monsoons.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Devi Ahilya Bai Holkar International Airport (IDR)"
    ],
    "railwayStations": [
      "Indore Junction (INDB)"
    ]
  },
  "ujjain": {
    "localAreas": [
      "Mahakaleshwar Temple Marg",
      "Freeganj",
      "Ramghat",
      "Nanakheda",
      "Dewas Road",
      "Kshipra Riverfront",
      "Kal Bhairav Marg",
      "Ujjain Junction Area",
      "Chintaman Ganesh Road"
    ],
    "touristPlaces": [
      {
        "name": "Mahakaleshwar Jyotirlinga Temple & Mahakal Lok Corridor",
        "desc": "One of the 12 sacred Jyotirlingas, famous for the daily Bhasma Aarti and 900-metre Mahakal Lok.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Kal Bhairav Temple",
        "desc": "Unique centuries-old temple where liquor is traditionally offered to the fierce guardian deity.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Ram Ghat on Holy Kshipra River",
        "desc": "The primary bathing ghat for the legendary Kumbh Mela (Simhastha), venue of daily evening aartis.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Harsiddhi Mata Temple",
        "desc": "Revered Shaktipeeth featuring two colossal 50-foot lamp towers (Deepa Stambhas) lit with oil.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Vedh Shala (Jantar Mantar Ujjain)",
        "desc": "1725 astronomical masonry observatory constructed by Maharaja Jai Singh II.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Indore Airport (IDR - 55 km)"
    ],
    "railwayStations": [
      "Ujjain Junction (UJN)"
    ]
  },
  "raipur": {
    "localAreas": [
      "Pandri",
      "Telibandha (Marine Drive)",
      "Shankar Nagar",
      "VIP Road",
      "Samta Colony",
      "Jaistambh Chowk",
      "Naya Raipur (Atal Nagar)",
      "Swami Vivekananda Airport Zone",
      "Tatibandh"
    ],
    "touristPlaces": [
      {
        "name": "Swami Vivekananda Sarovar (Budha Talab)",
        "desc": "City center lake featuring a 37-foot bronze statue of Swami Vivekananda and evening fountains.",
        "type": "Scenic Nature"
      },
      {
        "name": "Marine Drive Telibandha Lake",
        "desc": "Vibrant illuminated promenade with open gyms, jogging tracks, and food street stalls.",
        "type": "Leisure & Family"
      },
      {
        "name": "Purkhouti Muktangan (Naya Raipur)",
        "desc": "Open-air 200-acre cultural park showcasing Chhattisgarh tribal huts, dances, and art.",
        "type": "Shopping & Culture"
      },
      {
        "name": "Nandan Van Jungle Safari (Naya Raipur)",
        "desc": "Asia's largest man-made safari park featuring tiger, lion, bear and herbivore enclosures.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Swami Vivekananda Airport Raipur (RPR)"
    ],
    "railwayStations": [
      "Raipur Junction (R)"
    ]
  },
  "nashik": {
    "localAreas": [
      "College Road",
      "Gangapur Road",
      "Mahatma Nagar",
      "Indira Nagar",
      "Panchavati",
      "Dwarka Circle",
      "CIDCO",
      "Nashik Road",
      "Trimbak Road",
      "Govind Nagar",
      "Ozar Airport Area"
    ],
    "touristPlaces": [
      {
        "name": "Trimbakeshwar Jyotirlinga Temple (Nearby)",
        "desc": "One of the 12 holy Jyotirlingas of Lord Shiva and origin point of sacred Godavari River, 28 km away.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Panchavati & Sita Gufa",
        "desc": "Sacred site on Godavari where Lord Rama, Sita and Lakshmana resided during exile.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Kalaram Temple",
        "desc": "1782 black stone temple dedicated to Lord Rama, fine example of Peshwa architecture.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Sula Vineyards & Wine Tasting Tours",
        "desc": "India's wine capital offering vineyard tours, barrel tastings, and Italian dining.",
        "type": "Leisure & Family"
      },
      {
        "name": "Muktidham Temple",
        "desc": "Pure white Makrana marble temple with replicas of all 12 Jyotirlingas and 18 chapters of Gita.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Nashik Airport (Ozar - ISK)",
      "Mumbai Airport (BOM - 165 km)"
    ],
    "railwayStations": [
      "Nashik Road (NK)"
    ]
  },
  "aurangabad": {
    "localAreas": [
      "CIDCO",
      "Prozone Mall Area",
      "Jalna Road",
      "Kranti Chowk",
      "Garkheda",
      "Waluj MIDC",
      "Beed Bypass",
      "Chikalthana Airport Area",
      "Usmanpura"
    ],
    "touristPlaces": [
      {
        "name": "Ajanta Caves (UNESCO World Heritage)",
        "desc": "World-famous 30 rock-cut Buddhist cave monuments adorned with 2nd-century BC frescoes.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Ellora Caves & Kailasa Temple (UNESCO Site)",
        "desc": "Largest monolithic rock excavation in the world carved out of a single basalt cliff.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Bibi Ka Maqbara",
        "desc": "17th-century marble mausoleum built by Prince Azam Shah, known as the 'Taj of the Deccan'.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Daulatabad Fort (Devagiri)",
        "desc": "Impregnable 12th-century medieval hill fortress with a confusing dark maze (Bhool Bhulaiya).",
        "type": "Heritage & Monument"
      },
      {
        "name": "Grishneshwar Jyotirlinga (Nearby)",
        "desc": "The 12th and final holy Jyotirlinga of Lord Shiva, located adjacent to Ellora Caves.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Chhatrapati Sambhaji Nagar Airport (Chikalthana - IXU)"
    ],
    "railwayStations": [
      "Aurangabad Railway Station (AWB)"
    ]
  },
  "jaipur": {
    "localAreas": [
      "C-Scheme",
      "Malviya Nagar",
      "Vaishali Nagar",
      "Mansarovar",
      "Tonk Road",
      "Raja Park",
      "MI Road",
      "Bani Park",
      "Bapu Nagar",
      "Jaipur Airport Zone",
      "Ajmer Road"
    ],
    "touristPlaces": [
      {
        "name": "Hawa Mahal (Palace of Winds)",
        "desc": "1799 pink sandstone facade with 953 honeycomb windows designed for royal women.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Amber Fort & Palace (Amer)",
        "desc": "Hilltop Rajput fortress of pale yellow and pink sandstone featuring the opulent Sheesh Mahal.",
        "type": "Heritage & Monument"
      },
      {
        "name": "City Palace Jaipur",
        "desc": "Sprawling royal palace complex blending Rajasthani and Mughal architectural courtyards.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Jantar Mantar (UNESCO Site)",
        "desc": "World's largest stone astronomical observatory featuring the giant Vrihat Samrat Yantra sundial.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Nahargarh & Jaigarh Forts",
        "desc": "Hill fortresses overlooking the Pink City and housing Jaivana, the world's largest cannon on wheels.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Jal Mahal (Water Palace)",
        "desc": "Romantic 18th-century palace floating in the center of the serene Man Sagar Lake.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Jaipur International Airport (JAI)"
    ],
    "railwayStations": [
      "Jaipur Junction (JP)",
      "Gandhinagar Jaipur (GADJ)"
    ]
  },
  "udaipur": {
    "localAreas": [
      "City Palace Complex",
      "Fateh Sagar Lake Road",
      "Lake Pichola Ring",
      "Sukhadia Circle",
      "Panchwati",
      "Hiran Magri",
      "Saheliyon Ki Bari Marg",
      "Udaipur Airport Road"
    ],
    "touristPlaces": [
      {
        "name": "City Palace Udaipur",
        "desc": "Rajasthan's largest royal palace complex with grand peacock courtyards overlooking Lake Pichola.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Lake Pichola & Taj Lake Palace",
        "desc": "Picturesque freshwater lake featuring boat cruises to the white marble Jag Mandir and Lake Palace.",
        "type": "Scenic Nature"
      },
      {
        "name": "Jagdish Temple",
        "desc": "1651 AD Indo-Aryan temple dedicated to Lord Vishnu with richly carved stone pillars.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Saheliyon Ki Bari",
        "desc": "Historic royal garden designed with lotus pools, marble pavilions and elephant fountains.",
        "type": "Scenic Nature"
      },
      {
        "name": "Monsoon Palace (Sajjangarh Fort)",
        "desc": "Hilltop white marble palace overlooking the Aravalli hills, famous for panoramic sunsets.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Maharana Pratap Airport Udaipur (UDR)"
    ],
    "railwayStations": [
      "Udaipur City Railway Station (UDZ)"
    ]
  },
  "mount-abu": {
    "localAreas": [
      "Nakki Lake Promenade",
      "Dilwara Temple Road",
      "Sunset Point",
      "Guru Shikhar Highway",
      "Achalgarh",
      "Mall Road",
      "Polo Ground Area"
    ],
    "touristPlaces": [
      {
        "name": "Dilwara Jain Temples",
        "desc": "World's finest 11th-13th century white marble temples renowned for astonishingly intricate stone carvings.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Nakki Lake & Toad Rock",
        "desc": "Sacred artificial lake surrounded by hills and whimsical rock formations, with pedal boating.",
        "type": "Scenic Nature"
      },
      {
        "name": "Guru Shikhar Peak",
        "desc": "Highest point of the Aravalli Range at 5,650 ft offering panoramic views and Dattatreya Temple.",
        "type": "Scenic Nature"
      },
      {
        "name": "Sunset Point Mount Abu",
        "desc": "Southwestern viewpoint celebrated for magical orange sunset views over the mountain valley.",
        "type": "Scenic Nature"
      },
      {
        "name": "Achalgarh Fort & Achaleshwar Mahadev",
        "desc": "Medieval fort containing a toe of Lord Shiva worshipped in a natural subterranean chasm.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Udaipur Airport (UDR - 175 km)",
      "Ahmedabad Airport (AMD - 225 km)"
    ],
    "railwayStations": [
      "Abu Road Railway Station (ABR - 28 km)"
    ]
  },
  "shirdi": {
    "localAreas": [
      "Samadhi Mandir Complex",
      "Pimpalwadi Road",
      "Nagar-Manmad Highway",
      "Sai Ashram Area",
      "Dwarkamai Marg",
      "Shirdi Airport Road",
      "Chavadi Road"
    ],
    "touristPlaces": [
      {
        "name": "Shri Sai Baba Samadhi Mandir",
        "desc": "World-famous holy shrine attracting millions of devotees seeking blessings from Sai Baba of Shirdi.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Dwarkamai & Chavadi",
        "desc": "Sacred mosque where Sai Baba lived for decades, containing the eternal sacred fire (Dhuni Maa).",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Lendi Baug Garden",
        "desc": "Serene green garden watered by Sai Baba, featuring the perpetually lit Nanda Deep lamp.",
        "type": "Scenic Nature"
      },
      {
        "name": "Sai Teerth Spiritual Theme Park",
        "desc": "India's first devotional theme park featuring 5D shows, robotic temples, and heritage displays.",
        "type": "Leisure & Family"
      },
      {
        "name": "Shani Shingnapur (Nearby)",
        "desc": "Famous doorless village and shrine of Lord Shani standing under open sky, 70 km away.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Shirdi International Airport (SAG)"
    ],
    "railwayStations": [
      "Sainagar Shirdi Railway Station (SNSI)",
      "Kopargaon (KPG - 15 km)"
    ]
  },
  "tirupati": {
    "localAreas": [
      "Alipiri Tollgate",
      "Tirumala Hills",
      "Renigunta Road",
      "Korlagunta",
      "Bhavani Nagar",
      "Kapila Theertham Area",
      "Tirupati Airport Road",
      "Chandragiri"
    ],
    "touristPlaces": [
      {
        "name": "Sri Venkateswara Swamy Temple (Tirumala)",
        "desc": "The richest and most visited temple in the world dedicated to Lord Balaji atop the seven sacred hills.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Kapila Theertham Waterfall Temple",
        "desc": "Holy Shiva temple situated at the base of a sheer mountain waterfall cascading into a sacred pool.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Sri Padmavathi Ammavari Temple (Tiruchanur)",
        "desc": "Dedicated to Goddess Padmavathi, consort of Lord Venkateswara, traditional precursor to Tirumala visit.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Chandragiri Fort & Raja Mahal",
        "desc": "11th-century fortified citadel of the Vijayanagara Empire with palaces, lakes, and museum.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Silathoranam (Natural Stone Arch)",
        "desc": "Rare 2.5 billion-year-old natural geological rock arch in the Tirumala hills.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Tirupati International Airport (Renigunta - TIR)"
    ],
    "railwayStations": [
      "Tirupati Main (TPTY)",
      "Renigunta Junction (RU)"
    ]
  },
  "goa": {
    "localAreas": [
      "Panaji (Panjim)",
      "Calangute & Baga",
      "Candolim",
      "Anjuna & Vagator",
      "Colva & Benaulim",
      "Margao",
      "Vasco da Gama",
      "Dabolim Airport Zone",
      "Mopa International Airport Zone"
    ],
    "touristPlaces": [
      {
        "name": "Basilica of Bom Jesus (UNESCO Site)",
        "desc": "1605 AD Baroque Catholic church holding the mortal remains of St. Francis Xavier.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Fort Aguada & Lighthouse",
        "desc": "17th-century Portuguese coastal fortress overlooking the Arabian Sea and Sinquerim beach.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Dudhsagar Waterfalls",
        "desc": "Majestic four-tiered 'Sea of Milk' 310-metre waterfall on Mandovi River inside Bhagwan Mahavir Sanctuary.",
        "type": "Scenic Nature"
      },
      {
        "name": "Calangute & Baga Beaches",
        "desc": "Famous North Goa coastline for water sports, beach shacks, sunset cruises, and vibrant nightlife.",
        "type": "Scenic Nature"
      },
      {
        "name": "Fontainhas (Latin Quarter Panaji)",
        "desc": "Heritage Portuguese residential quarter with vibrant colourful narrow lanes and colonial balconies.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Goa International Airport (Dabolim - GOI)",
      "Manohar International Airport (Mopa - GOX)"
    ],
    "railwayStations": [
      "Madgaon Junction (MAO)",
      "Thivim (THVM)",
      "Karmali (KRMI)"
    ]
  },
  "puri": {
    "localAreas": [
      "Grand Road (Bada Danda)",
      "Chakratirtha Road",
      "VIP Road",
      "Golden Beach Promenade",
      "Swargadwar",
      "Puri Railway Station Area",
      "Konark Marine Drive"
    ],
    "touristPlaces": [
      {
        "name": "Shree Jagannath Temple",
        "desc": "Sacred 12th-century Char Dham pilgrimage temple famous for Lord Jagannath, Balabhadra, Subhadra, and annual Ratha Yatra.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Konark Sun Temple (Nearby)",
        "desc": "UNESCO World Heritage 13th-century stone chariot temple dedicated to the Sun God with 24 carved wheels.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Puri Golden Beach (Blue Flag)",
        "desc": "International certified clean beach on the Bay of Bengal popular for holy dips and sand art.",
        "type": "Scenic Nature"
      },
      {
        "name": "Chilika Lake & Irrawaddy Dolphins (Satapada)",
        "desc": "Asia's largest brackish lagoon hosting migratory birds and rare endangered dolphins, 50 km away.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Bhubaneswar Biju Patnaik Airport (BBI - 60 km)"
    ],
    "railwayStations": [
      "Puri Railway Station (PURI)"
    ]
  },
  "ambikapur": {
    "localAreas": [
      "Surguja Collectorate",
      "Mahamaya Temple Road",
      "Ring Road",
      "Banaras Highway",
      "Gandhi Chowk"
    ],
    "touristPlaces": [
      {
        "name": "Maa Mahamaya Temple",
        "desc": "Ancient 11th-century temple of Goddess Mahamaya, principal deity of the Surguja kingdom.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Mainpat (Shimla of Chhattisgarh)",
        "desc": "Scenic plateau at 3,500 ft known for Tibetan settlements, Tiger Point waterfalls, and Dhakpo Monastery.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Ambikapur Airport (Darbhanga)",
      "Raipur Airport (RPR - 340 km)"
    ],
    "railwayStations": [
      "Ambikapur Railway Station (ABKP)"
    ]
  },
  "anpara": {
    "localAreas": [
      "Anpara Thermal Power Colony",
      "Rihand Reservoir Road",
      "Energy Nagar",
      "Renukoot Highway"
    ],
    "touristPlaces": [
      {
        "name": "Anpara Thermal Power Station",
        "desc": "One of India's largest coal-fired thermal power installations on the Rihand Dam reservoir.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Varanasi Airport (VNS - 185 km)"
    ],
    "railwayStations": [
      "Anpara Railway Station (ANPR)"
    ]
  },
  "arrah": {
    "localAreas": [
      "Arrah Chowk",
      "Jagdishpur Road",
      "Civil Lines",
      "Station Road",
      "Veer Kunwar Singh Park"
    ],
    "touristPlaces": [
      {
        "name": "Veer Kunwar Singh Fort (Jagdishpur)",
        "desc": "Historic palace fort of the 80-year-old warrior hero of the 1857 Indian independence war.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Aranya Devi Temple",
        "desc": "Ancient forest goddess shrine after which the historic city of Arrah is named.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Patna Airport (PAT - 52 km)"
    ],
    "railwayStations": [
      "Ara Junction (ARA)"
    ]
  },
  "badlapur": {
    "localAreas": [
      "Badlapur East",
      "Badlapur West",
      "Katrap",
      "Manjarli",
      "MIDC Badlapur",
      "Barvi Dam Road"
    ],
    "touristPlaces": [
      {
        "name": "Barvi Dam & Reservoir",
        "desc": "Scenic mountain reservoir lake in the Western Ghats foothills popular for nature picnics.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Navi Mumbai Airport (NMI - 38 km)",
      "Mumbai BOM Airport (55 km)"
    ],
    "railwayStations": [
      "Badlapur Railway Station (BUD)"
    ]
  },
  "bhadohi": {
    "localAreas": [
      "Carpet City Complex",
      "Station Road",
      "Maryadpatti",
      "Jalalpur",
      "Gopiganj Road"
    ],
    "touristPlaces": [
      {
        "name": "Indian Institute of Carpet Technology (IICT)",
        "desc": "Asia's premier carpet design and manufacturing technology research institute.",
        "type": "Shopping & Culture"
      },
      {
        "name": "Sita Samahit Sthal (Sitamarhi Nearby)",
        "desc": "Revered temple on the Ganga where Devi Sita entered the earth, housing a 108-ft Hanuman statue.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Varanasi Airport (VNS - 45 km)"
    ],
    "railwayStations": [
      "Bhadohi Railway Station (BOY)"
    ]
  },
  "chandauli": {
    "localAreas": [
      "Chandauli Bazaar",
      "District Court Area",
      "GT Road Corridor",
      "Chandraprabha Highway"
    ],
    "touristPlaces": [
      {
        "name": "Chandraprabha Wildlife Sanctuary",
        "desc": "Lush sanctuary known for scenic Rajdari and Devdari waterfalls cascading over rocky cliffs.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Varanasi Airport (VNS - 48 km)"
    ],
    "railwayStations": [
      "Pt. Deen Dayal Upadhyaya Junction (DDU - 15 km)",
      "Chandauli Majhwar (CDMR)"
    ]
  },
  "dewa-sharif": {
    "localAreas": [
      "Dargah Complex",
      "Mela Grounds",
      "Barabanki Road",
      "Fatehpur Road",
      "Shrine Market"
    ],
    "touristPlaces": [
      {
        "name": "Dargah Haji Waris Ali Shah",
        "desc": "Holy Sufi shrine embodying Hindu-Muslim unity, celebrated for its unique non-sectarian Holi festival.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Lucknow Airport (LKO - 45 km)"
    ],
    "railwayStations": [
      "Barabanki Junction (BBK - 12 km)"
    ]
  },
  "haidargarh": {
    "localAreas": [
      "Haidargarh Chauraha",
      "Barabanki-Amethi Highway",
      "Gomti Canal Area",
      "Station Road"
    ],
    "touristPlaces": [
      {
        "name": "Gomti Riverbank Greenery",
        "desc": "Peaceful Awadhi countryside along the Gomti irrigation canals.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Lucknow Airport (LKO - 65 km)"
    ],
    "railwayStations": [
      "Haidargarh Railway Station (HGH)"
    ]
  },
  "malihabad": {
    "localAreas": [
      "Dasheri Mango Orchards",
      "Nawabganj Marg",
      "Lucknow Highway",
      "Old Bazaar"
    ],
    "touristPlaces": [
      {
        "name": "Heritage Mango Orchards of Malihabad",
        "desc": "Global birthplace of the world-famous Dasheri mango, featuring centuries-old royal trees.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Lucknow Airport (LKO - 35 km)"
    ],
    "railwayStations": [
      "Malihabad Railway Station (MLD)"
    ]
  },
  "misrikh": {
    "localAreas": [
      "Dadhichi Kund",
      "Sitapur Highway",
      "Naimisharanya Parikrama Marg",
      "Station Road"
    ],
    "touristPlaces": [
      {
        "name": "Maharishi Dadhichi Kund & Ashram",
        "desc": "Sacred water tank where Sage Dadhichi gave up his bones to forge Lord Indra's Vajra weapon.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Lucknow Airport (LKO - 95 km)"
    ],
    "railwayStations": [
      "Misrikh Tirath (MSTH)"
    ]
  },
  "saidpur": {
    "localAreas": [
      "Saidpur Town",
      "Gomti Confluence Road",
      "Varanasi-Ghazipur Highway",
      "Ganga Ghat"
    ],
    "touristPlaces": [
      {
        "name": "Aushihar Stone Pillar (Nearby)",
        "desc": "Archaeological 5th-century Gupta Empire stone pillar erected by Emperor Skandagupta.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Varanasi Airport (VNS - 55 km)"
    ],
    "railwayStations": [
      "Aunrihar Junction (ARJ - 6 km)",
      "Saidpur Bhitari (SYH)"
    ]
  },
  "tikait-nagar": {
    "localAreas": [
      "Tikaitnagar Chowk",
      "Ghaghara Riverbank",
      "Ramsanehighat Road",
      "Barabanki Ring"
    ],
    "touristPlaces": [
      {
        "name": "Ghaghara Riverfront Wildlife",
        "desc": "Lush fertile riverbanks hosting seasonal waterfowl and rural countryside.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Lucknow Airport (LKO - 80 km)",
      "Ayodhya Airport (AYJ - 65 km)"
    ],
    "railwayStations": [
      "Ramsanehighat (RSH - 20 km)"
    ]
  },
  "unchahar": {
    "localAreas": [
      "NTPC Unchahar Township",
      "Ganga Canal Road",
      "Allahabad Highway",
      "Station Road"
    ],
    "touristPlaces": [
      {
        "name": "Feroze Gandhi Super Thermal Power Station",
        "desc": "Major state-of-the-art power station powering Uttar Pradesh and the northern grid.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Prayagraj Airport (IXD - 75 km)",
      "Lucknow Airport (LKO - 110 km)"
    ],
    "railwayStations": [
      "Unchahar Junction (UCR)"
    ]
  },
  "vindhyachal": {
    "localAreas": [
      "Vindhyavasini Temple Marg",
      "Kalisheshwar",
      "Ashtabhuja Road",
      "Ganga Ghats",
      "Station Road"
    ],
    "touristPlaces": [
      {
        "name": "Maa Vindhyavasini Shaktipeeth Temple",
        "desc": "One of the most powerful Shaktipeeths in India where millions seek blessing of Goddess Jagadamba.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Ashtabhuja & Kali Khoh Trikon Parikrama",
        "desc": "Holy pilgrimage triangle connecting hill temples of Mahakali, Mahalakshmi, and Mahasaraswati.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Varanasi Airport (VNS - 70 km)"
    ],
    "railwayStations": [
      "Vindhyachal Railway Station (BDL)"
    ]
  },
  "viral": {
    "localAreas": [
      "Industrial Belt",
      "GIDC Sector",
      "Highway Crossing",
      "Logistics Hub"
    ],
    "touristPlaces": [
      {
        "name": "Gujarat Highway Logistics Hub",
        "desc": "Major transit and supply-chain interchange.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 50 km)"
    ],
    "railwayStations": [
      "Vadodara Junction (BRC - 45 km)"
    ]
  },
  "nagpur": {
    "localAreas": [
      "Civil Lines",
      "Dharampeth",
      "Ramdaspeth",
      "Sitabuldi",
      "Manish Nagar",
      "Wardha Road",
      "Pratap Nagar",
      "Medical Square",
      "MIHAN SEZ",
      "Futala Lake Road",
      "Nagpur Airport Area"
    ],
    "touristPlaces": [
      {
        "name": "Deekshabhoomi",
        "desc": "Sacred monument where Dr. B.R. Ambedkar embraced Buddhism with lakhs of followers in 1956.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sitabuldi Fort",
        "desc": "Historic 1817 hill fortress, site of the Battle of Sitabuldi between the British and the Marathas.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Futala Lake & Musical Fountains",
        "desc": "Lively 200-year-old historic lake with illuminated night fountains, restaurants and promenade.",
        "type": "Scenic Nature"
      },
      {
        "name": "Zero Mile Stone",
        "desc": "Historic sandstone pillar erected by the British identifying the exact geographical center of India.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Ambazari Lake & Garden",
        "desc": "Nagpur's largest natural lake and source of the Nag River, offering boating and jogging trails.",
        "type": "Scenic Nature"
      },
      {
        "name": "Pench Tiger Reserve (Nearby)",
        "desc": "Celebrated wildlife sanctuary inspiring Rudyard Kipling's The Jungle Book, 80 km away.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Dr. Babasaheb Ambedkar International Airport Nagpur (NAG)"
    ],
    "railwayStations": [
      "Nagpur Junction (NGP)",
      "Ajni Railway Station (AJNI)"
    ]
  },
  "hazira": {
    "localAreas": [
      "Hazira Port & Industrial Belt",
      "ONGC Township",
      "ArcelorMittal Nippon Steel Complex",
      "Reliance Hazira",
      "Mora Chokdi",
      "Dumas-Hazira Ferry Point"
    ],
    "touristPlaces": [
      {
        "name": "Hazira Deepwater Port & Ro-Pax Ferry",
        "desc": "Major industrial port connecting South Gujarat with Saurashtra via sea ferry.",
        "type": "Shopping & Culture"
      },
      {
        "name": "Dumas Beach & Tapi Estuary (Nearby)",
        "desc": "Coastal beach where Tapi river meets the Arabian Sea.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Surat International Airport (STV - 18 km)"
    ],
    "railwayStations": [
      "Surat Railway Station (ST - 28 km)"
    ]
  },
  "dabhasa": {
    "localAreas": [
      "Dabhasa GIDC",
      "Padra-Jambusar Highway",
      "Industrial Corridor",
      "Tuver Dal Processing Belt"
    ],
    "touristPlaces": [
      {
        "name": "Padra Cultural & Agro Center",
        "desc": "Historic farming and commercial trade hub of Central Gujarat.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 22 km)"
    ],
    "railwayStations": [
      "Vadodara Junction (BRC - 20 km)"
    ]
  },
  "lalganj": {
    "localAreas": [
      "Modern Coach Factory Complex",
      "Baiswara Nagar",
      "Raebareli Highway",
      "Station Road",
      "Canal Road"
    ],
    "touristPlaces": [
      {
        "name": "Indian Railways Modern Coach Factory",
        "desc": "India's state-of-the-art coach manufacturing plant.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Lucknow Airport (LKO - 75 km)"
    ],
    "railwayStations": [
      "Lalganj Railway Station (LLJ)"
    ]
  },
  "modhera": {
    "localAreas": [
      "Sun Temple Complex",
      "Surya Kund",
      "Pushpawati Riverbank",
      "Mehsana Highway",
      "Modhera Village"
    ],
    "touristPlaces": [
      {
        "name": "Modhera Sun Temple (1026 AD)",
        "desc": "Solanki architectural marvel designed so the equinox sun rays fall directly on the deity.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Surya Kund (Stepped Water Tank)",
        "desc": "Spectacular reservoir adorned with 108 miniature carved stone shrines.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Modhera 24x7 Solar Powered Village",
        "desc": "India's first fully solar-powered green energy heritage village.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 90 km)"
    ],
    "railwayStations": [
      "Mehsana Junction (MSH - 25 km)"
    ]
  },
  "nurpura-halol": {
    "localAreas": [
      "Nurpura Industrial Zone",
      "Halol GIDC",
      "Pavagadh Bypass",
      "Vadodara-Godhra Highway"
    ],
    "touristPlaces": [
      {
        "name": "Champaner-Pavagadh UNESCO Heritage Site (Nearby)",
        "desc": "Ancient 8th-century hill fortress, mosques, and Kalika Mata temple just 8 km away.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 40 km)"
    ],
    "railwayStations": [
      "Vadodara Junction (BRC - 42 km)"
    ]
  },
  "ode": {
    "localAreas": [
      "Ode Bazaar",
      "Sardar Patel Marg",
      "Anand Highway",
      "Dakore Link",
      "Charotar Farms"
    ],
    "touristPlaces": [
      {
        "name": "Ode Memorial & Heritage Temples",
        "desc": "Historic Charotar community hub rich in agricultural prosperity.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 50 km)"
    ],
    "railwayStations": [
      "Anand Junction (ANND - 18 km)"
    ]
  },
  "palej": {
    "localAreas": [
      "Palej GIDC",
      "NH-48 Corridor",
      "Station Road",
      "Cotton Ginning Area",
      "Bharuch-Karjan Border"
    ],
    "touristPlaces": [
      {
        "name": "Palej Cotton Trade Center",
        "desc": "Historic agricultural transit hub on the Western Golden Quadrilateral.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 52 km)"
    ],
    "railwayStations": [
      "Palej Railway Station (PLJ)"
    ]
  },
  "por": {
    "localAreas": [
      "Por GIDC",
      "NH-48 Southern Gateway",
      "Makarpura Extension",
      "Logistics Hub",
      "Service Road"
    ],
    "touristPlaces": [
      {
        "name": "Vadodara Southern Green Belt",
        "desc": "Southern industrial gateway connecting Vadodara to Bharuch and Mumbai.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 22 km)"
    ],
    "railwayStations": [
      "Vadodara Junction (BRC - 18 km)"
    ]
  },
  "sakariya-waghodia": {
    "localAreas": [
      "Sakariya Village",
      "Waghodia GIDC",
      "Parul University Campus Area",
      "Ajwa Link Road"
    ],
    "touristPlaces": [
      {
        "name": "Ajwa Lake & Nimeta Gardens (Nearby)",
        "desc": "Grand musical water fountains and botanical gardens.",
        "type": "Leisure & Family"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 20 km)"
    ],
    "railwayStations": [
      "Vadodara Junction (BRC - 22 km)"
    ]
  },
  "sarsa": {
    "localAreas": [
      "Sarsa Town",
      "Anand-Dakor Highway",
      "Charotar Dairy Farms",
      "Borsad Link"
    ],
    "touristPlaces": [
      {
        "name": "Charotar Pastoral Countryside",
        "desc": "Heart of Gujarat's lush cooperative milk and agricultural belt.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 45 km)"
    ],
    "railwayStations": [
      "Anand Junction (ANND - 12 km)"
    ]
  },
  "selamba": {
    "localAreas": [
      "Selamba Border Town",
      "Narmada Highway",
      "Sagbara Road",
      "Nandurbar Road"
    ],
    "touristPlaces": [
      {
        "name": "Satpura-Sahyadri Forest Foothills",
        "desc": "Dense forested tribal hill terrain bordering Maharashtra.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Surat Airport (STV - 130 km)"
    ],
    "railwayStations": [
      "Nandurbar Railway Station (NDB - 35 km)"
    ]
  },
  "sokhda": {
    "localAreas": [
      "Haridham Sokhda Temple Campus",
      "Vadodara Bypass",
      "Dharamsala Complex",
      "Gaushala"
    ],
    "touristPlaces": [
      {
        "name": "Haridham Sokhda Spiritual Center",
        "desc": "Sprawling peaceful spiritual center of the Swaminarayan Sampraday.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Vadodara Airport (BDQ - 16 km)"
    ],
    "railwayStations": [
      "Vadodara Junction (BRC - 18 km)"
    ]
  },
  "tharad": {
    "localAreas": [
      "Tharad Char Rasta",
      "Narmada Canal Siphon",
      "Vav Highway",
      "Deesa Road",
      "Border Post Area"
    ],
    "touristPlaces": [
      {
        "name": "Narmada Canal Main Branch",
        "desc": "Engineering marvel bringing Himalayan-fed Narmada waters to arid Kutch and Banaskantha.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 195 km)"
    ],
    "railwayStations": [
      "Deesa Railway Station (DISA - 55 km)"
    ]
  },
  "umargam": {
    "localAreas": [
      "Vrindavan Film Studios",
      "Umargam Beach",
      "Station Road",
      "Sarigam GIDC",
      "Maharashtra Border"
    ],
    "touristPlaces": [
      {
        "name": "Vrindavan Film Studios",
        "desc": "Historic film studio where legendary TV serials like Ramanand Sagar's Ramayan and Mahabharat were shot.",
        "type": "Shopping & Culture"
      },
      {
        "name": "Umargam Beach",
        "desc": "Quiet seaside beach famous for fishing boat harbor and ocean sunset.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Mumbai BOM Airport (150 km)",
      "Surat Airport (STV - 135 km)"
    ],
    "railwayStations": [
      "Umbergaon Road Railway Station (UBR)"
    ]
  },
  "vadagam-dhansura": {
    "localAreas": [
      "Vadagam Market",
      "Dhansura Town",
      "Modasa Highway",
      "Bayad Link",
      "Aravalli Agricultural Market"
    ],
    "touristPlaces": [
      {
        "name": "Aravalli Agricultural Plains",
        "desc": "Fertile trading hub for cotton, wheat, and spices in North Gujarat.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 80 km)"
    ],
    "railwayStations": [
      "Talod Railway Station (TOD - 20 km)"
    ]
  },
  "navsari": {
    "localAreas": [
      "Lunsikui",
      "Station Road",
      "Dandi Road",
      "Jalalpor",
      "Vijalpor",
      "NH-48 Bypass",
      "Sayaji Vaibhav Area"
    ],
    "touristPlaces": [
      {
        "name": "Dandi Salt March National Memorial",
        "desc": "Historic coastal destination where Mahatma Gandhi concluded the 1930 Salt March.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sayaji Vaibhav Library",
        "desc": "Heritage 1898 Gaekwad library with rare antiquities.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Jamshed Baug & Parsi Heritage Trail",
        "desc": "Ancestral home of Jamsetji Tata (Father of Indian Industry) and Dadabhai Naoroji.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Surat International Airport (STV - 42 km)"
    ],
    "railwayStations": [
      "Navsari Railway Station (NVS)"
    ]
  },
  "jodhpur": {
    "localAreas": [
      "Mehrangarh Fort Area",
      "Umaid Bhawan Palace Road",
      "Sardar Market (Clock Tower)",
      "Ratanada",
      "Shastri Nagar",
      "Paota",
      "Jodhpur Airport Road"
    ],
    "touristPlaces": [
      {
        "name": "Mehrangarh Fort (Blue City Citadel)",
        "desc": "Colossal 15th-century cliff fortress standing 400 ft above the skyline with ornate palaces.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Umaid Bhawan Palace & Museum",
        "desc": "Golden sandstone Art Deco royal residence, one of the world's largest private residences.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Jaswant Thada",
        "desc": "Intricately carved white marble royal cenotaph commemorating Maharaja Jaswant Singh II.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Mandore Gardens",
        "desc": "Ancient capital of Marwar featuring high-rock cenotaphs, temples and lush gardens.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Jodhpur Airport (JDH)"
    ],
    "railwayStations": [
      "Jodhpur Junction (JU)"
    ]
  },
  "ajmer": {
    "localAreas": [
      "Dargah Sharif Area",
      "Ana Sagar Circular Road",
      "Kutchery Road",
      "Civil Lines",
      "Adarsh Nagar",
      "Ajmer Junction Area",
      "Pushkar Road"
    ],
    "touristPlaces": [
      {
        "name": "Ajmer Sharif Dargah",
        "desc": "Sacred Sufi shrine of Khwaja Moinuddin Chishti visited by millions of all faiths.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Ana Sagar Lake & Baradari",
        "desc": "12th-century artificial lake flanked by marble pavilions (Baradari) built by Emperor Shah Jahan.",
        "type": "Scenic Nature"
      },
      {
        "name": "Adhai Din Ka Jhonpra",
        "desc": "Ancient 1192 AD mosque featuring 124 intricate Sanskrit-pillar colonnades.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Taragarh Fort",
        "desc": "Steep 800-foot hilltop fortress commanding spectacular views over Ajmer city.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Kishangarh Airport (KQH - 28 km)",
      "Jaipur Airport (JAI - 135 km)"
    ],
    "railwayStations": [
      "Ajmer Junction (AII)"
    ]
  },
  "pushkar": {
    "localAreas": [
      "Pushkar Lake Ghats",
      "Brahma Temple Marg",
      "Mela Ground",
      "Marwar Bus Stand",
      "Varaha Ghat",
      "Panchkund"
    ],
    "touristPlaces": [
      {
        "name": "Jagatpita Brahma Temple",
        "desc": "One of the world's extremely rare ancient temples dedicated to the creator Lord Brahma.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Pushkar Holy Lake & 52 Ghats",
        "desc": "Sacred pilgrimage lake believed to have emerged where a lotus fell from Lord Brahma's hand.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Savitri Mata Hilltop Temple",
        "desc": "High hilltop shrine reachable via ropeway, offering panoramic desert and lake vistas.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Pushkar Camel Fair Grounds",
        "desc": "Venue of the world-famous annual vibrant camel, horse and desert cultural carnival.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Kishangarh Airport (KQH - 42 km)"
    ],
    "railwayStations": [
      "Ajmer Junction (AII - 15 km)"
    ]
  },
  "jaisalmer": {
    "localAreas": [
      "Jaisalmer Fort (Sonar Qila)",
      "Sam Sand Dunes",
      "Gadisar Lake Area",
      "Hanuman Circle",
      "Patwon Ki Haveli Marg",
      "Airport Road"
    ],
    "touristPlaces": [
      {
        "name": "Jaisalmer Fort (The Golden Fort)",
        "desc": "UNESCO World Heritage 'living fort' built of yellow sandstone rising above the Thar Desert.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sam Sand Dunes & Desert Safari",
        "desc": "Expansive golden desert sand dunes offering sunset camel safaris, folk dances and tent camping.",
        "type": "Scenic Nature"
      },
      {
        "name": "Patwon Ki Haveli",
        "desc": "Cluster of five 19th-century merchant havelis renowned for intricate golden stone jali work.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Gadisar Lake",
        "desc": "14th-century rainwater reservoir surrounded by historic yellow sandstone temples and chhatris.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Jaisalmer Airport (JSA)"
    ],
    "railwayStations": [
      "Jaisalmer Railway Station (JSM)"
    ]
  },
  "bikaner": {
    "localAreas": [
      "Junagarh Fort Area",
      "Lalgarh Palace",
      "Kote Gate",
      "Station Road",
      "Sadul Colony",
      "Rani Bazar",
      "Ganga City"
    ],
    "touristPlaces": [
      {
        "name": "Junagarh Fort",
        "desc": "Formidable 1589 AD red sandstone fortress with lavish Anup Mahal and Badal Mahal.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Karni Mata Temple (Rat Temple Deshnoke)",
        "desc": "World-famous 600-year-old temple home to over 25,000 revered sacred black and white rats.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Lalgarh Palace & Museum",
        "desc": "Indo-Saracenic palace built of red sandstone with terraced lawns and heritage artifacts.",
        "type": "Heritage & Monument"
      },
      {
        "name": "National Research Centre on Camel (NRCC)",
        "desc": "Asia's only camel breeding and research institute with camel milk dairy and museum.",
        "type": "Leisure & Family"
      }
    ],
    "airports": [
      "Bikaner Airport (BKB)"
    ],
    "railwayStations": [
      "Bikaner Junction (BKN)",
      "Lalgarh Junction (LGH)"
    ]
  },
  "kolkata": {
    "localAreas": [
      "Park Street",
      "Salt Lake (Bidhannagar)",
      "New Town",
      "Ballygunge",
      "Alipore",
      "Gariahat",
      "Howrah",
      "Esplanade",
      "Jadavpur",
      "Dum Dum",
      "Rajarhat",
      "Netaji Subhash Chandra Bose Airport Area"
    ],
    "touristPlaces": [
      {
        "name": "Victoria Memorial",
        "desc": "Grand white Makrana marble monument opened in 1921 with 64 acres of royal gardens and art gallery.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Howrah Bridge (Rabindra Setu)",
        "desc": "Iconic cantilever truss bridge spanning the Hooghly River without any nuts and bolts.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Dakshineswar Kali Temple",
        "desc": "1855 AD 9-spired Navaratna temple where saint Ramakrishna Paramahamsa served as priest.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Belur Math",
        "desc": "Headquarters of Ramakrishna Mission blending Hindu, Christian, and Islamic motifs.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Indian Museum (Jadu Ghar)",
        "desc": "Oldest and largest multipurpose museum in the Asia-Pacific region, founded in 1814.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Science City Kolkata",
        "desc": "India's largest science amusement centre featuring Space Odyssey, Dynamotion, and cable cars.",
        "type": "Leisure & Family"
      }
    ],
    "airports": [
      "Netaji Subhash Chandra Bose International Airport (CCU)"
    ],
    "railwayStations": [
      "Howrah Junction (HWH)",
      "Sealdah (SDAH)",
      "Kolkata Railway Station (KOAA)"
    ]
  },
  "ranchi": {
    "localAreas": [
      "Main Road",
      "Doranda",
      "Harmu Housing Colony",
      "Kanke Road",
      "Bariatu",
      "Lalpur",
      "Birsa Munda Airport Area"
    ],
    "touristPlaces": [
      {
        "name": "Hundru & Jonha Waterfalls",
        "desc": "Spectacular 320-foot waterfalls cascading over craggy rocks on the Subarnarekha River.",
        "type": "Scenic Nature"
      },
      {
        "name": "Jagannath Temple Ranchi",
        "desc": "17th-century hilltop temple architectural replica of Puri Jagannath Temple.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Pahari Mandir",
        "desc": "Shiva temple atop a 2,140 ft hill offering panoramic views of the city.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Rock Garden & Kanke Dam",
        "desc": "Picturesque landscaped rock sculpture park beside the Kanke reservoir.",
        "type": "Leisure & Family"
      }
    ],
    "airports": [
      "Birsa Munda Airport Ranchi (IXR)"
    ],
    "railwayStations": [
      "Ranchi Junction (RNC)",
      "Hatia (HTE)"
    ]
  },
  "bhubaneswar": {
    "localAreas": [
      "Jayadev Vihar",
      "Saheed Nagar",
      "Nayapalli",
      "Khandagiri",
      "Chandrasekharpur",
      "Patia",
      "Biju Patnaik Airport Area"
    ],
    "touristPlaces": [
      {
        "name": "Lingaraj Temple",
        "desc": "Magnificent 11th-century Kalinga architecture temple dedicated to Lord Harihara with a 180-ft tower.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Udayagiri & Khandagiri Caves",
        "desc": "2nd-century BC rock-cut Jain monastic caves with historic inscriptions of King Kharavela.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Nandankanan Zoological Park",
        "desc": "World-famous sanctuary in Chandaka forest celebrated for white tiger breeding and safari.",
        "type": "Scenic Nature"
      },
      {
        "name": "Mukteshwar & Rajarani Temples",
        "desc": "'Gem of Odisha architecture' famous for decorative stone torana archway.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Biju Patnaik International Airport (BBI)"
    ],
    "railwayStations": [
      "Bhubaneswar Railway Station (BBS)"
    ]
  },
  "jabalpur": {
    "localAreas": [
      "Civil Lines",
      "Wright Town",
      "Napier Town",
      "Gorakhpur Jabalpur",
      "Madan Mahal",
      "Bhedaghat Road",
      "Dumna Airport Area"
    ],
    "touristPlaces": [
      {
        "name": "Bhedaghat Marble Rocks & Boating",
        "desc": "Breathtaking 100-foot white marble canyon carved by the Narmada River, famous for full-moon boat rides.",
        "type": "Scenic Nature"
      },
      {
        "name": "Dhuandhar Falls",
        "desc": "Roaring 98-foot waterfall on Narmada creating a misty 'smoke cascade', with passenger ropeway.",
        "type": "Scenic Nature"
      },
      {
        "name": "Chausath Yogini Temple",
        "desc": "10th-century circular open-air hypaethral temple with 64 carved yogini statues.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Madan Mahal Fort & Balancing Rock",
        "desc": "11th-century Gondwana royal fortress perched on a gigantic balanced boulder.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Jabalpur Dumna Airport (JLR)"
    ],
    "railwayStations": [
      "Jabalpur Junction (JBP)",
      "Madan Mahal (MML)"
    ]
  },
  "jhansi": {
    "localAreas": [
      "Jhansi Fort Area",
      "Sadar Bazar",
      "Civil Lines",
      "Elite Crossing",
      "Nandanpura",
      "Gwalior Road",
      "Station Area"
    ],
    "touristPlaces": [
      {
        "name": "Jhansi Fort (Rani Jhansi Ka Qila)",
        "desc": "Historic 17th-century fortress, site of Rani Lakshmi Bai's legendary defiance in the 1857 war.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Rani Mahal & Government Museum",
        "desc": "Palace of Rani Lakshmi Bai adorned with floral murals and Chandela stone sculptures.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Barua Sagar & Fort",
        "desc": "Scenic 260-year-old reservoir lake and stone fort on the Betwa River.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Gwalior Airport (GWL - 105 km)"
    ],
    "railwayStations": [
      "Virangana Lakshmibai Jhansi Junction (VGLJ)"
    ]
  },
  "omkareshwar": {
    "localAreas": [
      "Omkareshwar Temple Island",
      "Mamleshwar Ghat",
      "Narmada Parikrama Marg",
      "Jhula Pul (Suspension Bridge)",
      "Nagar Ghat"
    ],
    "touristPlaces": [
      {
        "name": "Omkareshwar Jyotirlinga Temple",
        "desc": "Sacred Jyotirlinga situated on the island of Mandhata, naturally shaped like the holy symbol 'OM'.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Mamleshwar (Amareshwar) Temple",
        "desc": "Ancient stone temple on the south bank of holy Narmada completing the Jyotirlinga pilgrimage.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Statue of Oneness (Adi Shankaracharya)",
        "desc": "Magnificent 108-foot bronze statue of 8th-century philosopher Adi Shankara atop Mandhata hill.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Indore Devi Ahilya Bai Holkar Airport (IDR - 75 km)"
    ],
    "railwayStations": [
      "Omkareshwar Road (OM - 12 km)",
      "Indore Junction (INDB - 75 km)"
    ]
  },
  "khajuraho": {
    "localAreas": [
      "Western Group of Temples",
      "Eastern Group",
      "Southern Group",
      "Airport Road",
      "Sevagram",
      "Jain Temple Complex"
    ],
    "touristPlaces": [
      {
        "name": "Kandariya Mahadeva & Western Group (UNESCO)",
        "desc": "World-famous 10th-century Chandela temples celebrated for architectural grandeur and erotic sculptures.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Lakshmana & Vishvanatha Temples",
        "desc": "Intricately sculpted sandstones celebrating celestial dancers, musicians, and deities.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Raneh Falls & Ken Gharial Sanctuary",
        "desc": "Canyon of multicoloured granite rock formations and deep waterfalls on the Ken River.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Khajuraho Airport (HJR)"
    ],
    "railwayStations": [
      "Khajuraho Railway Station (KURJ)"
    ]
  },
  "jalgaon": {
    "localAreas": [
      "Station Road",
      "MIDC Jalgaon",
      "Mehrun Lake Area",
      "Ajanta Road",
      "Court Road",
      "Pratap Nagar"
    ],
    "touristPlaces": [
      {
        "name": "Ajanta Caves Gateway",
        "desc": "Primary northern rail and road gateway to the world-famous UNESCO Ajanta Caves (55 km away).",
        "type": "Heritage & Monument"
      },
      {
        "name": "Mehrun Lake & Park",
        "desc": "Peaceful city center lake surrounded by gardens and famous for local Shev-Bhurji.",
        "type": "Scenic Nature"
      },
      {
        "name": "Padmalaya Ganpati Temple",
        "desc": "One of the two and a half Ganesh Peethas nestled among picturesque lotus ponds.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Jalgaon Airport (JLG)"
    ],
    "railwayStations": [
      "Jalgaon Junction (JL)"
    ]
  },
  "noida": {
    "localAreas": [
      "Sector 18 (Atta Market)",
      "Sector 62 (IT Hub)",
      "Sector 137 (Expressway)",
      "Sector 15 & 16 (Film City)",
      "Sector 50",
      "Sector 76",
      "Noida-Greater Noida Expressway",
      "Sector 128",
      "Sector 150"
    ],
    "touristPlaces": [
      {
        "name": "Worlds of Wonder (WOW) & The Great India Place",
        "desc": "Premier amusement and water park with high-speed roller coasters and mega shopping mall.",
        "type": "Leisure & Family"
      },
      {
        "name": "Okhla Bird Sanctuary",
        "desc": "Protected wetland on the Yamuna river sheltering over 300 migratory and resident water bird species.",
        "type": "Scenic Nature"
      },
      {
        "name": "DLF Mall of India",
        "desc": "One of India's largest shopping malls spanning 2 million sq ft with international retail and dining.",
        "type": "Shopping & Culture"
      },
      {
        "name": "Rashtriya Dalit Prerna Sthal",
        "desc": "Expansive architectural memorial park spanning 82 acres along the Yamuna riverfront.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Noida International Airport (Jewar - upcoming)",
      "Delhi IGI Airport (DEL - 35 km)"
    ],
    "railwayStations": [
      "Anand Vihar Terminal (ANVT - 12 km)",
      "New Delhi (NDLS - 18 km)"
    ]
  },
  "gurgaon": {
    "localAreas": [
      "Cyber City & DLF Phase 1-5",
      "Golf Course Road",
      "Golf Course Extension",
      "Sohna Road",
      "MG Road",
      "Udyog Vihar",
      "Sector 29 (Entertainment Hub)",
      "Sector 56",
      "Ambience Island"
    ],
    "touristPlaces": [
      {
        "name": "Kingdom of Dreams (Sector 29)",
        "desc": "Live entertainment theatre and cultural village showcasing theatrical musicals and arts.",
        "type": "Leisure & Family"
      },
      {
        "name": "Cyber Hub & DLF Cyber City",
        "desc": "Iconic futuristic dining, nightlife, and corporate technology park promenade.",
        "type": "Leisure & Family"
      },
      {
        "name": "Sultanpur National Park",
        "desc": "Famous bird sanctuary around a freshwater lake hosting migratory birds from Siberia and Europe.",
        "type": "Scenic Nature"
      },
      {
        "name": "Sheetla Mata Mandir",
        "desc": "Revered historic shrine of Kripi, wife of Guru Dronacharya, visited by lakhs during Chaitra Navratri.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Heritage Transport Museum",
        "desc": "India's premier transport heritage museum showcasing vintage cars, railways, and aviation history.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Indira Gandhi International Airport (DEL - 14 km)"
    ],
    "railwayStations": [
      "Gurgaon Railway Station (GGN)",
      "Delhi Cantt (DEC - 18 km)"
    ]
  },
  "ghaziabad": {
    "localAreas": [
      "Indirapuram",
      "Vaishali",
      "Kaushambi",
      "Raj Nagar Extension",
      "Crossings Republik",
      "Vasundhara",
      "Kavi Nagar",
      "Mohan Nagar"
    ],
    "touristPlaces": [
      {
        "name": "Dudheshwar Nath Temple",
        "desc": "Ancient 5,000-year-old self-manifested Shiva Linga temple celebrated in Hindu folklore.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "City Forest Ghaziabad",
        "desc": "175-acre urban forest park along the Hindon River with boating lakes and horse-riding trails.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Hindon Airport (HDO)",
      "Delhi IGI Airport (DEL - 38 km)"
    ],
    "railwayStations": [
      "Ghaziabad Junction (GZB)",
      "Anand Vihar (ANVT - 8 km)"
    ]
  },
  "amarapur-gandhinagar": {
    "localAreas": [
      "Amarapur Village",
      "Chiloda Circle",
      "Sabarmati River Corridor",
      "Gandhinagar Bypass",
      "NH-48 Link"
    ],
    "touristPlaces": [
      {
        "name": "Gandhinagar Green Corridor",
        "desc": "Expansive green canopy and riverside recreational parks along northern Gandhinagar.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Ahmedabad Airport (AMD - 20 km)"
    ],
    "railwayStations": [
      "Gandhinagar Capital (GNC - 10 km)"
    ]
  },
  "ahmedabad-airport": {
    "localAreas": [
      "Vastrapur",
      "Bodakdev",
      "Satellite",
      "Prahlad Nagar",
      "SG Highway",
      "Navrangpura",
      "Maninagar",
      "Bopal & South Bopal",
      "Thaltej",
      "Gota",
      "Chandkheda",
      "Nikol & Naroda",
      "Paldi",
      "Ashram Road",
      "Airport Circle"
    ],
    "touristPlaces": [
      {
        "name": "Sabarmati Ashram",
        "desc": "Mahatma Gandhi's iconic residence and museum along the river.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sabarmati Riverfront",
        "desc": "Scenic river promenade with flower garden, boating and walks.",
        "type": "Scenic Nature"
      },
      {
        "name": "Adalaj Stepwell (Rudabai Vav)",
        "desc": "15th-century intricately carved 5-storey subterranean stepwell.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Akshardham Temple (Gandhinagar)",
        "desc": "Grand pink sandstone cultural and spiritual complex.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Science City",
        "desc": "Interactive robotics gallery, aquatic gallery and IMAX 3D theatre.",
        "type": "Leisure & Family"
      },
      {
        "name": "Kankaria Lake",
        "desc": "Historic 15th-century lake with zoo, toy train and balloon safari.",
        "type": "Leisure & Family"
      },
      {
        "name": "Sidi Saiyyed Mosque",
        "desc": "World-famous 'Tree of Life' marble jali architecture in old city.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Law Garden Night Market",
        "desc": "Vibrant traditional handicraft stalls, bandhani textiles and street food.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Sardar Vallabhbhai Patel International Airport (AMD)"
    ],
    "railwayStations": [
      "Ahmedabad Junction (Kalupur - ADI)",
      "Sabarmati Junction (SBT)",
      "Maninagar (MAN)"
    ]
  },
  "vadodara-airport": {
    "localAreas": [
      "Alkapuri",
      "Sayajigunj",
      "Akota",
      "Fatehgunj",
      "Karelibaug",
      "Manjalpur",
      "Gotri",
      "Vasna Road",
      "Subhanpura",
      "Makarpura GIDC",
      "Waghodia Road",
      "Harni Road",
      "Sama-Savli Road"
    ],
    "touristPlaces": [
      {
        "name": "Laxmi Vilas Palace",
        "desc": "Magnificent Indo-Saracenic royal residence four times the size of Buckingham Palace.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sayaji Baug (Kamati Baug)",
        "desc": "Sprawling 113-acre royal park with planetarium, zoo and heritage toy train.",
        "type": "Leisure & Family"
      },
      {
        "name": "Baroda Museum & Picture Gallery",
        "desc": "Houses rare European oil paintings, Akota bronzes and an Egyptian mummy.",
        "type": "Heritage & Monument"
      },
      {
        "name": "EME Temple (Dakshinamurthy)",
        "desc": "Unique geodesic aluminium architecture run by Indian Army EME.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Kirti Mandir",
        "desc": "Cenotaph memorial commemorating the illustrious Gaekwad dynasty.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sursagar Lake",
        "desc": "City center lake featuring a grand 120-foot tall statue of Lord Shiva.",
        "type": "Leisure & Family"
      },
      {
        "name": "Champaner-Pavagadh Archaeological Park",
        "desc": "UNESCO World Heritage 8th-14th century forts, mosques and Kalika Mata hilltop shrine.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Vadodara Airport (Civil Aerodrome Harni - BDQ)"
    ],
    "railwayStations": [
      "Vadodara Junction (BRC)"
    ]
  },
  "surat-airport": {
    "localAreas": [
      "Athwa Lines",
      "Vesu",
      "Adajan",
      "Piplod",
      "Varachha",
      "Ring Road Textile Market",
      "Dumas Road",
      "City Light",
      "Rander",
      "Katargam",
      "Althan",
      "Udhna",
      "Hazira Belt",
      "Surat Airport Road"
    ],
    "touristPlaces": [
      {
        "name": "Dumas Beach",
        "desc": "Famous black sand beach known for ocean breeze and street bhajiyas.",
        "type": "Scenic Nature"
      },
      {
        "name": "Surat Castle (Old Fort)",
        "desc": "16th-century historic fort built on Tapi river by Khudawand Khan.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Dutch & Armenian Cemeteries",
        "desc": "Historic colonial mausoleums with grand dome architecture.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sarthana Nature Park",
        "desc": "Lush zoological park with lions, leopards and Tapi canal walks.",
        "type": "Scenic Nature"
      },
      {
        "name": "Gopi Talav",
        "desc": "Revitalized historic lake with urban recreational promenades and fountains.",
        "type": "Leisure & Family"
      },
      {
        "name": "Surat Diamond Bourse & Textile Market",
        "desc": "World's largest office building complex and diamond trading hub.",
        "type": "Shopping & Culture"
      },
      {
        "name": "ISKCON Temple Surat",
        "desc": "Serene spiritual haven dedicated to Sri Sri Radha Damodar.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Surat International Airport (STV)"
    ],
    "railwayStations": [
      "Surat Railway Station (ST)",
      "Udhna Junction (UDN)"
    ]
  },
  "rajkot-airport": {
    "localAreas": [
      "Kalawad Road",
      "Yagnik Road",
      "University Road",
      "150 Feet Ring Road",
      "Amin Marg",
      "Kotecha Chowk",
      "Race Course Ring Road",
      "Mavdi",
      "Nana Mava",
      "Bhaktinagar",
      "Raiya Road",
      "Gondal Road",
      "Aji Dam Area"
    ],
    "touristPlaces": [
      {
        "name": "Kaba Gandhi No Delo",
        "desc": "Mahatma Gandhi's ancestral residence where he spent his childhood.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Watson Museum",
        "desc": "Premier colonial museum displaying Saurashtra heritage, coins and Indus artefacts.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Aji Dam & Garden",
        "desc": "Key reservoir lake surrounded by landscaped gardens, zoo and birdwatching spots.",
        "type": "Scenic Nature"
      },
      {
        "name": "Ishwariya Park & Temple",
        "desc": "Picturesque hill park with boating lake and Mahadev shrine.",
        "type": "Leisure & Family"
      },
      {
        "name": "Rotary Dolls Museum",
        "desc": "Unique museum featuring over 1,600 authentic ethnic dolls from 102 nations.",
        "type": "Leisure & Family"
      },
      {
        "name": "BAPS Swaminarayan Mandir",
        "desc": "Hand-carved pink stone temple famous for peaceful morning and evening aarti.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Pradhyuman Zoological Park",
        "desc": "Large modern open-moat zoo sheltering Asiatic lions, tigers and migratory birds.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Rajkot Hirasar International Airport (HSR)"
    ],
    "railwayStations": [
      "Rajkot Junction (RJT)",
      "Bhakti Nagar (BKNG)"
    ]
  },
  "mumbai-airport": {
    "localAreas": [
      "Bandra West",
      "Juhu",
      "Andheri East & West",
      "Colaba",
      "Marine Drive",
      "Nariman Point",
      "Dadar",
      "Powai",
      "Borivali",
      "Goregaon",
      "Lower Parel",
      "Ghatkopar",
      "Chembur",
      "Malad",
      "Chhatrapati Shivaji Airport Zone"
    ],
    "touristPlaces": [
      {
        "name": "Gateway of India",
        "desc": "Iconic 26-metre yellow basalt triumphal arch built in 1911 overlooking the Arabian Sea harbour.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Marine Drive (Queen's Necklace)",
        "desc": "Famous 3.6 km C-shaped coastal boulevard sparkling with street lights at night.",
        "type": "Scenic Nature"
      },
      {
        "name": "Chhatrapati Shivaji Maharaj Terminus (CSMT)",
        "desc": "UNESCO World Heritage Victorian Gothic railway headquarters built in 1887.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Elephanta Caves",
        "desc": "UNESCO rock-cut 5th-century cave temples dedicated to Lord Shiva on Elephanta Island.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Siddhivinayak Temple (Prabhadevi)",
        "desc": "Legendary Ganesha temple visited by millions of devotees, leaders, and Bollywood stars.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Bandra-Worli Sea Link",
        "desc": "Engineering marvel 8-lane cable-stayed bridge spanning 5.6 km across Mahim Bay.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Juhu Beach & Street Food Promenade",
        "desc": "Lively coastal beach celebrated for Mumbai pav bhaji, bhel puri, and sunset crowds.",
        "type": "Leisure & Family"
      }
    ],
    "airports": [
      "Chhatrapati Shivaji Maharaj International Airport (BOM)"
    ],
    "railwayStations": [
      "CSMT (CSTM)",
      "Mumbai Central (MMCT)",
      "Bandra Terminus (BDTS)",
      "Lokmanya Tilak Terminus (LTT)"
    ]
  },
  "delhi-airport": {
    "localAreas": [
      "Connaught Place",
      "South Extension",
      "Saket",
      "Hauz Khas",
      "Karol Bagh",
      "Dwarka",
      "Rohini",
      "Vasant Kunj",
      "Lajpat Nagar",
      "Pitampura",
      "Janakpuri",
      "Mayur Vihar",
      "Chandni Chowk",
      "Aerocity"
    ],
    "touristPlaces": [
      {
        "name": "India Gate & Kartavya Path",
        "desc": "Iconic 42-metre war memorial arch honoring Indian soldiers, surrounded by lawns.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Red Fort (Lal Qila)",
        "desc": "UNESCO World Heritage 17th-century Mughal fortress of red sandstone built by Shah Jahan.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Qutub Minar Complex",
        "desc": "World's tallest brick minaret standing 72.5 metres, built in 1192 AD by Qutb-ud-din Aibak.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Swaminarayan Akshardham Temple",
        "desc": "Sprawling traditional stone temple showcasing 10,000 years of Indian culture and spirituality.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Humayun's Tomb",
        "desc": "First garden-tomb on the Indian subcontinent, precursor to the Taj Mahal.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Lotus Temple (Bahá'í House of Worship)",
        "desc": "Flowerlike white marble architectural masterpiece open to all faiths.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Chandni Chowk & Jama Masjid",
        "desc": "Asia's largest bustling historic spice and street food bazaar.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Indira Gandhi International Airport (DEL)"
    ],
    "railwayStations": [
      "New Delhi Railway Station (NDLS)",
      "Old Delhi (DLI)",
      "Hazrat Nizamuddin (NZM)",
      "Anand Vihar (ANVT)"
    ]
  },
  "babatpur": {
    "localAreas": [
      "Assi Ghat",
      "Dashashwamedh Ghat",
      "Godowlia",
      "Kashi Vishwanath Corridor",
      "Cantt (Varanasi Junction)",
      "Lanka (BHU)",
      "Sigra",
      "Mahmoorganj",
      "Sarnath",
      "Shivpur",
      "Pandeypur",
      "Babatpur Airport Zone",
      "Ramnagar"
    ],
    "touristPlaces": [
      {
        "name": "Kashi Vishwanath Temple Corridor",
        "desc": "Sacred Golden Temple dedicated to Lord Shiva on the holy banks of the Ganges.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Dashashwamedh Ghat & Evening Ganga Aarti",
        "desc": "Mesmerizing daily evening ritual of brass lamps and Vedic chants on the riverbank.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Assi Ghat",
        "desc": "Southernmost ghat known for peaceful morning yoga, Subah-e-Banaras and sunrise boat rides.",
        "type": "Scenic Nature"
      },
      {
        "name": "Sarnath Buddhist Sacred Complex",
        "desc": "Site of Lord Buddha's first sermon, Dhamek Stupa and Ashoka Pillar Lion Capital.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Manikarnika & Harishchandra Ghats",
        "desc": "Ancient sacred cremation ghats symbolizing the eternal cycle of life and salvation (Moksha).",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Ramnagar Fort & Museum",
        "desc": "18th-century royal palace of the Maharaja of Banaras on the eastern bank of the Ganges.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Banaras Hindu University (BHU) & New Vishwanath Temple",
        "desc": "Sprawling heritage university campus and the tallest temple tower in India.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sankat Mochan Hanuman Temple",
        "desc": "Revered temple founded by Goswami Tulsidas, author of the Ramcharitmanas.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Lal Bahadur Shastri International Airport (Babatpur - VNS)"
    ],
    "railwayStations": [
      "Varanasi Junction (BSB)",
      "Banaras (BSBS - Manduadih)",
      "Pt. Deen Dayal Upadhyaya Junction (DDU)"
    ]
  },
  "ddu-railway-station": {
    "localAreas": [
      "Assi Ghat",
      "Dashashwamedh Ghat",
      "Godowlia",
      "Kashi Vishwanath Corridor",
      "Cantt (Varanasi Junction)",
      "Lanka (BHU)",
      "Sigra",
      "Mahmoorganj",
      "Sarnath",
      "Shivpur",
      "Pandeypur",
      "Babatpur Airport Zone",
      "Ramnagar"
    ],
    "touristPlaces": [
      {
        "name": "Kashi Vishwanath Temple Corridor",
        "desc": "Sacred Golden Temple dedicated to Lord Shiva on the holy banks of the Ganges.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Dashashwamedh Ghat & Evening Ganga Aarti",
        "desc": "Mesmerizing daily evening ritual of brass lamps and Vedic chants on the riverbank.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Assi Ghat",
        "desc": "Southernmost ghat known for peaceful morning yoga, Subah-e-Banaras and sunrise boat rides.",
        "type": "Scenic Nature"
      },
      {
        "name": "Sarnath Buddhist Sacred Complex",
        "desc": "Site of Lord Buddha's first sermon, Dhamek Stupa and Ashoka Pillar Lion Capital.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Manikarnika & Harishchandra Ghats",
        "desc": "Ancient sacred cremation ghats symbolizing the eternal cycle of life and salvation (Moksha).",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Ramnagar Fort & Museum",
        "desc": "18th-century royal palace of the Maharaja of Banaras on the eastern bank of the Ganges.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Banaras Hindu University (BHU) & New Vishwanath Temple",
        "desc": "Sprawling heritage university campus and the tallest temple tower in India.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sankat Mochan Hanuman Temple",
        "desc": "Revered temple founded by Goswami Tulsidas, author of the Ramcharitmanas.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Lal Bahadur Shastri International Airport (Babatpur - VNS)"
    ],
    "railwayStations": [
      "Varanasi Junction (BSB)",
      "Banaras (BSBS - Manduadih)",
      "Pt. Deen Dayal Upadhyaya Junction (DDU)"
    ]
  },
  "bhu": {
    "localAreas": [
      "Assi Ghat",
      "Dashashwamedh Ghat",
      "Godowlia",
      "Kashi Vishwanath Corridor",
      "Cantt (Varanasi Junction)",
      "Lanka (BHU)",
      "Sigra",
      "Mahmoorganj",
      "Sarnath",
      "Shivpur",
      "Pandeypur",
      "Babatpur Airport Zone",
      "Ramnagar"
    ],
    "touristPlaces": [
      {
        "name": "Kashi Vishwanath Temple Corridor",
        "desc": "Sacred Golden Temple dedicated to Lord Shiva on the holy banks of the Ganges.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Dashashwamedh Ghat & Evening Ganga Aarti",
        "desc": "Mesmerizing daily evening ritual of brass lamps and Vedic chants on the riverbank.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Assi Ghat",
        "desc": "Southernmost ghat known for peaceful morning yoga, Subah-e-Banaras and sunrise boat rides.",
        "type": "Scenic Nature"
      },
      {
        "name": "Sarnath Buddhist Sacred Complex",
        "desc": "Site of Lord Buddha's first sermon, Dhamek Stupa and Ashoka Pillar Lion Capital.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Manikarnika & Harishchandra Ghats",
        "desc": "Ancient sacred cremation ghats symbolizing the eternal cycle of life and salvation (Moksha).",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Ramnagar Fort & Museum",
        "desc": "18th-century royal palace of the Maharaja of Banaras on the eastern bank of the Ganges.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Banaras Hindu University (BHU) & New Vishwanath Temple",
        "desc": "Sprawling heritage university campus and the tallest temple tower in India.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sankat Mochan Hanuman Temple",
        "desc": "Revered temple founded by Goswami Tulsidas, author of the Ramcharitmanas.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Lal Bahadur Shastri International Airport (Babatpur - VNS)"
    ],
    "railwayStations": [
      "Varanasi Junction (BSB)",
      "Banaras (BSBS - Manduadih)",
      "Pt. Deen Dayal Upadhyaya Junction (DDU)"
    ]
  },
  "sarnath": {
    "localAreas": [
      "Assi Ghat",
      "Dashashwamedh Ghat",
      "Godowlia",
      "Kashi Vishwanath Corridor",
      "Cantt (Varanasi Junction)",
      "Lanka (BHU)",
      "Sigra",
      "Mahmoorganj",
      "Sarnath",
      "Shivpur",
      "Pandeypur",
      "Babatpur Airport Zone",
      "Ramnagar"
    ],
    "touristPlaces": [
      {
        "name": "Kashi Vishwanath Temple Corridor",
        "desc": "Sacred Golden Temple dedicated to Lord Shiva on the holy banks of the Ganges.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Dashashwamedh Ghat & Evening Ganga Aarti",
        "desc": "Mesmerizing daily evening ritual of brass lamps and Vedic chants on the riverbank.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Assi Ghat",
        "desc": "Southernmost ghat known for peaceful morning yoga, Subah-e-Banaras and sunrise boat rides.",
        "type": "Scenic Nature"
      },
      {
        "name": "Sarnath Buddhist Sacred Complex",
        "desc": "Site of Lord Buddha's first sermon, Dhamek Stupa and Ashoka Pillar Lion Capital.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Manikarnika & Harishchandra Ghats",
        "desc": "Ancient sacred cremation ghats symbolizing the eternal cycle of life and salvation (Moksha).",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Ramnagar Fort & Museum",
        "desc": "18th-century royal palace of the Maharaja of Banaras on the eastern bank of the Ganges.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Banaras Hindu University (BHU) & New Vishwanath Temple",
        "desc": "Sprawling heritage university campus and the tallest temple tower in India.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sankat Mochan Hanuman Temple",
        "desc": "Revered temple founded by Goswami Tulsidas, author of the Ramcharitmanas.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Lal Bahadur Shastri International Airport (Babatpur - VNS)"
    ],
    "railwayStations": [
      "Varanasi Junction (BSB)",
      "Banaras (BSBS - Manduadih)",
      "Pt. Deen Dayal Upadhyaya Junction (DDU)"
    ]
  },
  "ramnagar": {
    "localAreas": [
      "Assi Ghat",
      "Dashashwamedh Ghat",
      "Godowlia",
      "Kashi Vishwanath Corridor",
      "Cantt (Varanasi Junction)",
      "Lanka (BHU)",
      "Sigra",
      "Mahmoorganj",
      "Sarnath",
      "Shivpur",
      "Pandeypur",
      "Babatpur Airport Zone",
      "Ramnagar"
    ],
    "touristPlaces": [
      {
        "name": "Kashi Vishwanath Temple Corridor",
        "desc": "Sacred Golden Temple dedicated to Lord Shiva on the holy banks of the Ganges.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Dashashwamedh Ghat & Evening Ganga Aarti",
        "desc": "Mesmerizing daily evening ritual of brass lamps and Vedic chants on the riverbank.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Assi Ghat",
        "desc": "Southernmost ghat known for peaceful morning yoga, Subah-e-Banaras and sunrise boat rides.",
        "type": "Scenic Nature"
      },
      {
        "name": "Sarnath Buddhist Sacred Complex",
        "desc": "Site of Lord Buddha's first sermon, Dhamek Stupa and Ashoka Pillar Lion Capital.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Manikarnika & Harishchandra Ghats",
        "desc": "Ancient sacred cremation ghats symbolizing the eternal cycle of life and salvation (Moksha).",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Ramnagar Fort & Museum",
        "desc": "18th-century royal palace of the Maharaja of Banaras on the eastern bank of the Ganges.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Banaras Hindu University (BHU) & New Vishwanath Temple",
        "desc": "Sprawling heritage university campus and the tallest temple tower in India.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sankat Mochan Hanuman Temple",
        "desc": "Revered temple founded by Goswami Tulsidas, author of the Ramcharitmanas.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Lal Bahadur Shastri International Airport (Babatpur - VNS)"
    ],
    "railwayStations": [
      "Varanasi Junction (BSB)",
      "Banaras (BSBS - Manduadih)",
      "Pt. Deen Dayal Upadhyaya Junction (DDU)"
    ]
  },
  "allahabad": {
    "localAreas": [
      "Civil Lines",
      "Sangam Marg",
      "George Town",
      "Ashok Nagar",
      "Katra",
      "Naini",
      "Jhusi",
      "Tagoretown",
      "Allahabad University",
      "Prayagraj Junction Area",
      "Subedarganj",
      "Kareli"
    ],
    "touristPlaces": [
      {
        "name": "Triveni Sangam",
        "desc": "Most sacred confluence of Ganga, Yamuna, and subterranean Saraswati rivers; site of the Kumbh Mela.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Allahabad Fort (Akbar's Fort)",
        "desc": "Imposing 1583 AD sandstone fortress commanding the confluence, housing the sacred Akshayavat tree.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Anand Bhavan & Swaraj Bhavan",
        "desc": "Ancestral estate of the Nehru-Gandhi family, now preserved as an Indian independence museum.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Khusro Bagh",
        "desc": "17th-century walled Mughal garden housing magnificent domed sandstone mausoleums.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Bade Hanuman Ji Mandir",
        "desc": "Unique reclining idol of Lord Hanuman near the Sangam, submerged during annual monsoon floods.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "All Saints Cathedral (Patthar Girja)",
        "desc": "Gothic Revival Victorian cathedral with stained-glass windows and marble choir.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Prayagraj Airport (Bamrauli - IXD)"
    ],
    "railwayStations": [
      "Prayagraj Junction (PRYJ)",
      "Subedarganj (SFG)",
      "Naini Junction (NYN)"
    ]
  },
  "bengaluru": {
    "localAreas": [
      "Indiranagar",
      "Koramangala",
      "Whitefield",
      "HSR Layout",
      "Electronic City",
      "Jayanagar",
      "Marathahalli",
      "Bellandur",
      "Malleshwaram",
      "Hebbal",
      "JP Nagar",
      "MG Road",
      "Yelahanka",
      "Kempegowda Airport Road"
    ],
    "touristPlaces": [
      {
        "name": "Bangalore Palace",
        "desc": "19th-century Tudor-style royal palace built by Chamaraja Wadiyar with stained glass and fortified towers.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Lalbagh Botanical Garden",
        "desc": "240-acre garden commissioned by Hyder Ali featuring iconic glass house and centuries-old trees.",
        "type": "Scenic Nature"
      },
      {
        "name": "Cubbon Park & Vidhana Soudha",
        "desc": "300-acre green lung of the city facing Karnataka's grand Neo-Dravidian legislative palace.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Bannerghatta Biological Park",
        "desc": "Wild safari park with tigers, lions, and India's first butterfly enclosure.",
        "type": "Scenic Nature"
      },
      {
        "name": "ISKCON Temple Bangalore (Hare Krishna Hill)",
        "desc": "One of the world's largest modern Vedic temple complexes atop a granite hillock.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Nandi Hills (Nearby)",
        "desc": "Picturesque hill fortress at 4,850 ft elevation popular for sunrise clouds and Tipu's Drop.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Kempegowda International Airport Bengaluru (BLR)"
    ],
    "railwayStations": [
      "KSR Bengaluru City Junction (SBC)",
      "Yesvantpur Junction (YPR)",
      "Bangalore Cantt (BNC)"
    ]
  },
  "bodhgaya": {
    "localAreas": [
      "Bodhgaya Temple Complex",
      "Kalachakra Ground",
      "Sujata Bypass",
      "Gaya Junction Area",
      "Vishnupad Temple Area",
      "Civil Lines",
      "Rampur",
      "Gaya Airport Road"
    ],
    "touristPlaces": [
      {
        "name": "Mahabodhi Temple Complex (UNESCO Site)",
        "desc": "World-renowned Buddhist shrine marking the holy spot where Prince Siddhartha attained supreme Enlightenment.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Bodhi Tree & Vajrasana (Diamond Throne)",
        "desc": "Sacred descendant of the historic peepal tree under which Buddha meditated for 49 days.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Vishnupad Temple (Gaya)",
        "desc": "Ancient Hindu temple dedicated to Lord Vishnu featuring a 40-cm footprint in solid basalt rock.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Great Buddha Statue (80-foot)",
        "desc": "Colossal seated sandstone Buddha statue unveiled by the Dalai Lama in 1989.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Falgu River Pinda Daan Ghats",
        "desc": "Holy pilgrimage river where millions of Hindus perform ancestral rites for liberation of souls.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Gaya International Airport (GAY)"
    ],
    "railwayStations": [
      "Gaya Junction (GAYA)"
    ]
  },
  "bodh-gaya": {
    "localAreas": [
      "Bodhgaya Temple Complex",
      "Kalachakra Ground",
      "Sujata Bypass",
      "Gaya Junction Area",
      "Vishnupad Temple Area",
      "Civil Lines",
      "Rampur",
      "Gaya Airport Road"
    ],
    "touristPlaces": [
      {
        "name": "Mahabodhi Temple Complex (UNESCO Site)",
        "desc": "World-renowned Buddhist shrine marking the holy spot where Prince Siddhartha attained supreme Enlightenment.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Bodhi Tree & Vajrasana (Diamond Throne)",
        "desc": "Sacred descendant of the historic peepal tree under which Buddha meditated for 49 days.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Vishnupad Temple (Gaya)",
        "desc": "Ancient Hindu temple dedicated to Lord Vishnu featuring a 40-cm footprint in solid basalt rock.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Great Buddha Statue (80-foot)",
        "desc": "Colossal seated sandstone Buddha statue unveiled by the Dalai Lama in 1989.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Falgu River Pinda Daan Ghats",
        "desc": "Holy pilgrimage river where millions of Hindus perform ancestral rites for liberation of souls.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Gaya International Airport (GAY)"
    ],
    "railwayStations": [
      "Gaya Junction (GAYA)"
    ]
  },
  "shirdi-airport": {
    "localAreas": [
      "Samadhi Mandir Complex",
      "Pimpalwadi Road",
      "Nagar-Manmad Highway",
      "Sai Ashram Area",
      "Dwarkamai Marg",
      "Shirdi Airport Road",
      "Chavadi Road"
    ],
    "touristPlaces": [
      {
        "name": "Shri Sai Baba Samadhi Mandir",
        "desc": "World-famous holy shrine attracting millions of devotees seeking blessings from Sai Baba of Shirdi.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Dwarkamai & Chavadi",
        "desc": "Sacred mosque where Sai Baba lived for decades, containing the eternal sacred fire (Dhuni Maa).",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Lendi Baug Garden",
        "desc": "Serene green garden watered by Sai Baba, featuring the perpetually lit Nanda Deep lamp.",
        "type": "Scenic Nature"
      },
      {
        "name": "Sai Teerth Spiritual Theme Park",
        "desc": "India's first devotional theme park featuring 5D shows, robotic temples, and heritage displays.",
        "type": "Leisure & Family"
      },
      {
        "name": "Shani Shingnapur (Nearby)",
        "desc": "Famous doorless village and shrine of Lord Shani standing under open sky, 70 km away.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Shirdi International Airport (SAG)"
    ],
    "railwayStations": [
      "Sainagar Shirdi Railway Station (SNSI)",
      "Kopargaon (KPG - 15 km)"
    ]
  },
  "indira-gandhi-airport": {
    "localAreas": [
      "Connaught Place",
      "South Extension",
      "Saket",
      "Hauz Khas",
      "Karol Bagh",
      "Dwarka",
      "Rohini",
      "Vasant Kunj",
      "Lajpat Nagar",
      "Pitampura",
      "Janakpuri",
      "Mayur Vihar",
      "Chandni Chowk",
      "Aerocity"
    ],
    "touristPlaces": [
      {
        "name": "India Gate & Kartavya Path",
        "desc": "Iconic 42-metre war memorial arch honoring Indian soldiers, surrounded by lawns.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Red Fort (Lal Qila)",
        "desc": "UNESCO World Heritage 17th-century Mughal fortress of red sandstone built by Shah Jahan.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Qutub Minar Complex",
        "desc": "World's tallest brick minaret standing 72.5 metres, built in 1192 AD by Qutb-ud-din Aibak.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Swaminarayan Akshardham Temple",
        "desc": "Sprawling traditional stone temple showcasing 10,000 years of Indian culture and spirituality.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Humayun's Tomb",
        "desc": "First garden-tomb on the Indian subcontinent, precursor to the Taj Mahal.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Lotus Temple (Bahá'í House of Worship)",
        "desc": "Flowerlike white marble architectural masterpiece open to all faiths.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Chandni Chowk & Jama Masjid",
        "desc": "Asia's largest bustling historic spice and street food bazaar.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Indira Gandhi International Airport (DEL)"
    ],
    "railwayStations": [
      "New Delhi Railway Station (NDLS)",
      "Old Delhi (DLI)",
      "Hazrat Nizamuddin (NZM)",
      "Anand Vihar (ANVT)"
    ]
  },
  "kempegowda-international-airport": {
    "localAreas": [
      "Indiranagar",
      "Koramangala",
      "Whitefield",
      "HSR Layout",
      "Electronic City",
      "Jayanagar",
      "Marathahalli",
      "Bellandur",
      "Malleshwaram",
      "Hebbal",
      "JP Nagar",
      "MG Road",
      "Yelahanka",
      "Kempegowda Airport Road"
    ],
    "touristPlaces": [
      {
        "name": "Bangalore Palace",
        "desc": "19th-century Tudor-style royal palace built by Chamaraja Wadiyar with stained glass and fortified towers.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Lalbagh Botanical Garden",
        "desc": "240-acre garden commissioned by Hyder Ali featuring iconic glass house and centuries-old trees.",
        "type": "Scenic Nature"
      },
      {
        "name": "Cubbon Park & Vidhana Soudha",
        "desc": "300-acre green lung of the city facing Karnataka's grand Neo-Dravidian legislative palace.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Bannerghatta Biological Park",
        "desc": "Wild safari park with tigers, lions, and India's first butterfly enclosure.",
        "type": "Scenic Nature"
      },
      {
        "name": "ISKCON Temple Bangalore (Hare Krishna Hill)",
        "desc": "One of the world's largest modern Vedic temple complexes atop a granite hillock.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Nandi Hills (Nearby)",
        "desc": "Picturesque hill fortress at 4,850 ft elevation popular for sunrise clouds and Tipu's Drop.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Kempegowda International Airport Bengaluru (BLR)"
    ],
    "railwayStations": [
      "KSR Bengaluru City Junction (SBC)",
      "Yesvantpur Junction (YPR)",
      "Bangalore Cantt (BNC)"
    ]
  },
  "chhatrapati-shivaji-airport": {
    "localAreas": [
      "Bandra West",
      "Juhu",
      "Andheri East & West",
      "Colaba",
      "Marine Drive",
      "Nariman Point",
      "Dadar",
      "Powai",
      "Borivali",
      "Goregaon",
      "Lower Parel",
      "Ghatkopar",
      "Chembur",
      "Malad",
      "Chhatrapati Shivaji Airport Zone"
    ],
    "touristPlaces": [
      {
        "name": "Gateway of India",
        "desc": "Iconic 26-metre yellow basalt triumphal arch built in 1911 overlooking the Arabian Sea harbour.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Marine Drive (Queen's Necklace)",
        "desc": "Famous 3.6 km C-shaped coastal boulevard sparkling with street lights at night.",
        "type": "Scenic Nature"
      },
      {
        "name": "Chhatrapati Shivaji Maharaj Terminus (CSMT)",
        "desc": "UNESCO World Heritage Victorian Gothic railway headquarters built in 1887.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Elephanta Caves",
        "desc": "UNESCO rock-cut 5th-century cave temples dedicated to Lord Shiva on Elephanta Island.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Siddhivinayak Temple (Prabhadevi)",
        "desc": "Legendary Ganesha temple visited by millions of devotees, leaders, and Bollywood stars.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Bandra-Worli Sea Link",
        "desc": "Engineering marvel 8-lane cable-stayed bridge spanning 5.6 km across Mahim Bay.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Juhu Beach & Street Food Promenade",
        "desc": "Lively coastal beach celebrated for Mumbai pav bhaji, bhel puri, and sunset crowds.",
        "type": "Leisure & Family"
      }
    ],
    "airports": [
      "Chhatrapati Shivaji Maharaj International Airport (BOM)"
    ],
    "railwayStations": [
      "CSMT (CSTM)",
      "Mumbai Central (MMCT)",
      "Bandra Terminus (BDTS)",
      "Lokmanya Tilak Terminus (LTT)"
    ]
  },
  "chhatrapati-shivaji-maharaj-airport": {
    "localAreas": [
      "Bandra West",
      "Juhu",
      "Andheri East & West",
      "Colaba",
      "Marine Drive",
      "Nariman Point",
      "Dadar",
      "Powai",
      "Borivali",
      "Goregaon",
      "Lower Parel",
      "Ghatkopar",
      "Chembur",
      "Malad",
      "Chhatrapati Shivaji Airport Zone"
    ],
    "touristPlaces": [
      {
        "name": "Gateway of India",
        "desc": "Iconic 26-metre yellow basalt triumphal arch built in 1911 overlooking the Arabian Sea harbour.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Marine Drive (Queen's Necklace)",
        "desc": "Famous 3.6 km C-shaped coastal boulevard sparkling with street lights at night.",
        "type": "Scenic Nature"
      },
      {
        "name": "Chhatrapati Shivaji Maharaj Terminus (CSMT)",
        "desc": "UNESCO World Heritage Victorian Gothic railway headquarters built in 1887.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Elephanta Caves",
        "desc": "UNESCO rock-cut 5th-century cave temples dedicated to Lord Shiva on Elephanta Island.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Siddhivinayak Temple (Prabhadevi)",
        "desc": "Legendary Ganesha temple visited by millions of devotees, leaders, and Bollywood stars.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Bandra-Worli Sea Link",
        "desc": "Engineering marvel 8-lane cable-stayed bridge spanning 5.6 km across Mahim Bay.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Juhu Beach & Street Food Promenade",
        "desc": "Lively coastal beach celebrated for Mumbai pav bhaji, bhel puri, and sunset crowds.",
        "type": "Leisure & Family"
      }
    ],
    "airports": [
      "Chhatrapati Shivaji Maharaj International Airport (BOM)"
    ],
    "railwayStations": [
      "CSMT (CSTM)",
      "Mumbai Central (MMCT)",
      "Bandra Terminus (BDTS)",
      "Lokmanya Tilak Terminus (LTT)"
    ]
  },
  "navi-mumbai-airport": {
    "localAreas": [
      "Bandra West",
      "Juhu",
      "Andheri East & West",
      "Colaba",
      "Marine Drive",
      "Nariman Point",
      "Dadar",
      "Powai",
      "Borivali",
      "Goregaon",
      "Lower Parel",
      "Ghatkopar",
      "Chembur",
      "Malad",
      "Chhatrapati Shivaji Airport Zone"
    ],
    "touristPlaces": [
      {
        "name": "Gateway of India",
        "desc": "Iconic 26-metre yellow basalt triumphal arch built in 1911 overlooking the Arabian Sea harbour.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Marine Drive (Queen's Necklace)",
        "desc": "Famous 3.6 km C-shaped coastal boulevard sparkling with street lights at night.",
        "type": "Scenic Nature"
      },
      {
        "name": "Chhatrapati Shivaji Maharaj Terminus (CSMT)",
        "desc": "UNESCO World Heritage Victorian Gothic railway headquarters built in 1887.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Elephanta Caves",
        "desc": "UNESCO rock-cut 5th-century cave temples dedicated to Lord Shiva on Elephanta Island.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Siddhivinayak Temple (Prabhadevi)",
        "desc": "Legendary Ganesha temple visited by millions of devotees, leaders, and Bollywood stars.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Bandra-Worli Sea Link",
        "desc": "Engineering marvel 8-lane cable-stayed bridge spanning 5.6 km across Mahim Bay.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Juhu Beach & Street Food Promenade",
        "desc": "Lively coastal beach celebrated for Mumbai pav bhaji, bhel puri, and sunset crowds.",
        "type": "Leisure & Family"
      }
    ],
    "airports": [
      "Chhatrapati Shivaji Maharaj International Airport (BOM)"
    ],
    "railwayStations": [
      "CSMT (CSTM)",
      "Mumbai Central (MMCT)",
      "Bandra Terminus (BDTS)",
      "Lokmanya Tilak Terminus (LTT)"
    ]
  },
  "jolly-grant-airport": {
    "localAreas": [
      "Rajpur Road",
      "Clock Tower",
      "Ballupur",
      "Clement Town",
      "Jakhan",
      "Vasant Vihar",
      "Sahastradhara Road",
      "ISBT Dehradun",
      "Dehradun Railway Station Area",
      "Jolly Grant Area"
    ],
    "touristPlaces": [
      {
        "name": "Robber's Cave (Guchhupani)",
        "desc": "Natural limestone river cave where a stream disappears underground and re-emerges.",
        "type": "Scenic Nature"
      },
      {
        "name": "Sahastradhara Natural Sulphur Springs",
        "desc": "Thousands of natural cascading waterfalls with therapeutic sulphur-rich pools.",
        "type": "Scenic Nature"
      },
      {
        "name": "Forest Research Institute (FRI)",
        "desc": "Colonial Greco-Roman architectural masterpiece and botanical museum.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Mindrolling Monastery (Clement Town)",
        "desc": "One of India's largest Tibetan Buddhist centers featuring a 185-foot Great Stupa.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Tapkeshwar Mahadev Temple",
        "desc": "Ancient cave shrine where natural water droplets continuously drip on the Shiva Linga.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Mussoorie Queen of the Hills (Nearby)",
        "desc": "Famous colonial hill station just 32 km uphill offering Kempty Falls and mountain views.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Dehradun Jolly Grant Airport (DED)"
    ],
    "railwayStations": [
      "Dehradun Railway Station (DDN)"
    ]
  },
  "hindon-airport": {
    "localAreas": [
      "Indirapuram",
      "Vaishali",
      "Kaushambi",
      "Raj Nagar Extension",
      "Crossings Republik",
      "Vasundhara",
      "Kavi Nagar",
      "Mohan Nagar"
    ],
    "touristPlaces": [
      {
        "name": "Dudheshwar Nath Temple",
        "desc": "Ancient 5,000-year-old self-manifested Shiva Linga temple celebrated in Hindu folklore.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "City Forest Ghaziabad",
        "desc": "175-acre urban forest park along the Hindon River with boating lakes and horse-riding trails.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Hindon Airport (HDO)",
      "Delhi IGI Airport (DEL - 38 km)"
    ],
    "railwayStations": [
      "Ghaziabad Junction (GZB)",
      "Anand Vihar (ANVT - 8 km)"
    ]
  },
  "agra-airport": {
    "localAreas": [
      "Tajganj",
      "Fatehabad Road",
      "Sanjay Place",
      "Dayalbagh",
      "Shahganj",
      "Kamla Nagar",
      "Sikandra",
      "Idgah",
      "Agra Cantt",
      "Sadar Bazaar",
      "Raja Ki Mandi"
    ],
    "touristPlaces": [
      {
        "name": "Taj Mahal",
        "desc": "UNESCO World Heritage Site and New 7 Wonder of the World; iconic white marble mausoleum of love.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Agra Fort (Red Fort of Agra)",
        "desc": "Massive 16th-century Mughal red sandstone imperial palace fortress overlooking the Yamuna River.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Fatehpur Sikri",
        "desc": "Emperor Akbar's royal capital city featuring Buland Darwaza and Salim Chishti Dargah.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Mehtab Bagh (Moonlight Garden)",
        "desc": "Charbagh complex on the opposite bank of Yamuna offering sunset views of Taj Mahal.",
        "type": "Scenic Nature"
      },
      {
        "name": "Tomb of I'timād-ud-Daulah (Baby Taj)",
        "desc": "First Mughal structure built entirely of white marble with delicate pietra dura inlay work.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sikandra (Akbar's Tomb)",
        "desc": "Unique multi-tiered red sandstone and marble tomb set in a deer park.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Agra Airport (Kheria - AGR)",
      "Delhi IGI Airport (DEL - 215 km via Yamuna Expressway)"
    ],
    "railwayStations": [
      "Agra Cantt (AGC)",
      "Agra Fort (AF)",
      "Raja Ki Mandi (RKM)"
    ]
  },
  "jaipur-airport": {
    "localAreas": [
      "C-Scheme",
      "Malviya Nagar",
      "Vaishali Nagar",
      "Mansarovar",
      "Tonk Road",
      "Raja Park",
      "MI Road",
      "Bani Park",
      "Bapu Nagar",
      "Jaipur Airport Zone",
      "Ajmer Road"
    ],
    "touristPlaces": [
      {
        "name": "Hawa Mahal (Palace of Winds)",
        "desc": "1799 pink sandstone facade with 953 honeycomb windows designed for royal women.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Amber Fort & Palace (Amer)",
        "desc": "Hilltop Rajput fortress of pale yellow and pink sandstone featuring the opulent Sheesh Mahal.",
        "type": "Heritage & Monument"
      },
      {
        "name": "City Palace Jaipur",
        "desc": "Sprawling royal palace complex blending Rajasthani and Mughal architectural courtyards.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Jantar Mantar (UNESCO Site)",
        "desc": "World's largest stone astronomical observatory featuring the giant Vrihat Samrat Yantra sundial.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Nahargarh & Jaigarh Forts",
        "desc": "Hill fortresses overlooking the Pink City and housing Jaivana, the world's largest cannon on wheels.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Jal Mahal (Water Palace)",
        "desc": "Romantic 18th-century palace floating in the center of the serene Man Sagar Lake.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Jaipur International Airport (JAI)"
    ],
    "railwayStations": [
      "Jaipur Junction (JP)",
      "Gandhinagar Jaipur (GADJ)"
    ]
  },
  "chandigarh-airport": {
    "localAreas": [
      "Sector 17 (City Centre)",
      "Sector 35",
      "Sector 43 (ISBT)",
      "Sector 22",
      "Sector 8 & 9",
      "Sukhna Lake Zone",
      "IT Park Chandigarh",
      "Manimajra",
      "Mohali Phase 1-11",
      "Panchkula Sector 1-20"
    ],
    "touristPlaces": [
      {
        "name": "Rock Garden of Chandigarh",
        "desc": "Nek Chand's world-famous 40-acre sculpture garden created entirely from industrial and domestic waste.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sukhna Lake",
        "desc": "Serene 3 sq km artificial reservoir at the foothills of the Himalayas, popular for boating and jogging.",
        "type": "Scenic Nature"
      },
      {
        "name": "Zakir Hussain Rose Garden",
        "desc": "Asia's largest rose garden spanning 30 acres with 1,600 different species of roses.",
        "type": "Scenic Nature"
      },
      {
        "name": "Capitol Complex (UNESCO World Heritage)",
        "desc": "Le Corbusier's architectural masterpiece housing the High Court, Secretariat, and Open Hand Monument.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Elante Mall & Nexus",
        "desc": "Northern India's premier high-end shopping, dining, and multiplex entertainment destination.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Shaheed Bhagat Singh International Airport Chandigarh (IXC)"
    ],
    "railwayStations": [
      "Chandigarh Junction (CDG)"
    ]
  },
  "lucknow-airport": {
    "localAreas": [
      "Hazratganj",
      "Gomti Nagar",
      "Indira Nagar",
      "Alambagh",
      "Charbagh",
      "Mahanagar",
      "Aminabad",
      "Vibhuti Khand",
      "Shaheed Path",
      "Ashiyana",
      "Jankipuram",
      "Chaudhary Charan Singh Airport Zone"
    ],
    "touristPlaces": [
      {
        "name": "Bara Imambara & Bhool Bhulaiya",
        "desc": "Monumental 1784 Awadhi palace featuring unsupported vaulted arched hall and confusing labyrinth.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Chota Imambara (Husainabad)",
        "desc": "Ornate silver-embellished mausoleum adorned with Belgian chandeliers and gilded domes.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Rumi Darwaza (Turkish Gate)",
        "desc": "60-foot tall grand gateway constructed under Nawab Asaf-ud-Daula, symbol of Lucknow.",
        "type": "Heritage & Monument"
      },
      {
        "name": "The British Residency",
        "desc": "Historic 1857 Siege of Lucknow battle memorial ruins preserved in picturesque park grounds.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Gomti Riverfront Promenade",
        "desc": "Modern landscaped riverside walkways with illuminated musical fountains and boating.",
        "type": "Scenic Nature"
      },
      {
        "name": "Hazratganj & Aminabad Bazaars",
        "desc": "World capital for authentic Chikankari embroidery, Lucknawi tunday kebabs and Awadhi sweets.",
        "type": "Shopping & Culture"
      }
    ],
    "airports": [
      "Chaudhary Charan Singh International Airport (Amausi - LKO)"
    ],
    "railwayStations": [
      "Lucknow Charbagh (LKO / LJN)",
      "Gomti Nagar (GTNR)"
    ]
  },
  "ayodhya-airport": {
    "localAreas": [
      "Ram Janmabhoomi Complex",
      "Hanuman Garhi",
      "Naya Ghat",
      "Ram Ki Paidi",
      "Tedhi Bazar",
      "Civil Lines",
      "Faizabad Chowk",
      "Deokali",
      "Saryu Riverfront",
      "Ayodhya Dham Station Area",
      "Airport Road"
    ],
    "touristPlaces": [
      {
        "name": "Shri Ram Janmabhoomi Mandir",
        "desc": "Magnificent newly consecrated grand Nagara-style temple at the sacred birthplace of Lord Rama.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Hanuman Garhi Temple",
        "desc": "10th-century cave temple fortress with 76 steps dedicated to Lord Hanuman, protector of Ayodhya.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Kanak Bhawan (Sita-Ram Mahal)",
        "desc": "Exquisite golden palace gifted to Devi Sita by Queen Kaikeyi, adorned with gold crowns.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Saryu Ghat & Ram Ki Paidi",
        "desc": "Majestic riverfront steps on the holy Saryu River where millions celebrate Deepotsav.",
        "type": "Scenic Nature"
      },
      {
        "name": "Nageshwarnath Temple",
        "desc": "Ancient temple established by Kush, son of Lord Rama, dedicated to Lord Shiva.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Gulab Bari & Bahu Begum Mausoleum",
        "desc": "Mughal and Awadhi heritage monuments in adjacent historic Faizabad.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Surya Kund & Bharat Kund",
        "desc": "Sacred water tanks associated with the Sun God and Prince Bharat's tapasya during Rama's exile.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Maharishi Valmiki International Airport Ayodhya Dham (AYJ)"
    ],
    "railwayStations": [
      "Ayodhya Dham Junction (AY)",
      "Ayodhya Cantt (AYC)"
    ]
  },
  "prayagraj-airport": {
    "localAreas": [
      "Civil Lines",
      "Sangam Marg",
      "George Town",
      "Ashok Nagar",
      "Katra",
      "Naini",
      "Jhusi",
      "Tagoretown",
      "Allahabad University",
      "Prayagraj Junction Area",
      "Subedarganj",
      "Kareli"
    ],
    "touristPlaces": [
      {
        "name": "Triveni Sangam",
        "desc": "Most sacred confluence of Ganga, Yamuna, and subterranean Saraswati rivers; site of the Kumbh Mela.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Allahabad Fort (Akbar's Fort)",
        "desc": "Imposing 1583 AD sandstone fortress commanding the confluence, housing the sacred Akshayavat tree.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Anand Bhavan & Swaraj Bhavan",
        "desc": "Ancestral estate of the Nehru-Gandhi family, now preserved as an Indian independence museum.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Khusro Bagh",
        "desc": "17th-century walled Mughal garden housing magnificent domed sandstone mausoleums.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Bade Hanuman Ji Mandir",
        "desc": "Unique reclining idol of Lord Hanuman near the Sangam, submerged during annual monsoon floods.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "All Saints Cathedral (Patthar Girja)",
        "desc": "Gothic Revival Victorian cathedral with stained-glass windows and marble choir.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Prayagraj Airport (Bamrauli - IXD)"
    ],
    "railwayStations": [
      "Prayagraj Junction (PRYJ)",
      "Subedarganj (SFG)",
      "Naini Junction (NYN)"
    ]
  },
  "varanasi-airport": {
    "localAreas": [
      "Assi Ghat",
      "Dashashwamedh Ghat",
      "Godowlia",
      "Kashi Vishwanath Corridor",
      "Cantt (Varanasi Junction)",
      "Lanka (BHU)",
      "Sigra",
      "Mahmoorganj",
      "Sarnath",
      "Shivpur",
      "Pandeypur",
      "Babatpur Airport Zone",
      "Ramnagar"
    ],
    "touristPlaces": [
      {
        "name": "Kashi Vishwanath Temple Corridor",
        "desc": "Sacred Golden Temple dedicated to Lord Shiva on the holy banks of the Ganges.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Dashashwamedh Ghat & Evening Ganga Aarti",
        "desc": "Mesmerizing daily evening ritual of brass lamps and Vedic chants on the riverbank.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Assi Ghat",
        "desc": "Southernmost ghat known for peaceful morning yoga, Subah-e-Banaras and sunrise boat rides.",
        "type": "Scenic Nature"
      },
      {
        "name": "Sarnath Buddhist Sacred Complex",
        "desc": "Site of Lord Buddha's first sermon, Dhamek Stupa and Ashoka Pillar Lion Capital.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Manikarnika & Harishchandra Ghats",
        "desc": "Ancient sacred cremation ghats symbolizing the eternal cycle of life and salvation (Moksha).",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Ramnagar Fort & Museum",
        "desc": "18th-century royal palace of the Maharaja of Banaras on the eastern bank of the Ganges.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Banaras Hindu University (BHU) & New Vishwanath Temple",
        "desc": "Sprawling heritage university campus and the tallest temple tower in India.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sankat Mochan Hanuman Temple",
        "desc": "Revered temple founded by Goswami Tulsidas, author of the Ramcharitmanas.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Lal Bahadur Shastri International Airport (Babatpur - VNS)"
    ],
    "railwayStations": [
      "Varanasi Junction (BSB)",
      "Banaras (BSBS - Manduadih)",
      "Pt. Deen Dayal Upadhyaya Junction (DDU)"
    ]
  },
  "mysore-airport": {
    "localAreas": [
      "Indiranagar",
      "Koramangala",
      "Whitefield",
      "HSR Layout",
      "Electronic City",
      "Jayanagar",
      "Marathahalli",
      "Bellandur",
      "Malleshwaram",
      "Hebbal",
      "JP Nagar",
      "MG Road",
      "Yelahanka",
      "Kempegowda Airport Road"
    ],
    "touristPlaces": [
      {
        "name": "Bangalore Palace",
        "desc": "19th-century Tudor-style royal palace built by Chamaraja Wadiyar with stained glass and fortified towers.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Lalbagh Botanical Garden",
        "desc": "240-acre garden commissioned by Hyder Ali featuring iconic glass house and centuries-old trees.",
        "type": "Scenic Nature"
      },
      {
        "name": "Cubbon Park & Vidhana Soudha",
        "desc": "300-acre green lung of the city facing Karnataka's grand Neo-Dravidian legislative palace.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Bannerghatta Biological Park",
        "desc": "Wild safari park with tigers, lions, and India's first butterfly enclosure.",
        "type": "Scenic Nature"
      },
      {
        "name": "ISKCON Temple Bangalore (Hare Krishna Hill)",
        "desc": "One of the world's largest modern Vedic temple complexes atop a granite hillock.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Nandi Hills (Nearby)",
        "desc": "Picturesque hill fortress at 4,850 ft elevation popular for sunrise clouds and Tipu's Drop.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Kempegowda International Airport Bengaluru (BLR)"
    ],
    "railwayStations": [
      "KSR Bengaluru City Junction (SBC)",
      "Yesvantpur Junction (YPR)",
      "Bangalore Cantt (BNC)"
    ]
  },
  "hubli-airport": {
    "localAreas": [
      "Indiranagar",
      "Koramangala",
      "Whitefield",
      "HSR Layout",
      "Electronic City",
      "Jayanagar",
      "Marathahalli",
      "Bellandur",
      "Malleshwaram",
      "Hebbal",
      "JP Nagar",
      "MG Road",
      "Yelahanka",
      "Kempegowda Airport Road"
    ],
    "touristPlaces": [
      {
        "name": "Bangalore Palace",
        "desc": "19th-century Tudor-style royal palace built by Chamaraja Wadiyar with stained glass and fortified towers.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Lalbagh Botanical Garden",
        "desc": "240-acre garden commissioned by Hyder Ali featuring iconic glass house and centuries-old trees.",
        "type": "Scenic Nature"
      },
      {
        "name": "Cubbon Park & Vidhana Soudha",
        "desc": "300-acre green lung of the city facing Karnataka's grand Neo-Dravidian legislative palace.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Bannerghatta Biological Park",
        "desc": "Wild safari park with tigers, lions, and India's first butterfly enclosure.",
        "type": "Scenic Nature"
      },
      {
        "name": "ISKCON Temple Bangalore (Hare Krishna Hill)",
        "desc": "One of the world's largest modern Vedic temple complexes atop a granite hillock.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Nandi Hills (Nearby)",
        "desc": "Picturesque hill fortress at 4,850 ft elevation popular for sunrise clouds and Tipu's Drop.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Kempegowda International Airport Bengaluru (BLR)"
    ],
    "railwayStations": [
      "KSR Bengaluru City Junction (SBC)",
      "Yesvantpur Junction (YPR)",
      "Bangalore Cantt (BNC)"
    ]
  },
  "belgaum-airport": {
    "localAreas": [
      "Indiranagar",
      "Koramangala",
      "Whitefield",
      "HSR Layout",
      "Electronic City",
      "Jayanagar",
      "Marathahalli",
      "Bellandur",
      "Malleshwaram",
      "Hebbal",
      "JP Nagar",
      "MG Road",
      "Yelahanka",
      "Kempegowda Airport Road"
    ],
    "touristPlaces": [
      {
        "name": "Bangalore Palace",
        "desc": "19th-century Tudor-style royal palace built by Chamaraja Wadiyar with stained glass and fortified towers.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Lalbagh Botanical Garden",
        "desc": "240-acre garden commissioned by Hyder Ali featuring iconic glass house and centuries-old trees.",
        "type": "Scenic Nature"
      },
      {
        "name": "Cubbon Park & Vidhana Soudha",
        "desc": "300-acre green lung of the city facing Karnataka's grand Neo-Dravidian legislative palace.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Bannerghatta Biological Park",
        "desc": "Wild safari park with tigers, lions, and India's first butterfly enclosure.",
        "type": "Scenic Nature"
      },
      {
        "name": "ISKCON Temple Bangalore (Hare Krishna Hill)",
        "desc": "One of the world's largest modern Vedic temple complexes atop a granite hillock.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Nandi Hills (Nearby)",
        "desc": "Picturesque hill fortress at 4,850 ft elevation popular for sunrise clouds and Tipu's Drop.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Kempegowda International Airport Bengaluru (BLR)"
    ],
    "railwayStations": [
      "KSR Bengaluru City Junction (SBC)",
      "Yesvantpur Junction (YPR)",
      "Bangalore Cantt (BNC)"
    ]
  },
  "mangalore-airport": {
    "localAreas": [
      "Indiranagar",
      "Koramangala",
      "Whitefield",
      "HSR Layout",
      "Electronic City",
      "Jayanagar",
      "Marathahalli",
      "Bellandur",
      "Malleshwaram",
      "Hebbal",
      "JP Nagar",
      "MG Road",
      "Yelahanka",
      "Kempegowda Airport Road"
    ],
    "touristPlaces": [
      {
        "name": "Bangalore Palace",
        "desc": "19th-century Tudor-style royal palace built by Chamaraja Wadiyar with stained glass and fortified towers.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Lalbagh Botanical Garden",
        "desc": "240-acre garden commissioned by Hyder Ali featuring iconic glass house and centuries-old trees.",
        "type": "Scenic Nature"
      },
      {
        "name": "Cubbon Park & Vidhana Soudha",
        "desc": "300-acre green lung of the city facing Karnataka's grand Neo-Dravidian legislative palace.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Bannerghatta Biological Park",
        "desc": "Wild safari park with tigers, lions, and India's first butterfly enclosure.",
        "type": "Scenic Nature"
      },
      {
        "name": "ISKCON Temple Bangalore (Hare Krishna Hill)",
        "desc": "One of the world's largest modern Vedic temple complexes atop a granite hillock.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Nandi Hills (Nearby)",
        "desc": "Picturesque hill fortress at 4,850 ft elevation popular for sunrise clouds and Tipu's Drop.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Kempegowda International Airport Bengaluru (BLR)"
    ],
    "railwayStations": [
      "KSR Bengaluru City Junction (SBC)",
      "Yesvantpur Junction (YPR)",
      "Bangalore Cantt (BNC)"
    ]
  },
  "hyderabad-airport": {
    "localAreas": [
      "Banjara Hills",
      "Jubilee Hills",
      "Hitec City",
      "Gachibowli",
      "Madhapur",
      "Kondapur",
      "Begumpet",
      "Kukatpally",
      "Charminar",
      "Ameerpet",
      "Miyapur",
      "Somajiguda",
      "Uppal",
      "Shamshabad Airport Zone"
    ],
    "touristPlaces": [
      {
        "name": "Charminar & Laad Bazaar",
        "desc": "Iconic 1591 AD mosque with four 56-metre minarets, center of historic pearl and bangle markets.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Golconda Fort & Sound-Light Show",
        "desc": "Spectacular 16th-century diamond-trading hill fortress famous for acoustic echoes and Fateh Darwaza.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Ramoji Film City",
        "desc": "Guinness World Record largest film studio complex spanning 2,000 acres of movie sets.",
        "type": "Leisure & Family"
      },
      {
        "name": "Hussain Sagar Lake & Buddha Statue",
        "desc": "Heart-shaped lake featuring a monolith 18-metre white granite Buddha statue on Gibraltar Rock.",
        "type": "Scenic Nature"
      },
      {
        "name": "Chowmahalla Palace",
        "desc": "Opulent 18th-century palace of the Nizams of Hyderabad adorned with Belgian crystal chandeliers.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Salar Jung Museum",
        "desc": "One of the world's premier one-man art collections including the famous Veiled Rebecca marble statue.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Rajiv Gandhi International Airport (Shamshabad - HYD)"
    ],
    "railwayStations": [
      "Secunderabad Junction (SC)",
      "Hyderabad Deccan (Nampally - HYB)",
      "Kacheguda (KCG)"
    ]
  },
  "warangal-airport": {
    "localAreas": [
      "Banjara Hills",
      "Jubilee Hills",
      "Hitec City",
      "Gachibowli",
      "Madhapur",
      "Kondapur",
      "Begumpet",
      "Kukatpally",
      "Charminar",
      "Ameerpet",
      "Miyapur",
      "Somajiguda",
      "Uppal",
      "Shamshabad Airport Zone"
    ],
    "touristPlaces": [
      {
        "name": "Charminar & Laad Bazaar",
        "desc": "Iconic 1591 AD mosque with four 56-metre minarets, center of historic pearl and bangle markets.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Golconda Fort & Sound-Light Show",
        "desc": "Spectacular 16th-century diamond-trading hill fortress famous for acoustic echoes and Fateh Darwaza.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Ramoji Film City",
        "desc": "Guinness World Record largest film studio complex spanning 2,000 acres of movie sets.",
        "type": "Leisure & Family"
      },
      {
        "name": "Hussain Sagar Lake & Buddha Statue",
        "desc": "Heart-shaped lake featuring a monolith 18-metre white granite Buddha statue on Gibraltar Rock.",
        "type": "Scenic Nature"
      },
      {
        "name": "Chowmahalla Palace",
        "desc": "Opulent 18th-century palace of the Nizams of Hyderabad adorned with Belgian crystal chandeliers.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Salar Jung Museum",
        "desc": "One of the world's premier one-man art collections including the famous Veiled Rebecca marble statue.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Rajiv Gandhi International Airport (Shamshabad - HYD)"
    ],
    "railwayStations": [
      "Secunderabad Junction (SC)",
      "Hyderabad Deccan (Nampally - HYB)",
      "Kacheguda (KCG)"
    ]
  },
  "vijayawada-airport": {
    "localAreas": [
      "Banjara Hills",
      "Jubilee Hills",
      "Hitec City",
      "Gachibowli",
      "Madhapur",
      "Kondapur",
      "Begumpet",
      "Kukatpally",
      "Charminar",
      "Ameerpet",
      "Miyapur",
      "Somajiguda",
      "Uppal",
      "Shamshabad Airport Zone"
    ],
    "touristPlaces": [
      {
        "name": "Charminar & Laad Bazaar",
        "desc": "Iconic 1591 AD mosque with four 56-metre minarets, center of historic pearl and bangle markets.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Golconda Fort & Sound-Light Show",
        "desc": "Spectacular 16th-century diamond-trading hill fortress famous for acoustic echoes and Fateh Darwaza.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Ramoji Film City",
        "desc": "Guinness World Record largest film studio complex spanning 2,000 acres of movie sets.",
        "type": "Leisure & Family"
      },
      {
        "name": "Hussain Sagar Lake & Buddha Statue",
        "desc": "Heart-shaped lake featuring a monolith 18-metre white granite Buddha statue on Gibraltar Rock.",
        "type": "Scenic Nature"
      },
      {
        "name": "Chowmahalla Palace",
        "desc": "Opulent 18th-century palace of the Nizams of Hyderabad adorned with Belgian crystal chandeliers.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Salar Jung Museum",
        "desc": "One of the world's premier one-man art collections including the famous Veiled Rebecca marble statue.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Rajiv Gandhi International Airport (Shamshabad - HYD)"
    ],
    "railwayStations": [
      "Secunderabad Junction (SC)",
      "Hyderabad Deccan (Nampally - HYB)",
      "Kacheguda (KCG)"
    ]
  },
  "rajahmundry-airport": {
    "localAreas": [
      "Banjara Hills",
      "Jubilee Hills",
      "Hitec City",
      "Gachibowli",
      "Madhapur",
      "Kondapur",
      "Begumpet",
      "Kukatpally",
      "Charminar",
      "Ameerpet",
      "Miyapur",
      "Somajiguda",
      "Uppal",
      "Shamshabad Airport Zone"
    ],
    "touristPlaces": [
      {
        "name": "Charminar & Laad Bazaar",
        "desc": "Iconic 1591 AD mosque with four 56-metre minarets, center of historic pearl and bangle markets.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Golconda Fort & Sound-Light Show",
        "desc": "Spectacular 16th-century diamond-trading hill fortress famous for acoustic echoes and Fateh Darwaza.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Ramoji Film City",
        "desc": "Guinness World Record largest film studio complex spanning 2,000 acres of movie sets.",
        "type": "Leisure & Family"
      },
      {
        "name": "Hussain Sagar Lake & Buddha Statue",
        "desc": "Heart-shaped lake featuring a monolith 18-metre white granite Buddha statue on Gibraltar Rock.",
        "type": "Scenic Nature"
      },
      {
        "name": "Chowmahalla Palace",
        "desc": "Opulent 18th-century palace of the Nizams of Hyderabad adorned with Belgian crystal chandeliers.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Salar Jung Museum",
        "desc": "One of the world's premier one-man art collections including the famous Veiled Rebecca marble statue.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Rajiv Gandhi International Airport (Shamshabad - HYD)"
    ],
    "railwayStations": [
      "Secunderabad Junction (SC)",
      "Hyderabad Deccan (Nampally - HYB)",
      "Kacheguda (KCG)"
    ]
  },
  "visakhapatnam-airport": {
    "localAreas": [
      "Banjara Hills",
      "Jubilee Hills",
      "Hitec City",
      "Gachibowli",
      "Madhapur",
      "Kondapur",
      "Begumpet",
      "Kukatpally",
      "Charminar",
      "Ameerpet",
      "Miyapur",
      "Somajiguda",
      "Uppal",
      "Shamshabad Airport Zone"
    ],
    "touristPlaces": [
      {
        "name": "Charminar & Laad Bazaar",
        "desc": "Iconic 1591 AD mosque with four 56-metre minarets, center of historic pearl and bangle markets.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Golconda Fort & Sound-Light Show",
        "desc": "Spectacular 16th-century diamond-trading hill fortress famous for acoustic echoes and Fateh Darwaza.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Ramoji Film City",
        "desc": "Guinness World Record largest film studio complex spanning 2,000 acres of movie sets.",
        "type": "Leisure & Family"
      },
      {
        "name": "Hussain Sagar Lake & Buddha Statue",
        "desc": "Heart-shaped lake featuring a monolith 18-metre white granite Buddha statue on Gibraltar Rock.",
        "type": "Scenic Nature"
      },
      {
        "name": "Chowmahalla Palace",
        "desc": "Opulent 18th-century palace of the Nizams of Hyderabad adorned with Belgian crystal chandeliers.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Salar Jung Museum",
        "desc": "One of the world's premier one-man art collections including the famous Veiled Rebecca marble statue.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Rajiv Gandhi International Airport (Shamshabad - HYD)"
    ],
    "railwayStations": [
      "Secunderabad Junction (SC)",
      "Hyderabad Deccan (Nampally - HYB)",
      "Kacheguda (KCG)"
    ]
  },
  "chennai-airport": {
    "localAreas": [
      "T Nagar",
      "Anna Nagar",
      "Adyar",
      "Velachery",
      "Mylapore",
      "Nungambakkam",
      "Guindy",
      "Besant Nagar",
      "OMR (IT Corridor)",
      "Porur",
      "Tambaram",
      "Alwarpet",
      "Kilpauk",
      "Airport Area"
    ],
    "touristPlaces": [
      {
        "name": "Marina Beach",
        "desc": "World's second longest natural urban beach spanning 13 km along the Bay of Bengal.",
        "type": "Scenic Nature"
      },
      {
        "name": "Kapaleeshwarar Temple (Mylapore)",
        "desc": "7th-century Dravidian architectural temple dedicated to Lord Shiva with an ornate rainbow gopuram.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "San Thome Cathedral Basilica",
        "desc": "Neo-Gothic 16th-century Catholic shrine built directly over the tomb of St. Thomas the Apostle.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Fort St. George & Museum",
        "desc": "First English fortress in India, established in 1644, now seat of Tamil Nadu governance.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Guindy National Park & Snake Park",
        "desc": "Unique protected forest sanctuary situated entirely inside the metropolitan city limits.",
        "type": "Scenic Nature"
      },
      {
        "name": "Mahabalipuram UNESCO Shore Temple (Nearby)",
        "desc": "7th-century rock-cut monuments, monolithic rathas and beach shore temples just 50 km away.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Chennai International Airport (Meenambakkam - MAA)"
    ],
    "railwayStations": [
      "Chennai Central (MAS)",
      "Chennai Egmore (MS)",
      "Tambaram (TBM)"
    ]
  },
  "pondicherry-airport": {
    "localAreas": [
      "White Town (French Quarter)",
      "Promenade Beach",
      "Heritage Town",
      "Auroville",
      "Mission Street",
      "Lawspet",
      "Muthialpet",
      "ECR Coastal Road",
      "Goubert Market"
    ],
    "touristPlaces": [
      {
        "name": "Sri Aurobindo Ashram",
        "desc": "Spiritual retreat founded by Sri Aurobindo and The Mother, promoting integral yoga.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Auroville & Matrimandir",
        "desc": "Universal experimental township featuring a golden sphere meditation sanctuary.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Promenade Beach (Rock Beach)",
        "desc": "1.5 km sea-facing boulevard lined with French colonial villas, cafes, and statues.",
        "type": "Scenic Nature"
      },
      {
        "name": "Paradise Beach & Chunnambar Boat House",
        "desc": "Golden sand island beach reached by backwater boat cruise along the Chunnambar river.",
        "type": "Scenic Nature"
      },
      {
        "name": "Basilica of the Sacred Heart of Jesus",
        "desc": "Stunning Gothic Revival church with rare stained glass panels depicting Jesus' life.",
        "type": "Heritage & Monument"
      }
    ],
    "airports": [
      "Puducherry Airport (PNY)",
      "Chennai International Airport (MAA - 145 km)"
    ],
    "railwayStations": [
      "Puducherry Railway Station (PDY)"
    ]
  },
  "tirupati-airport": {
    "localAreas": [
      "Alipiri Tollgate",
      "Tirumala Hills",
      "Renigunta Road",
      "Korlagunta",
      "Bhavani Nagar",
      "Kapila Theertham Area",
      "Tirupati Airport Road",
      "Chandragiri"
    ],
    "touristPlaces": [
      {
        "name": "Sri Venkateswara Swamy Temple (Tirumala)",
        "desc": "The richest and most visited temple in the world dedicated to Lord Balaji atop the seven sacred hills.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Kapila Theertham Waterfall Temple",
        "desc": "Holy Shiva temple situated at the base of a sheer mountain waterfall cascading into a sacred pool.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Sri Padmavathi Ammavari Temple (Tiruchanur)",
        "desc": "Dedicated to Goddess Padmavathi, consort of Lord Venkateswara, traditional precursor to Tirumala visit.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Chandragiri Fort & Raja Mahal",
        "desc": "11th-century fortified citadel of the Vijayanagara Empire with palaces, lakes, and museum.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Silathoranam (Natural Stone Arch)",
        "desc": "Rare 2.5 billion-year-old natural geological rock arch in the Tirumala hills.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Tirupati International Airport (Renigunta - TIR)"
    ],
    "railwayStations": [
      "Tirupati Main (TPTY)",
      "Renigunta Junction (RU)"
    ]
  },
  "madurai-airport": {
    "localAreas": [
      "KK Nagar",
      "Anna Nagar",
      "Simmakkal",
      "Goripalayam",
      "TVS Nagar",
      "Mattuthavani",
      "Meenakshi Amman Temple Zone",
      "Madurai Airport Area",
      "Villapuram"
    ],
    "touristPlaces": [
      {
        "name": "Arulmigu Meenakshi Sundareswarar Temple",
        "desc": "Ancient architectural marvel with 14 towering colourful gopurams and Hall of 1000 Pillars.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Thirumalai Nayakkar Mahal",
        "desc": "1636 AD palace built by King Tirumala Nayaka with gigantic white pillars and sound-light shows.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Alagar Kovil (Kallazhagar Temple)",
        "desc": "Hill temple dedicated to Lord Vishnu set amidst the picturesque Alagar hills.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Gandhi Memorial Museum (Tamukkam Palace)",
        "desc": "Preserves the blood-stained dhoti worn by Mahatma Gandhi during his assassination.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Vandiyur Mariamman Teppakulam",
        "desc": "Giant temple tank spanning 16 acres with a central island mandapam.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Madurai International Airport (IXM)"
    ],
    "railwayStations": [
      "Madurai Junction (MDU)"
    ]
  },
  "tuticorin-airport": {
    "localAreas": [
      "KK Nagar",
      "Anna Nagar",
      "Simmakkal",
      "Goripalayam",
      "TVS Nagar",
      "Mattuthavani",
      "Meenakshi Amman Temple Zone",
      "Madurai Airport Area",
      "Villapuram"
    ],
    "touristPlaces": [
      {
        "name": "Arulmigu Meenakshi Sundareswarar Temple",
        "desc": "Ancient architectural marvel with 14 towering colourful gopurams and Hall of 1000 Pillars.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Thirumalai Nayakkar Mahal",
        "desc": "1636 AD palace built by King Tirumala Nayaka with gigantic white pillars and sound-light shows.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Alagar Kovil (Kallazhagar Temple)",
        "desc": "Hill temple dedicated to Lord Vishnu set amidst the picturesque Alagar hills.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Gandhi Memorial Museum (Tamukkam Palace)",
        "desc": "Preserves the blood-stained dhoti worn by Mahatma Gandhi during his assassination.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Vandiyur Mariamman Teppakulam",
        "desc": "Giant temple tank spanning 16 acres with a central island mandapam.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Madurai International Airport (IXM)"
    ],
    "railwayStations": [
      "Madurai Junction (MDU)"
    ]
  },
  "trichy-airport": {
    "localAreas": [
      "KK Nagar",
      "Anna Nagar",
      "Simmakkal",
      "Goripalayam",
      "TVS Nagar",
      "Mattuthavani",
      "Meenakshi Amman Temple Zone",
      "Madurai Airport Area",
      "Villapuram"
    ],
    "touristPlaces": [
      {
        "name": "Arulmigu Meenakshi Sundareswarar Temple",
        "desc": "Ancient architectural marvel with 14 towering colourful gopurams and Hall of 1000 Pillars.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Thirumalai Nayakkar Mahal",
        "desc": "1636 AD palace built by King Tirumala Nayaka with gigantic white pillars and sound-light shows.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Alagar Kovil (Kallazhagar Temple)",
        "desc": "Hill temple dedicated to Lord Vishnu set amidst the picturesque Alagar hills.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Gandhi Memorial Museum (Tamukkam Palace)",
        "desc": "Preserves the blood-stained dhoti worn by Mahatma Gandhi during his assassination.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Vandiyur Mariamman Teppakulam",
        "desc": "Giant temple tank spanning 16 acres with a central island mandapam.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Madurai International Airport (IXM)"
    ],
    "railwayStations": [
      "Madurai Junction (MDU)"
    ]
  },
  "coimbatore-airport": {
    "localAreas": [
      "KK Nagar",
      "Anna Nagar",
      "Simmakkal",
      "Goripalayam",
      "TVS Nagar",
      "Mattuthavani",
      "Meenakshi Amman Temple Zone",
      "Madurai Airport Area",
      "Villapuram"
    ],
    "touristPlaces": [
      {
        "name": "Arulmigu Meenakshi Sundareswarar Temple",
        "desc": "Ancient architectural marvel with 14 towering colourful gopurams and Hall of 1000 Pillars.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Thirumalai Nayakkar Mahal",
        "desc": "1636 AD palace built by King Tirumala Nayaka with gigantic white pillars and sound-light shows.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Alagar Kovil (Kallazhagar Temple)",
        "desc": "Hill temple dedicated to Lord Vishnu set amidst the picturesque Alagar hills.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Gandhi Memorial Museum (Tamukkam Palace)",
        "desc": "Preserves the blood-stained dhoti worn by Mahatma Gandhi during his assassination.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Vandiyur Mariamman Teppakulam",
        "desc": "Giant temple tank spanning 16 acres with a central island mandapam.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Madurai International Airport (IXM)"
    ],
    "railwayStations": [
      "Madurai Junction (MDU)"
    ]
  },
  "pune-airport": {
    "localAreas": [
      "Koregaon Park",
      "Kalyani Nagar",
      "Viman Nagar",
      "Hinjewadi IT Park",
      "Baner",
      "Aundh",
      "Kothrud",
      "Shivaji Nagar",
      "Wakad",
      "Magarpatta City",
      "Hadapsar",
      "Bavdhan",
      "Pimpri-Chinchwad"
    ],
    "touristPlaces": [
      {
        "name": "Shaniwar Wada",
        "desc": "1732 AD fortified palace seat of the Peshwa rulers of the Maratha Empire.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Aga Khan Palace",
        "desc": "Italianate royal palace where Mahatma Gandhi and Kasturba Gandhi were interned in 1942.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Sinhagad Fort (Lion Fort)",
        "desc": "Mountain fortress perched on a cliff at 4,300 ft, site of Tanaji Malusare's heroic 1670 battle.",
        "type": "Heritage & Monument"
      },
      {
        "name": "Dagdusheth Halwai Ganpati Temple",
        "desc": "Beloved Ganesha temple celebrated for gold-embossed deities and festival splendour.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Osho International Meditation Resort",
        "desc": "Sprawling 28-acre zen garden oasis in Koregaon Park attracting seekers globally.",
        "type": "Leisure & Family"
      },
      {
        "name": "Lonavala & Khandala Ghats (Nearby)",
        "desc": "Lush monsoon waterfalls, viewpoints, and chikki bazaars just 60 km away.",
        "type": "Scenic Nature"
      }
    ],
    "airports": [
      "Pune International Airport (Lohegaon - PNQ)"
    ],
    "railwayStations": [
      "Pune Junction (PUNE)",
      "Shivajinagar (SVJR)"
    ]
  },
  "nashik-airport": {
    "localAreas": [
      "College Road",
      "Gangapur Road",
      "Mahatma Nagar",
      "Indira Nagar",
      "Panchavati",
      "Dwarka Circle",
      "CIDCO",
      "Nashik Road",
      "Trimbak Road",
      "Govind Nagar",
      "Ozar Airport Area"
    ],
    "touristPlaces": [
      {
        "name": "Trimbakeshwar Jyotirlinga Temple (Nearby)",
        "desc": "One of the 12 holy Jyotirlingas of Lord Shiva and origin point of sacred Godavari River, 28 km away.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Panchavati & Sita Gufa",
        "desc": "Sacred site on Godavari where Lord Rama, Sita and Lakshmana resided during exile.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Kalaram Temple",
        "desc": "1782 black stone temple dedicated to Lord Rama, fine example of Peshwa architecture.",
        "type": "Temple / Pilgrimage"
      },
      {
        "name": "Sula Vineyards & Wine Tasting Tours",
        "desc": "India's wine capital offering vineyard tours, barrel tastings, and Italian dining.",
        "type": "Leisure & Family"
      },
      {
        "name": "Muktidham Temple",
        "desc": "Pure white Makrana marble temple with replicas of all 12 Jyotirlingas and 18 chapters of Gita.",
        "type": "Temple / Pilgrimage"
      }
    ],
    "airports": [
      "Nashik Airport (Ozar - ISK)",
      "Mumbai Airport (BOM - 165 km)"
    ],
    "railwayStations": [
      "Nashik Road (NK)"
    ]
  }
};

// ============================================================
// COMPREHENSIVE CORRIDOR INTELLIGENCE MAP
// High-traffic major Indian travel corridors
// ============================================================

export const CORRIDOR_INTELLIGENCE: Record<string, CorridorData> = {
  "ahmedabad-vadodara": {
    "highway": "National Expressway 1 (NE-1 / Mahatma Gandhi Expressway)",
    "roadCondition": "6-lane access-controlled concrete expressway with 100 km/h cruising speed and dedicated emergency lanes.",
    "tollPlazas": 2,
    "tollEstimate": 135,
    "majorStops": [
      {
        "name": "Nadiad Expressway Junction",
        "desc": "Historic town junction known for Santram Mandir and express fuel stations."
      },
      {
        "name": "Anand (Milk City)",
        "desc": "World-famous AMUL dairy headquarters with wayside convenience rest areas."
      },
      {
        "name": "Vasad & Mahi River Bridge",
        "desc": "Scenic crossing over the Mahi River with bridge-side highway food joints."
      }
    ],
    "foodStops": [
      {
        "name": "Express Highway Food Plaza (Near Anand)",
        "location": "NE-1 Midway",
        "specialty": "Honest Restaurant pav bhaji, Havmor ice creams and Subway."
      },
      {
        "name": "Santram Highway Food Mall",
        "location": "Nadiad Toll Plaza",
        "specialty": "Authentic Gujarati fafda-jalebi, hot tea and south Indian breakfast."
      }
    ]
  },
  "ahmedabad-surat": {
    "highway": "National Expressway 1 & National Highway 48 (NE-1 & NH-48)",
    "roadCondition": "Multi-lane high-speed expressway and 6-lane NH-48 corridor with flyovers bypassing city congestions.",
    "tollPlazas": 4,
    "tollEstimate": 420,
    "majorStops": [
      {
        "name": "Vadodara Golden Cross Bypass",
        "desc": "Major ring-road interchange connecting northern and southern industrial belts."
      },
      {
        "name": "Bharuch & Narmada Cable Bridge",
        "desc": "Spectacular 4-lane extradosed cable-stayed bridge over the sacred Narmada River."
      },
      {
        "name": "Ankleshwar Chemical Hub",
        "desc": "Asia's largest industrial township bypass with round-the-clock petrol bunks."
      }
    ],
    "foodStops": [
      {
        "name": "Sugar N Spice Food Plaza",
        "location": "NH-48 Bharuch Bypass",
        "specialty": "Multicuisine family dining, clean washrooms, barista coffee and Gujarati snacks."
      },
      {
        "name": "Honest Highway Restaurant",
        "location": "Anand - Vadodara Stretch",
        "specialty": "Vegetarian thali, paneer butter masala, grilled sandwiches and fresh tea."
      },
      {
        "name": "Kathiyawadi Village Dhaba",
        "location": "Navsari-Surat Highway",
        "specialty": "Sev tameta, baingan bharta, bajra rotla with fresh butter and buttermilk."
      }
    ]
  },
  "ahmedabad-mumbai": {
    "highway": "National Highway 48 (Western Golden Quadrilateral Corridor)",
    "roadCondition": "6-to-8 lane heavily paved commercial artery with electronic Fastag plazas and heavy commercial traffic flyovers.",
    "tollPlazas": 7,
    "tollEstimate": 780,
    "majorStops": [
      {
        "name": "Surat Kamrej Chokdi",
        "desc": "Busy diamond and textile city gateway connecting coastal Saurashtra and South Gujarat."
      },
      {
        "name": "Navsari & Valsad Mango Belt",
        "desc": "Scenic horticultural corridor famous for world-class Alphonso mangoes and chikoo orchards."
      },
      {
        "name": "Vapi & Daman Border Intersection",
        "desc": "Bustling border transit town linking Gujarat, Daman & Diu, and Dadra & Nagar Haveli."
      },
      {
        "name": "Manor & Charoti Naka (Maharashtra)",
        "desc": "Lush Western Ghats foothill transit zone offering multi-brand food plazas and truck stops."
      }
    ],
    "foodStops": [
      {
        "name": "Sugar N Spice Highway Mall",
        "location": "Valsad NH-48",
        "specialty": "Air-conditioned family dining, hygienic washrooms, fresh dosas and thalis."
      },
      {
        "name": "Hotel Fountain Food Hub",
        "location": "Ghubaund-Thane Border",
        "specialty": "Classic Mumbai street snacks, tea, coffee, Punjabi meals and desserts."
      }
    ]
  },
  "ahmedabad-rajkot": {
    "highway": "National Highway 47 (Ahmedabad-Rajkot 6-Lane Expressway)",
    "roadCondition": "Modern 6-lane elevated highway with bypasses around Bagodara, Limbdi, and Chotila.",
    "tollPlazas": 3,
    "tollEstimate": 275,
    "majorStops": [
      {
        "name": "Bagodara Junction",
        "desc": "Major bifurcation point leading towards Bhavnagar, Palitana and coastal Saurashtra."
      },
      {
        "name": "Limbdi Jhala Heritage Belt",
        "desc": "Cotton and agricultural transit town with wayside tea stalls and service centers."
      },
      {
        "name": "Chotila Hill & Chamunda Mataji Temple",
        "desc": "Sacred hilltop temple dominating the highway horizon, popular for brief prayer halts."
      }
    ],
    "foodStops": [
      {
        "name": "Honest Restaurant Bagodara",
        "location": "Bagodara Chokdi",
        "specialty": "South Indian snacks, pav bhaji, pure vegetarian Punjabi dishes and mineral water."
      },
      {
        "name": "Chamunda Krupa Highway Dhaba",
        "location": "Chotila Foothills",
        "specialty": "Piping hot Kathiyawadi thali, ringna no olo, bajra rotla, and fresh chaas."
      }
    ]
  },
  "ahmedabad-kevadia": {
    "highway": "National Expressway 1 & Vadodara-Kevadia Expressway (SH-11)",
    "roadCondition": "High-speed 6-lane expressway to Vadodara followed by smooth 4-lane landscaped tourism corridor to Statue of Unity.",
    "tollPlazas": 2,
    "tollEstimate": 160,
    "majorStops": [
      {
        "name": "Anand Expressway Interchange",
        "desc": "Expressway exit with automated Fastag tolling and modern food malls."
      },
      {
        "name": "Vadodara Golden Cross Ring Road",
        "desc": "Flyover junction routing traffic onto Dabhoi and Tilakwada tourist highway."
      },
      {
        "name": "Dabhoi Historic Gate",
        "desc": "13th-century Solanki stone fortress gate and ancient stepwell landmark."
      }
    ],
    "foodStops": [
      {
        "name": "Express Highway Food Court",
        "location": "NE-1 Anand Stretch",
        "specialty": "Multi-cuisine food plaza, clean restrooms, coffee and ice cream."
      },
      {
        "name": "Narmada River View Restaurant",
        "location": "Near Gora Bridge, Kevadia",
        "specialty": "Authentic Gujarati thali, North Indian curries, and river-facing dining."
      }
    ]
  },
  "delhi-agra": {
    "highway": "Yamuna Expressway (Taj Express Corridor)",
    "roadCondition": "6-lane access-controlled rigid concrete expressway with 100 km/h cruising limit, SOS emergency booths and CCTV surveillance.",
    "tollPlazas": 3,
    "tollEstimate": 465,
    "majorStops": [
      {
        "name": "Greater Noida Zero Point",
        "desc": "Expressway starting interchange connecting Noida-Greater Noida Expressway."
      },
      {
        "name": "Jewar International Airport Interchange",
        "desc": "Noida International Airport junction with wayside food amenities."
      },
      {
        "name": "Mathura-Vrindavan Cut (Km 110)",
        "desc": "Dedicated exit flyover for pilgrims heading to Mathura, Vrindavan, and Govardhan."
      },
      {
        "name": "Kuberpur Agra Interchange",
        "desc": "Terminal cloverleaf connecting directly to Agra Inner Ring Road leading to Taj Mahal."
      }
    ],
    "foodStops": [
      {
        "name": "Yamuna Expressway Midway Toll Plaza Food Court",
        "location": "Km 65 & Km 105 Plazas",
        "specialty": "Subway, Costa Coffee, Haldiram's, Bikanervala, and 24x7 sanitized restrooms."
      },
      {
        "name": "Shiva Tourist Dhaba",
        "location": "Mathura Exit",
        "specialty": "Tandoori stuffed parathas, white butter, sweet Mathura pedas, and masala chai."
      }
    ]
  },
  "delhi-jaipur": {
    "highway": "National Highway 48 (Delhi-Jaipur Highway) & Delhi-Mumbai Expressway",
    "roadCondition": "Multi-lane high-density highway with elevated flyovers bypassing Manesar, Dharuhera, Behror, and Shahpura.",
    "tollPlazas": 4,
    "tollEstimate": 490,
    "majorStops": [
      {
        "name": "Gurugram Cyber City & IFFCO Chowk",
        "desc": "Global corporate technology park corridor in NCR."
      },
      {
        "name": "Manesar Automobile Zone",
        "desc": "Heavy industrial manufacturing cluster on the edge of the Haryana plain."
      },
      {
        "name": "Neemrana Fort-Palace Cut",
        "desc": "Famous 15th-century heritage hill palace resort landmark."
      },
      {
        "name": "Behror & Kotputli Midway",
        "desc": "Classic Rajasthani border transit town known for grand highway dhabas."
      },
      {
        "name": "Shahpura Gateway",
        "desc": "Scenic heritage town ring road welcoming travellers into Jaipur district."
      }
    ],
    "foodStops": [
      {
        "name": "Old Rao Hotel",
        "location": "Behror Midway NH-48",
        "specialty": "Legendary Rajasthani-Haryanvi thali, tandoori rotis, dal makhani, paneer bhurji, and lassi."
      },
      {
        "name": "Highway King Shahpura",
        "location": "Shahpura NH-48",
        "specialty": "Multi-cuisine family restaurant, South Indian snacks, pizzas, and clean washrooms."
      },
      {
        "name": "Mannat Dhaba Dharuhera",
        "location": "NH-48 Dharuhera",
        "specialty": "Stuffed kulchas, Amritsari naan, hot jalebis, and cutting chai."
      }
    ]
  },
  "delhi-chandigarh": {
    "highway": "National Highway 44 (Grand Trunk Road Corridor)",
    "roadCondition": "8-to-10 lane world-class highway featuring elevated flyovers bypassing Panipat, Karnal, Kurukshetra and Ambala.",
    "tollPlazas": 3,
    "tollEstimate": 380,
    "majorStops": [
      {
        "name": "Murthal Dhaba Zone",
        "desc": "World-famous highway culinary hub famous for round-the-clock tandoori parathas."
      },
      {
        "name": "Panipat Historic Battlefield Flyover",
        "desc": "Elevated 10 km flyover crossing the historic textile capital of Panipat."
      },
      {
        "name": "Karnal Oasis Midway",
        "desc": "Karna Lake tourist resort and state-of-the-art rest area on the GT road."
      },
      {
        "name": "Kurukshetra Dharmakshetra Exit",
        "desc": "Pilgrimage gateway to the sacred site of the Mahabharata and Brahma Sarovar."
      },
      {
        "name": "Ambala Cantt Junction",
        "desc": "Strategic railway and road junction dividing traffic between Chandigarh and Amritsar."
      }
    ],
    "foodStops": [
      {
        "name": "Amrik Sukhdev Dhaba",
        "location": "Murthal NH-44",
        "specialty": "White butter topped aloo-pyaaz parathas, dal makhani, chhole bhature, and rabdi kulfi."
      },
      {
        "name": "Zhilmil Dhaba & Haveli Karnal",
        "location": "Karnal Midway",
        "specialty": "Authentic Punjabi dining in traditional village ambiance with folk performances."
      }
    ]
  },
  "delhi-haridwar": {
    "highway": "Delhi-Meerut Expressway & National Highway 334 (NH-334)",
    "roadCondition": "Modern 14-lane DME expressway to Meerut followed by 4-lane bypass corridor through Muzaffarnagar and Roorkee.",
    "tollPlazas": 4,
    "tollEstimate": 365,
    "majorStops": [
      {
        "name": "Meerut Bypass Interchange",
        "desc": "High-speed interchange avoiding inner city Meerut congestion."
      },
      {
        "name": "Muzaffarnagar Sugar Belt",
        "desc": "Agricultural and jaggery capital with wayside family food plazas."
      },
      {
        "name": "Roorkee (IIT Campus & Canal)",
        "desc": "Historic engineering town famous for Upper Ganga Canal aqueducts and IIT Roorkee."
      }
    ],
    "foodStops": [
      {
        "name": "Cheetal Grand",
        "location": "Khatauli Bypass NH-334",
        "specialty": "Iconic heritage highway restaurant, cheese sandwiches, cold coffee, dosas, and gardens."
      },
      {
        "name": "Namaste Midway",
        "location": "Mansurpur NH-334",
        "specialty": "World-class food plaza with Haldiram's, McDonald's, Starbucks, and sanitized washrooms."
      }
    ]
  },
  "mumbai-pune": {
    "highway": "Mumbai-Pune Expressway (Yashwantrao Chavan Expressway)",
    "roadCondition": "India's pioneer 6-lane access-controlled concrete mountain expressway winding through scenic Western Ghats and tunnels.",
    "tollPlazas": 2,
    "tollEstimate": 320,
    "majorStops": [
      {
        "name": "Khalapur Toll Plaza",
        "desc": "Entry toll plaza at the base of the Bhor Ghat incline with major food malls."
      },
      {
        "name": "Khandala Ghat & Bhor Incline",
        "desc": "Spectacular Sahyadri mountain pass with viaducts and monsoon waterfalls."
      },
      {
        "name": "Lonavala Bypass",
        "desc": "Gateway to hill resorts, Karla and Bhaja caves, and famous walnut chikki shops."
      },
      {
        "name": "Talegaon & Urse Toll",
        "desc": "High plateau entry into Pune metropolitan and industrial corridor."
      }
    ],
    "foodStops": [
      {
        "name": "Food Mall Khalapur",
        "location": "Expressway Km 35",
        "specialty": "Kamat's South Indian, McDonald's, Subway, hot batata vadas, and clean restrooms."
      },
      {
        "name": "Dutta Snacks (Near Panvel)",
        "location": "Palaspe Phata",
        "specialty": "Crispy sabudana vada, thalipeeth, misal pav, and piping hot ginger tea."
      }
    ]
  },
  "varanasi-ayodhya": {
    "highway": "National Highway 330 & Purvanchal Expressway Corridor",
    "roadCondition": "Smooth 4-lane national highway via Jaunpur and Sultanpur with paved shoulders and bypasses.",
    "tollPlazas": 3,
    "tollEstimate": 295,
    "majorStops": [
      {
        "name": "Jaunpur Shahi Qila Bypass",
        "desc": "Bypasses the ancient Sharqi architectural capital and Gomti river crossing."
      },
      {
        "name": "Sultanpur Interchange",
        "desc": "Major transit city on Gomti river with fuel plazas and roadside restaurants."
      },
      {
        "name": "Bikapur Gateway",
        "desc": "Entry point into the holy Ayodhya Dham pilgrimage territory."
      }
    ],
    "foodStops": [
      {
        "name": "Sagar Ratna Highway Express",
        "location": "Sultanpur Highway",
        "specialty": "Pure vegetarian South Indian dosas, thalis, filter coffee, and sanitized washrooms."
      },
      {
        "name": "Chaudhary Highway Dhaba",
        "location": "Jaunpur-Varanasi Stretch",
        "specialty": "Fresh tandoori rotis, dal tadka, paneer bhurji, and hot sweet tea."
      }
    ]
  },
  "varanasi-prayagraj": {
    "highway": "National Highway 19 (Grand Trunk Road 6-Lane Corridor)",
    "roadCondition": "Paved 6-lane high-speed corridor with modern flyovers and service roads.",
    "tollPlazas": 2,
    "tollEstimate": 185,
    "majorStops": [
      {
        "name": "Mirzamurad Transit Hub",
        "desc": "Western exit hub of Varanasi with logistics parks and fuel pumps."
      },
      {
        "name": "Aurai & Gopiganj Carpet Belt",
        "desc": "Famed for hand-knotted woollen carpets and textile handicraft bazaars."
      },
      {
        "name": "Handia Toll Plaza & Bypass",
        "desc": "Access-controlled entry to the historic Triveni Sangam pilgrimage city."
      }
    ],
    "foodStops": [
      {
        "name": "Highway Treat & Food Plaza",
        "location": "Gopiganj NH-19",
        "specialty": "Pure vegetarian thalis, samosas, sweets, and fresh tea."
      },
      {
        "name": "Shastri Dhaba",
        "location": "Handia Bypass",
        "specialty": "Authentic North Indian curries, tandoori rotis, and lassi."
      }
    ]
  },
  "varanasi-lucknow": {
    "highway": "National Highway 31 & Purvanchal Expressway",
    "roadCondition": "High-speed access-controlled 6-lane concrete expressway with 100 km/h speed limit.",
    "tollPlazas": 4,
    "tollEstimate": 450,
    "majorStops": [
      {
        "name": "Sultanpur Purvanchal Cut",
        "desc": "Central expressway toll plaza with highway rest area."
      },
      {
        "name": "Haidargarh Interchange",
        "desc": "Awadh rural agricultural gateway with expressway wayside amenities."
      }
    ],
    "foodStops": [
      {
        "name": "Purvanchal Expressway Wayside Amenity Plaza",
        "location": "Midway Rest Stop",
        "specialty": "Multi-brand food court, Indian meals, coffee, and clean restrooms."
      }
    ]
  },
  "bangalore-mysore": {
    "highway": "Bengaluru-Mysuru Expressway (NH-275)",
    "roadCondition": "10-lane access-controlled access highway reducing travel time to just 90 minutes.",
    "tollPlazas": 2,
    "tollEstimate": 320,
    "majorStops": [
      {
        "name": "Bidadi Industrial Hub",
        "desc": "Toyota manufacturing belt on the outskirts of Bangalore."
      },
      {
        "name": "Ramanagara (Silk City)",
        "desc": "Famous rocky granite hills where Bollywood classic Sholay was filmed."
      },
      {
        "name": "Channapatna (Toy Town)",
        "desc": "World-famous GI-tagged wooden lacquerware craft bazaar."
      },
      {
        "name": "Mandya (Sugar City)",
        "desc": "Lush sugarcane river belt fed by the sacred Kaveri River."
      },
      {
        "name": "Srirangapatna Island",
        "desc": "Historic capital island fortress of Tipu Sultan on Kaveri River."
      }
    ],
    "foodStops": [
      {
        "name": "Kamat Lokaruchi",
        "location": "Ramanagara NH-275",
        "specialty": "Authentic North Karnataka jolada rotti meals, Mysore masala dosa, filter coffee."
      },
      {
        "name": "Maddur Tiffany's",
        "location": "Maddur Bypass",
        "specialty": "World-famous crispy hot Maddur Vadas with coconut chutney and tea."
      }
    ]
  },
  "hyderabad-vijayawada": {
    "highway": "National Highway 65 (Hyderabad-Vijayawada Expressway)",
    "roadCondition": "4-to-6 lane divided tollway traversing the Deccan plateau into the Krishna river delta.",
    "tollPlazas": 4,
    "tollEstimate": 375,
    "majorStops": [
      {
        "name": "Choutuppal Textile Belt",
        "desc": "Gateway to Pochampally silk weaving village."
      },
      {
        "name": "Suryapet Midway Hub",
        "desc": "Major transit city with 24x7 family highway food courts."
      },
      {
        "name": "Kodad & Nandigama",
        "desc": "Agricultural border towns connecting Telangana and Andhra Pradesh."
      }
    ],
    "foodStops": [
      {
        "name": "7 Food Court Suryapet",
        "location": "NH-65 Suryapet",
        "specialty": "South Indian tiffins, dosas, Andhra meals, biryani, and clean washrooms."
      },
      {
        "name": "Highway Grand Food Mall",
        "location": "Kodad Stretch",
        "specialty": "Family multicuisine dining, ice creams, and beverage lounge."
      }
    ]
  },
  "chennai-pondicherry": {
    "highway": "East Coast Road (ECR / Scenic Coastal Highway - NH-332A)",
    "roadCondition": "Scenic coastal multi-lane roadway hugging the Bay of Bengal with sea breezes and coconut palms.",
    "tollPlazas": 2,
    "tollEstimate": 150,
    "majorStops": [
      {
        "name": "Muttukadu Boat House",
        "desc": "Backwater boating lagoon offering rowing, speedboats and windsurfing."
      },
      {
        "name": "Mahabalipuram UNESCO Monoliths",
        "desc": "7th-century Pallava shore temples, Krishna's Butterball and cave shrines."
      },
      {
        "name": "Kalpakkam",
        "desc": "Nuclear energy township on the scenic Coromandel coast."
      },
      {
        "name": "Marakkanam Salt Pans",
        "desc": "Historic salt pan marshes stretching towards the horizon."
      }
    ],
    "foodStops": [
      {
        "name": "Hotel Saravana Bhavan ECR",
        "location": "Near Mahabalipuram",
        "specialty": "Traditional vegetarian South Indian breakfast, ghee roast dosa, and filter coffee."
      },
      {
        "name": "ECR Dhaba & Seafood Shacks",
        "location": "Marakkanam Coast",
        "specialty": "Fresh coastal fish fry, prawn curry, coconut water, and multi-cuisine snacks."
      }
    ]
  },
  "madurai-rameshwaram": {
    "highway": "National Highway 87 (Madurai-Rameshwaram Corridor)",
    "roadCondition": "4-lane highway through southern Tamil Nadu countryside culminating in the iconic sea bridge.",
    "tollPlazas": 2,
    "tollEstimate": 140,
    "majorStops": [
      {
        "name": "Manamadurai Pottery Hub",
        "desc": "Historic pottery town famous for traditional clay musical instruments (Ghatam)."
      },
      {
        "name": "Paramakudi & Ramanathapuram",
        "desc": "Ancient Sethupathi royal capital with historic palaces and temples."
      },
      {
        "name": "Mandapam Peninsula",
        "desc": "Mainland gateway where the road and rail bridges cross over the Palk Strait."
      },
      {
        "name": "Pamban Sea Bridge",
        "desc": "Breathtaking road bridge elevated over the turquoise ocean waters."
      }
    ],
    "foodStops": [
      {
        "name": "Hotel Tamil Nadu (TTDC)",
        "location": "Ramanathapuram Bypass",
        "specialty": "Authentic Chettinad and South Indian meals, curd rice, and refreshments."
      },
      {
        "name": "A2B (Adyar Ananda Bhavan)",
        "location": "Madurai-Rameshwaram Highway",
        "specialty": "South Indian filter coffee, ghee sweets, dosas, and sanitized restrooms."
      }
    ]
  }
};
