export interface Event {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: Event[] = [
  {
    title: "ReactConf 2026",
    image: "/images/event1.png",
    slug: "reactconf-2026",
    location: "San Francisco, CA",
    date: "2026-09-15",
    time: "09:00",
  },
  {
    title: "JS Nation Hackathon",
    image: "/images/event2.png",
    slug: "js-nation-hackathon",
    location: "Amsterdam, Netherlands",
    date: "2026-10-03",
    time: "08:30",
  },
  {
    title: "Next.js Global Summit",
    image: "/images/event3.png",
    slug: "nextjs-global-summit",
    location: "London, UK",
    date: "2026-11-10",
    time: "10:00",
  },
  {
    title: "TypeScript Deep Dive Workshop",
    image: "/images/event4.png",
    slug: "typescript-deep-dive-workshop",
    location: "Berlin, Germany",
    date: "2026-08-22",
    time: "09:30",
  },
  {
    title: "DevOps Days Tokyo",
    image: "/images/event5.png",
    slug: "devops-days-tokyo",
    location: "Tokyo, Japan",
    date: "2026-12-05",
    time: "10:00",
  },
  {
    title: "AI Engineer Meetup SF",
    image: "/images/event6.png",
    slug: "ai-engineer-meetup-sf",
    location: "San Francisco, CA",
    date: "2026-07-18",
    time: "18:30",
  },
  {
    title: "Open Source Hackathon NYC",
    image: "/images/event-full.png",
    slug: "open-source-hackathon-nyc",
    location: "New York, NY",
    date: "2026-08-08",
    time: "09:00",
  },
];
