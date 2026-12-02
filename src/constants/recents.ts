import client1 from "../assets/recent-cuts/client1.jpg";
import client2 from "../assets/recent-cuts/client2.jpg";
import client3 from "../assets/recent-cuts/client3.jpg";
import client4 from "../assets/recent-cuts/client4.jpg";
import client5 from "../assets/recent-cuts/client5.jpg";
import client6 from "../assets/recent-cuts/client6.jpg";

type RecentCut = {
  id: number;
  img: string;
  alt: string;
};

export const recentCuts: RecentCut[] = [
  { id: 2, img: client2, alt: "Recent haircut 2" },
  { id: 3, img: client3, alt: "Recent haircut 3" },
  { id: 1, img: client1, alt: "Recent haircut 1" },
  { id: 4, img: client4, alt: "Recent haircut 4" },
  { id: 5, img: client5, alt: "Recent haircut 5" },
  { id: 6, img: client6, alt: "Recent haircut 6" },
];
