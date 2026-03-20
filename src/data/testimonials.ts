export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  project?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Rajesh Kulkarni",
    rating: 5,
    text: "The best and most genuine builders in Belgaum. Trustworthy on quality and design. Our apartment at Parvati Heights was delivered exactly as promised. Very happy with the construction quality.",
    project: "Parvati Heights",
  },
  {
    id: "2",
    name: "Sneha Patil",
    rating: 5,
    text: "Courteous behaviour and knowledgeable staff throughout the buying process. They guided us patiently and answered all our queries. Best service from a builder in Belagavi.",
    project: "Parvati Residency",
  },
  {
    id: "3",
    name: "Mahesh Desai",
    rating: 4,
    text: "Good experience working with Shri Parvati Construction. The team is professional, transparent about timelines, and uses quality materials. Would recommend to anyone looking for a reliable builder.",
    project: "Parvati Square",
  },
  {
    id: "4",
    name: "Anita Hegde",
    rating: 5,
    text: "We bought our first home through Shri Parvati Construction and couldn't be happier. The attention to detail and honest communication made the entire process smooth and stress-free.",
    project: "Parvati Heights",
  },
  {
    id: "5",
    name: "Vikas Joshi",
    rating: 5,
    text: "As an investor, I value transparency and build quality. Shri Parvati Construction delivers on both counts. Their commercial project at Khade Bazaar has been a solid investment.",
    project: "Khade Bazaar Commercial",
  },
  {
    id: "6",
    name: "Priya Naik",
    rating: 4,
    text: "Very satisfied with the overall quality and timely updates. The team is approachable and keeps you informed at every stage. A builder you can trust in Belagavi.",
  },
];
