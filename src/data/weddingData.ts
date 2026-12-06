import { WeddingConfig, GalleryPhoto, GuestWish, ScheduleEvent, WeddingParent, WeddingPartyMember } from '../types/wedding';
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
  tagline: 'We invite you to celebrate our beginning with us',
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
    `Dress for a long celebration, from the ceremony through dinner and dancing. Principal sponsors are kindly requested to wear formal attire, while guests may dress in semi-formal or smart casual. Our suggested colors are optional, so feel free to wear any color you love. We can't wait to celebrate with you!`,
  heroQuote: 'He has made everything beautiful in its time.',
  heroQuoteAuthor: 'Ecclesiastes 3:11',
  // Paste a YouTube link or a direct audio file URL (.mp3, .ogg, .m4a).
  musicUrl: 'https://www.youtube.com/watch?v=QgaTQ5-XfMM&list=RDQgaTQ5-XfMM&start_radio=1',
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
    description: 'From setting up the ceremony and reception venues to getting the bride, groom, bridesmaids, and groomsmen ready—relive every behind-the-scenes moment through our final wedding photos and highlight film.',
  },
  {
    time: '9:00 AM - 10:00 AM',
    title: 'The Wedding Ceremony',
    location: 'Metropolitan Cathedral of San Sebastian',
    description: 'Processional, wedding mass, exchange of vows, ring exchange, and the official pronouncement by the priest.',
    dressCodeNote: 'Please observe our unplugged ceremony so our photographers can capture genuine moments.',
  },
  {
    time: '10:00 AM - 12:00 PM',
    title: 'Wedding Reception',
    location: 'Luntian Resort & Restaurant',
    description: 'Signature bride & groom cocktails, Ceremonial Dinner, and Wedding Dance.',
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
  { role: 'Mother of the Bride. bestie groygoy groygoygoygoy', name: 'Arlene Narzoles' },
  { role: 'Father of the Bride', name: 'Ruel Narzoles' },
];

export const groomParents: WeddingParent[] = [
  { role: 'Mother of the Groom', name: 'Gina Diaz' },
  { role: 'Father of the Groom', name: 'Errol Diaz' },
];

export const weddingPartyMembers: WeddingPartyMember[] = [
  {
    name: 'Lizel',
    role: 'Maid of Honor',
    bio: 'The Cupid that brought us together, a loyal and supportive friend.',
    side: 'bride',
  },
  {
    name: 'Kevin Jacobe Ballesteros',
    role: 'Best Man',
    bio: 'Kev classmate and friend from Arellano University, known for heartfelt roasts and loyal support.',
    side: 'groom',
  },
  {
    name: 'Shane',
    role: 'Bridesmaid',
    bio: '',
    side: 'bride',
  },
  {
    name: 'Eriko Morales Bato',
    role: 'Groomsman',
    bio: 'Eriko classmate and friend from Arellano University, known for heartfelt roasts and loyal support.',
    side: 'groom',
  },
  {
    name: 'Franicine',
    role: 'Bridesmaid',
    bio: '',
    side: 'bride',
  },
  {
    name: 'Jhon Josep Balmes',
    role: 'Groomsman',
    bio: 'Eclerx coworker and friend, known for heartfelt roasts and loyal support.',
    side: 'groom',
  },
  {
    name: 'Pamela',
    role: 'Bridesmaid',
    bio: '',
    side: 'bride',
  },
  {
    name: 'Carl Cayetano',
    role: 'Groomsman',
    bio: 'Eclerx coworker and friend, known for heartfelt roasts and loyal support.',
    side: 'groom',
  },
  {
    name: 'Yoko Mishima',
    role: 'Bridesmaid',
    bio: 'Yoko classmate and friend from Arellano University, known for heartfelt roasts and loyal support.',
    side: 'bride',
  },
  {
    name: 'Henric Taguinod',
    role: 'Groomsman',
    bio: 'Eclerx coworker and friend, known for heartfelt roasts and loyal support.',
    side: 'groom',
  },
  {
    name: 'Rae Vincente Poblacion',
    role: 'Groomsman',
    bio: 'Eclerx coworker and friend, known for heartfelt roasts and loyal support.',
    side: 'groom',
  },
  {
    name: 'Josef Rocela',
    role: 'Groomsman',
    bio: 'Eclerx coworker and friend, known for heartfelt roasts and loyal support.',
    side: 'groom',
  },
];

export const faqItems = [
  {
    question: 'What is the dress code?',
    answer: 'The dress code is Black Tie Optional. Tuxedos and dark tailored suits for gentlemen; floor-length evening gowns, elegant cocktail dresses, or dressy pant suits for ladies. Subtle blush, rose, and charcoal gray tones are encouraged!',
  },
  {
    question: 'Are children invited?',
    answer: 'While we adore your little ones, our ceremony and reception are strictly adult-only affairs, with the exception of nursing infants and the immediate family wedding party. We hope you will enjoy a relaxed night off!',
  },
  {
    question: 'What is your photography & unplugged policy?',
    answer: 'We kindly request an unplugged ceremony. We ask that all phones and cameras remain tucked away on silent during our ceremony vows. Our professional photo team will capture every moment, and we promise to share the gallery with you! During cocktails and reception, snap and share away.',
  },
  {
    question: 'Is parking available at the venue?',
    answer: 'Yes! Complimentary valet parking is provided at the main gate of Villa Bellafiore upon arrival. Shuttle buses will also depart from The Carmel River Inn and Bernardus Lodge beginning at 3:00 PM.',
  },
  {
    question: 'Can I bring a plus-one?',
    answer: 'Due to venue capacity restrictions, plus-ones are only reserved for guests whose formal wedding invitation specifies "and Guest".',
  },
  {
    question: 'How do I share dietary restrictions?',
    answer: 'Please tell the couple or the wedding coordinator about any allergies, including gluten-free, nut-free, vegan, or dairy-free needs, before the celebration.',
  },
];
