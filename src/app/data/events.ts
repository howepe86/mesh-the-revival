import { Event } from '../components/EventCard';
import venueImg1 from 'figma:asset/25b872b86695a68e040a702b69770a287c532a70.png';
import venueImg2 from 'figma:asset/c3f79981781537ea63fb51f4695e3ec6a064aeb5.png';
import venueImg3 from 'figma:asset/0015f23ed7fd02999fd743d770b1ae0b8dd179d9.png';
import hostingVenue1 from 'figma:asset/8e74faa563eb3ad304654dde82bc5efb784b3d24.png';
import hostingVenue2 from 'figma:asset/15142eaef11d47cb7acfe3130dad7b290ad0e7ae.png';

// Profile images for attendees
import carsonImg1 from "figma:asset/c9d5ca1ba317024a568b7e674e84f81f54abbf0b.png";
import kobeyImg1 from "figma:asset/0389e51f2a2538579e0f98a3de44b22a416e0808.png";
import isaacImg1 from "figma:asset/d1e25a184582781586c9c5553002cefd00f89c9b.png";
import lucasImg1 from "figma:asset/7171cd21577272dc8199806ff77aab64f33f63d8.png";
import madelynImg1 from "figma:asset/1e0fe5c9e44f0248fa345bff4ef9a6ba3427c404.png";
import juliaImgNew from "figma:asset/df6c3b43f71f561b7a9c858dfb6ea044b99b623b.png";
import livvyImg3 from "figma:asset/b1c9792c54b8f791a927bb81d07573289dca20db.png";
import madisonImg1 from "figma:asset/36a41741ec99693de35cb25aaedc5df5f7654ae2.png";
import tomImg1 from "figma:asset/52455da2a818094b851c78967757334fa5109ba6.png";

export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Skyline Rooftop Mixer',
    theme: 'rooftop',
    coverImage: venueImg1,
    imageUrl: venueImg1,
    date: 'Tomorrow',
    time: '6:00 PM',
    location: 'Vista Rooftop Lounge, 234 W 18th St, New York, NY 10011',
    locationShort: 'Chelsea, NYC',
    distance: '0.8 mi',
    capacity: 20,
    attending: 12,
    cost: 15,
    host: {
      name: 'Carson Kabance',
      avatar: carsonImg1,
    },
    cohosts: [
      {
        name: 'Madelyn Cline',
        avatar: madelynImg1,
      },
    ],
    attendees: [
      { name: 'Carson Kabance', avatar: carsonImg1 },
      { name: 'Madelyn Cline', avatar: madelynImg1 },
      { name: 'Julia Molinari', avatar: juliaImgNew },
      { name: 'Isaac Blue', avatar: isaacImg1 },
      { name: 'Kobey Simon', avatar: kobeyImg1 },
      { name: 'Lucas LeClair', avatar: lucasImg1 },
      { name: 'Livvy Dunne', avatar: livvyImg3 },
      { name: 'Madison Beer', avatar: madisonImg1 },
      { name: 'Tom Holland', avatar: tomImg1 },
    ],
    status: 'rsvp-needed',
    rsvpDeadline: 'Tomorrow, 2:00 PM',
    description:
      "Join us for sunset drinks on the rooftop! Amazing city views, great company, and good vibes. We'll have appetizers and a signature cocktail included with your ticket. Feel free to bring friends!",
  },
  {
    id: '2',
    title: 'Central Park Spring Stroll',
    theme: 'outdoor',
    coverImage: venueImg2,
    imageUrl: venueImg2,
    date: 'Oct 22',
    time: '11:00 AM',
    location: 'Bow Bridge, Central Park, New York, NY 10024',
    locationShort: 'Central Park',
    distance: '1.2 mi',
    capacity: 15,
    attending: 9,
    cost: 0,
    host: {
      name: 'Kobey Simon',
      avatar: kobeyImg1,
    },
    cohosts: [
      {
        name: 'Lucas LeClair',
        avatar: lucasImg1,
      },
      {
        name: 'Julia Molinari',
        avatar: juliaImgNew,
      },
    ],
    attendees: [
      { name: 'Kobey Simon', avatar: kobeyImg1 },
      { name: 'Lucas LeClair', avatar: lucasImg1 },
      { name: 'Julia Molinari', avatar: juliaImgNew },
      { name: 'Madison Beer', avatar: madisonImg1 },
      { name: 'Isaac Blue', avatar: isaacImg1 },
      { name: 'Livvy Dunne', avatar: livvyImg3 },
      { name: 'Tom Holland', avatar: tomImg1 },
      { name: 'Madelyn Cline', avatar: madelynImg1 },
      { name: 'Carson Kabance', avatar: carsonImg1 },
    ],
    status: 'going',
    rsvpStatus: 'going',
    rsvpDeadline: 'Oct 20, 11:59 PM',
    description:
      'Casual morning walk through Central Park! Meet at Bow Bridge and explore the scenic paths together. Perfect weather for enjoying the outdoors with new friends. Bring your camera!',
  },
  {
    id: '3',
    title: "Alex's 25th Birthday Bash",
    theme: 'birthday',
    coverImage: venueImg3,
    imageUrl: venueImg3,
    date: 'Oct 25',
    time: '9:00 PM',
    location: 'The Cellar Lounge, 789 E 6th St, New York, NY 10009',
    locationShort: 'East Village',
    distance: '2.1 mi',
    capacity: 50,
    attending: 45,
    cost: 20,
    host: {
      name: 'Tom Holland',
      avatar: tomImg1,
    },
    cohosts: [
      {
        name: 'Livvy Dunne',
        avatar: livvyImg3,
      },
    ],
    attendees: [
      { name: 'Tom Holland', avatar: tomImg1 },
      { name: 'Livvy Dunne', avatar: livvyImg3 },
      { name: 'Madelyn Cline', avatar: madelynImg1 },
      { name: 'Julia Molinari', avatar: juliaImgNew },
      { name: 'Madison Beer', avatar: madisonImg1 },
      { name: 'Carson Kabance', avatar: carsonImg1 },
      { name: 'Kobey Simon', avatar: kobeyImg1 },
      { name: 'Isaac Blue', avatar: isaacImg1 },
      { name: 'Lucas LeClair', avatar: lucasImg1 },
    ],
    status: 'waitlist',
    rsvpDeadline: 'Oct 23, 11:59 PM',
    description:
      'Celebrating a quarter century! Join us for drinks, dancing, and good times. DJ spinning all night, signature cocktails, and surprise performances. Dress to impress!',
  },
  {
    id: '4',
    title: 'Sunday Brunch & Games',
    theme: 'social',
    date: 'Oct 21',
    time: '11:00 AM',
    location: 'Brunch Box Café, 321 Hudson St, New York, NY 10013',
    locationShort: 'Tribeca',
    distance: '0.5 mi',
    capacity: 15,
    attending: 10,
    cost: 25,
    host: {
      name: 'Isaac Blue',
      avatar: isaacImg1,
    },
    status: 'going',
    rsvpStatus: 'going',
    description: 'Casual Sunday brunch with board games and mimosas. Bottomless coffee and great conversation!',
  },
  {
    id: '5',
    title: 'Live Jazz Night',
    theme: 'concert',
    coverImage: 'https://images.unsplash.com/photo-1656283384093-1e227e621fad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    imageUrl: 'https://images.unsplash.com/photo-1656283384093-1e227e621fad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    date: 'Oct 27',
    time: '8:00 PM',
    location: 'Blue Note Jazz Club, 131 W 3rd St, New York, NY 10012',
    locationShort: 'Greenwich Village',
    distance: '1.5 mi',
    capacity: 30,
    attending: 18,
    cost: 35,
    host: {
      name: 'Madison Beer',
      avatar: madisonImg1,
    },
    cohosts: [],
    status: 'rsvp-needed',
    rsvpDeadline: 'Oct 25, 6:00 PM',
    description:
      'Experience live jazz from talented local artists. Two drink minimum included in ticket price. Intimate venue with amazing acoustics.',
  },
];

// Mock events for hosting
export const mockHostingEvents: Event[] = [
  {
    id: 'h1',
    title: 'Rooftop Sunset Drinks',
    theme: 'rooftop',
    coverImage: hostingVenue1,
    date: 'Tomorrow',
    time: '6:00 PM',
    location: 'The Heights Rooftop Bar, 123 W 14th St, New York, NY 10011',
    locationShort: 'SoHo, NYC',
    distance: '0.8 mi',
    capacity: 20,
    attending: 12,
    cost: 15,
    host: {
      name: 'Carson Kabance',
      avatar: carsonImg1,
    },
    attendees: [
      { name: 'Carson Kabance', avatar: carsonImg1 },
      { name: 'Madelyn Cline', avatar: madelynImg1 },
      { name: 'Julia Molinari', avatar: juliaImgNew },
      { name: 'Isaac Blue', avatar: isaacImg1 },
      { name: 'Kobey Simon', avatar: kobeyImg1 },
      { name: 'Lucas LeClair', avatar: lucasImg1 },
      { name: 'Livvy Dunne', avatar: livvyImg3 },
      { name: 'Madison Beer', avatar: madisonImg1 },
      { name: 'Tom Holland', avatar: tomImg1 },
    ],
    status: 'going',
    isHosting: true,
    stats: {
      rsvps: 12,
      waitlist: 3,
      invitesSent: 25,
    },
    description:
      'Join us for sunset drinks on the rooftop! Amazing city views, great company, and good vibes.',
  },
  {
    id: 'h2',
    title: 'Poker Night',
    theme: 'game-night',
    coverImage: hostingVenue2,
    date: 'Oct 24',
    time: '8:00 PM',
    location: 'My Apartment, Chelsea',
    locationShort: 'Chelsea, NYC',
    distance: '0.0 mi',
    capacity: 8,
    attending: 6,
    cost: 0,
    host: {
      name: 'Carson Kabance',
      avatar: carsonImg1,
    },
    attendees: [
      { name: 'Carson Kabance', avatar: carsonImg1 },
      { name: 'Kobey Simon', avatar: kobeyImg1 },
      { name: 'Isaac Blue', avatar: isaacImg1 },
      { name: 'Lucas LeClair', avatar: lucasImg1 },
      { name: 'Tom Holland', avatar: tomImg1 },
      { name: 'Madelyn Cline', avatar: madelynImg1 },
    ],
    status: 'going',
    isHosting: true,
    stats: {
      rsvps: 6,
      waitlist: 0,
      invitesSent: 8,
    },
    description: "Texas Hold'em tournament with snacks and drinks. Bring $20 buy-in!",
  },
];
