export type ProjectStatus = "ongoing" | "completed" | "upcoming";
export type ProjectType = "residential" | "commercial";

export interface Project {
  id: string;
  name: string;
  slug: string;
  location: string;
  type: ProjectType;
  status: ProjectStatus;
  summary: string;
  description: string;
  image: string;
  highlights: string[];
  amenities: string[];
  units?: string;
  area?: string;
}

import projectResidency from "@/assets/project-residency.jpg";
import projectHeights from "@/assets/project-heights.jpg";
import projectSquare from "@/assets/project-square.jpg";
import projectEnclave from "@/assets/project-enclave.jpg";
import projectCommercial from "@/assets/project-commercial.jpg";

export const projects: Project[] = [
  {
    id: "1",
    name: "Parvati Residency",
    slug: "parvati-residency",
    location: "Tilakwadi, Belagavi",
    type: "residential",
    status: "ongoing",
    summary: "Premium 2 & 3 BHK apartments with modern amenities and spacious layouts in the heart of Belagavi.",
    description: "Parvati Residency is a thoughtfully designed residential project offering spacious 2 & 3 BHK apartments. Located in the well-connected Tilakwadi area of Belagavi, this project combines modern construction quality with practical living spaces. Each unit is designed to maximise natural light and ventilation, with premium fittings and finishes throughout.",
    image: projectResidency,
    highlights: ["2 & 3 BHK Options", "Vastu Compliant", "24/7 Water Supply", "Power Backup", "CCTV Security", "Children's Play Area"],
    amenities: ["Covered Parking", "Landscaped Garden", "Community Hall", "Gym", "Intercom Facility", "Rain Water Harvesting"],
    units: "48 Units",
    area: "1,050 – 1,450 sq.ft.",
  },
  {
    id: "2",
    name: "Parvati Heights",
    slug: "parvati-heights",
    location: "Sadashiv Nagar, Belagavi",
    type: "residential",
    status: "completed",
    summary: "Elegant high-rise living with panoramic views, modern construction, and a family-friendly environment.",
    description: "Parvati Heights stands as a testament to quality construction and thoughtful design. This completed residential project in Sadashiv Nagar offers residents a premium lifestyle with spacious apartments, modern amenities, and excellent connectivity to schools, hospitals, and markets.",
    image: projectHeights,
    highlights: ["3 BHK Apartments", "High-Rise Living", "Panoramic Views", "Earthquake Resistant", "Premium Fittings", "Ample Parking"],
    amenities: ["Swimming Pool", "Clubhouse", "Jogging Track", "Senior Citizen Area", "Multi-Purpose Hall", "24/7 Security"],
    units: "72 Units",
    area: "1,350 – 1,800 sq.ft.",
  },
  {
    id: "3",
    name: "Parvati Square",
    slug: "parvati-square",
    location: "Club Road, Belagavi",
    type: "commercial",
    status: "completed",
    summary: "A modern commercial complex with retail showrooms, office spaces, and excellent footfall in a prime location.",
    description: "Parvati Square is a premium commercial development situated on the bustling Club Road in Belagavi. Designed for businesses that value visibility and accessibility, this complex features spacious retail showrooms on the ground floor and well-appointed office spaces above.",
    image: projectSquare,
    highlights: ["Prime Location", "High Footfall Area", "Modern Architecture", "Ample Parking", "24/7 Security", "Power Backup"],
    amenities: ["Elevator Access", "Central Air Conditioning", "Fire Safety Systems", "Loading Bay", "Conference Room", "Cafeteria"],
    units: "32 Units",
    area: "400 – 2,500 sq.ft.",
  },
  {
    id: "4",
    name: "Parvati Enclave",
    slug: "parvati-enclave",
    location: "Hindwadi, Belagavi",
    type: "residential",
    status: "upcoming",
    summary: "A gated residential community with lush green surroundings, designed for families seeking comfort and security.",
    description: "Parvati Enclave is an upcoming gated community project in the peaceful Hindwadi locality. Spread across a spacious layout, this project will feature well-designed 2 & 3 BHK apartments surrounded by landscaped gardens, walking paths, and recreational spaces for all age groups.",
    image: projectEnclave,
    highlights: ["Gated Community", "2 & 3 BHK", "Lush Greenery", "Children's Park", "Senior Zone", "Vastu Compliant"],
    amenities: ["Club House", "Swimming Pool", "Indoor Games", "Cycling Track", "Organic Garden", "EV Charging"],
    units: "96 Units",
    area: "1,100 – 1,650 sq.ft.",
  },
  {
    id: "5",
    name: "Khade Bazaar Commercial Complex",
    slug: "khade-bazaar-commercial",
    location: "Khade Bazaar, Belagavi",
    type: "commercial",
    status: "ongoing",
    summary: "Strategically located commercial spaces in the heart of Belagavi's busiest market area.",
    description: "Located in the iconic Khade Bazaar, this commercial complex brings modern retail and office spaces to one of Belagavi's most established business districts. The project is designed to blend seamlessly with the area's commercial character while offering contemporary amenities.",
    image: projectCommercial,
    highlights: ["Khade Bazaar Location", "High Visibility", "Modern Design", "Multiple Floor Options", "Flexible Layouts", "Investment Ready"],
    amenities: ["Escalator Access", "CCTV Surveillance", "Fire Safety", "Generator Backup", "Visitor Parking", "Waste Management"],
    units: "24 Units",
    area: "350 – 1,800 sq.ft.",
  },
];
