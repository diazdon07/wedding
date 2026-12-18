import { WeddingConfig, GalleryPhoto, GuestWish, ScheduleEvent, WeddingParent, WeddingPartyMember } from '../types/wedding';
import weddingMusic from '../assets/music/thousanyears.mp3';
import hero from '../assets/images/hero_wedding_couple_1792997128681.jpg';
import ceremonyVenue from '../assets/images/wedding_ceremony_venue_1792997128663.jpg';
import receptionDinner from '../assets/images/wedding_reception_dinner_1792997131311.jpg';
import portrait from '../assets/images/wedding_couple_portrait_1792997131331.jpg';
import attire from '../assets/images/what_to_wear.png';
import ceremonyQr from '../assets/images/lipa_cathedral_qr.png';
import receptionQr from '../assets/images/luntian_resort_rest_qr.png';

// Imported so the production build includes the files on GitHub Pages.
export const weddingImages = {
  hero,
  ceremonyVenue,
  receptionDinner,
  portrait,
  attire,
  ceremonyQr,
  receptionQr,
};

export const defaultWeddingConfig: WeddingConfig = {
  brideName: 'Mich',
  groomName: 'Don',
  weddingDate: '2027-01-16T16:00:00', // A romantic September wedding
  tagline: "You're invited to our wedding",
  ceremonyVenue: 'Metropolitan Cathedral of San Sebastian',
  ceremonyAddress: 'Metropolitan Cathedral of San Sebastian C.M. Recto Ave, G Solis St, Lipa City, 4217 Batangas Philippines',
  ceremonyTime: '9:00 AM',
  ceremonyQr: weddingImages.ceremonyQr,
  receptionVenue: 'Luntian Resort & Restaurant',
  receptionAddress: '244 Katipunan Road, Purok 2, Brgy. San Sebastian, Lipa City, 4217 Batangas Philippines',
  receptionTime: '10:00 AM',
  receptionQr: weddingImages.receptionQr,
  dressCode: 'Formal Attire & Casual',
  attireImage: weddingImages.attire,
  attireDescription:
    `Principal sponsors are kindly requested to wear formal attire, while guests may dress in semi-formal or smart casual. Our suggested colors are optional, so feel free to wear any color you love. We can't wait to celebrate with you!`,
  heroQuote: 'He has made everything beautiful in its time.',
  heroQuoteAuthor: 'Ecclesiastes 3:11',
  // Paste a YouTube link or a direct audio file URL (.mp3, .ogg, .m4a).
  musicUrl: weddingMusic,
};

export const initialGalleryPhotos: GalleryPhoto[] = [
  {
    id: 'g-1',
    url: weddingImages.portrait,
    title: 'Timeless Romance in Lipa City',
    category: 'moments',
    date: 'Lipa City, Batangas Philippines',
    likes: 95,
  },
  {
    id: 'g-2',
    url: weddingImages.ceremonyVenue,
    title: 'The Metropolitan Cathedral of San Sebastian',
    category: 'ceremony',
    date: 'Lipa City, Batangas Philippines',
    likes: 64,
  },
  {
    id: 'g-3',
    url: weddingImages.receptionDinner,
    title: 'Luntian Resort & Restaurant',
    category: 'reception',
    date: 'Lipa City, Batangas Philippines',
    likes: 51,
  },
];

export const initialScheduleEvents: ScheduleEvent[] = [
  {
    time: '3:00 AM - 9:00 AM',
    title: 'Wedding Preparation',
    location: 'Luntian Resort & Restaurant',
    description: 'A glimpse into the moments before we said “I do.” From the bride and groom getting ready to the preparations of our families, bridesmaids, and groomsmen, relive the excitement, joy, and little details that made our wedding day truly special.',
  },
  {
    time: '9:00 AM - 10:00 AM',
    title: 'The Wedding Ceremony',
    location: 'Metropolitan Cathedral of San Sebastian',
    description: `The beautiful moments of our journey to forever—from the processional and Holy Mass to the exchange of vows and rings, ending with the priest's joyful pronouncement of us as husband and wife.`,
    dressCodeNote: 'A gentle reminder to please arrive 30 minutes earlier than the scheduled time, as advised by the church. Thank you for your understanding and cooperation!',
  },
  {
    time: '10:00 AM - 12:00 PM',
    title: 'Wedding Reception',
    location: 'Luntian Resort & Restaurant',
    description: 'A joyful celebration filled with signature bride and groom cocktails, a ceremonial lunch, and our wedding dance. Get ready for exciting activities, lots of laughter, and special moments that everyone can enjoy! ❤️',
  },
];

export const initialGuestWishes: GuestWish[] = [
  // {
  //   id: 'w-1',
  //   author: 'Grandmother Evelyn',
  //   relation: 'Family',
  //   message: 'Watching Eleanor and Alexander together warms my heart. May your love grow deeper and sweeter with every sunrise.',
  //   date: 'June 20, 2027',
  // },
  // {
  //   id: 'w-2',
  //   author: 'Lucas & Hannah',
  //   relation: 'College Friends',
  //   message: 'From study sessions in the library to the altar in California! We could not imagine a more perfect match. Cheers to forever!',
  //   date: 'June 18, 2027',
  // },
  // {
  //   id: 'w-3',
  //   author: 'Uncle David & Aunt Clara',
  //   relation: 'Family',
  //   message: 'Wishing you both a lifetime filled with laughter, patience, joy, and breathtaking adventures. See you on the dance floor!',
  //   date: 'June 15, 2027',
  // },
];

export const brideParents: WeddingParent[] = [
  { role: 'Mother of the Bride', name: 'Mrs. Arlene Narzoles' },
  { role: 'Father of the Bride', name: 'Mr. Ruel Narzoles' },
];

export const groomParents: WeddingParent[] = [
  { role: 'Mother of the Groom', name: 'Mrs. Gina Diaz' },
  { role: 'Father of the Groom', name: 'Mr. Errol Diaz' },
];

export const principalSponsors: { mr?: string; mrs?: string }[] = [
  { mr: 'Mr. Danilo B. Tapay', mrs: 'Mrs. Thelma B. Tapay' },
  { mr: 'Mr. Rodney D. Dela Peña', mrs: 'Mrs. Moonyeen V. Dela Peña' },
  { mr: 'Mr. Dominador Rodelas', mrs: 'Mrs. Rizalina Rodelas' },
  { mr: 'Mr. Marlowe L. Tagle', mrs: 'Mrs. Jelyn May D. Tagle' },
  { mr: 'Mr. Jessie Moresco', mrs: 'Mrs. Anne Moresco' },
  { mr: 'Mr. Dyann Sebastian', mrs: 'Mrs. Marites Sebastian' },
  { mr: 'Mr. Ruben Magpantay', mrs: 'Mrs. Maria Carmen Magpantay' },
  { mr: 'Mr. Ferdinand Cangayao ' },
  { mrs: 'Mrs. Emeteria G. Taburnal' },
  { mrs: 'Mrs. Crispina Rodelas' },
  { mrs: 'Mrs. Aida Ponce' },
  { mrs: 'Mrs. Marilou M. Lucis' },
  { mrs: 'Mrs.  Evelyn S. Quinan' },
];

export const entouragePairs: { title: string; roleDescription: string; members: WeddingPartyMember[] }[] = [
  {
    title: 'Candle',
    roleDescription: 'To Light Our Path',
    members: [
      { name: 'Pamela Angela Bautista', role: 'Candle', side: 'bride' },
      { name: 'John Heinric Taguinod', role: 'Candle', side: 'groom' },
    ],
  },
  {
    title: 'Veil',
    roleDescription: 'To Clothe Us As One',
    members: [
      { name: 'Shane Karelle Marquez', role: 'Veil', side: 'bride' },
      { name: 'Eriko Morales Bato', role: 'Veil', side: 'groom' },
    ],
  },
  {
    title: 'Cord',
    roleDescription: 'To Bind Us Together',
    members: [
      { name: 'Francine Capis', role: 'Cord', side: 'bride' },
      { name: 'Carl Cayetano', role: 'Cord', side: 'groom' },
    ],
  },
];

export const juniorEntourage: WeddingPartyMember[] = [
  { name: 'Wisteria Harmony I. Diaz', role: 'Ring Bearer', description: 'To Carry Our Symbol of Love', side: 'bride' },
  { name: 'Denise S. Tuozo', role: 'Arrhae Bearer', description: 'To Carry Our Symbol of Treasure', side: 'bride' },
  { name: 'Paul Marcus S. Cruz', role: 'Escort', description: 'To Walk With Us Down The Aisle', side: 'groom' },
];

export const flowerGirls: string[] = ['Celestine S. Cruz', 'Chelsea Cloud S. Cruz', 'Janella S. Tuozo'];

export const weddingPartyMembers: WeddingPartyMember[] = [
  { name: 'Lizel Reyes', role: 'Maid of Honor', side: 'bride' },
  { name: 'Kevin Jacob Ballesteros', role: 'Best Man', side: 'groom' },
  { name: 'John Joseph Balmes', role: 'Groomsman', side: 'groom' },
  { name: 'Yoko Mishima', role: 'Bridesmaid', side: 'bride' },
  { name: 'Rae Vincent Poblacion', role: 'Groomsman', side: 'groom' },
  { name: 'Josef Rocela', role: 'Groomsman', side: 'groom' },
  { name: 'Roxane Ramiento', role: 'Bridesmaid', side: 'bride' },
  { name: 'Ree Jean De Chavez ', role: 'Bridesmaid', side: 'bride' },
];

export const faqItems = [
  // {
  //   question: 'What is the dress code?',
  //   answer: 'The dress code is Formal Attire & Casual. Principal sponsors are kindly requested to wear formal attire, while guests may dress in semi-formal or smart casual. Our suggested colors are optional, so feel free to wear any color you love.',
  // },
  // {
  //   question: 'Are children invited?',
  //   answer: 'We welcome children of all ages to join us for the celebration. But we kindly request that children be accompanied by an adult at all times.',
  // },
  {
    question: 'Is parking available at the venue?',
    answer: 'Yes! parking is available in Lipa Cathedral and Luntian Resort & Restaurant.',
  },
  {
    question: `Is there anything you'd like us to give you as a wedding gift?`,
    answer: `Your presence and prayers are already the greatest gifts we could ever ask for. But if you wish to give us something more, a monetary gift is one we suggest as we begin building our future together. With love and gratitude, thank you for being part of our special day.`,
  },
  {
    question: 'How do I share dietary restrictions?',
    answer: 'Please tell the couple or the wedding coordinator about any allergies, including gluten-free, nut-free, vegan, or dairy-free needs, before the celebration.',
  },
];
