import { ProfileData } from '../components/ProfileDetailView';
import carsonImg1 from 'figma:asset/f1f8836a1b58218258d93104666d82ee26f409cd.png';
import carsonImg2 from 'figma:asset/4286ef3e483185a53cea3f242c5dd37f7b41b1e2.png';
import carsonImg3 from 'figma:asset/0383e673ad93bedb81b8ca4113b55c5e6279c572.png';

// Julia's images
import juliaImg1 from 'figma:asset/d759a0f65a2540820c0602253a487a9b2639fd35.png';
import juliaImg2 from 'figma:asset/221b4f5692b151accf446b2e2b473d0bf8472820.png';
import juliaImg3 from 'figma:asset/3072dfe053285a3da5864c5e531b9deef81742aa.png';

// Livvy's images
import livvyImg1 from 'figma:asset/969db5de33d05745d81591c41df223eb941ac41d.png';
import livvyImg2 from 'figma:asset/d4124aa7a038d5d8ddc95537bd845d2d2500e7f9.png';
import livvyImg3 from 'figma:asset/b1c9792c54b8f791a927bb81d07573289dca20db.png';

// Tom Holland's images
import tomImg1 from "figma:asset/52455da2a818094b851c78967757334fa5109ba6.png";
import tomImg2 from "figma:asset/892192e824670731a2f85bbf908df50bab16cdbb.png";
import tomImg3 from "figma:asset/20b301a66716ef703a5139527cf8bfa5a3e716e2.png";

// Zendaya's images
import zendayaImg1 from "figma:asset/0191ada81fe62948713dfbf1c66ad12ea2064438.png";
import zendayaImg2 from "figma:asset/a10352a410748455a848a4b1c16daa707128fe4a.png";
import zendayaImg3 from "figma:asset/c3c44ebaf02003d28f286881b40512b0a70ab1e3.png";

// Benny Blanco's images
import bennyImg1 from "figma:asset/835e669fab7100f9bb793a548387c61a173e9413.png";
import bennyImg2 from "figma:asset/dae1be1db9ce27ce1929e1cdc8bd4cd3796e9920.png";
import bennyImg3 from "figma:asset/b985eddae8bb74a838775841cc0435dde775d7f9.png";

// Selena Gomez's images
import selenaImg1 from "figma:asset/a82e5fe91fdab25008ce34d4505ec4d58da666e8.png";
import selenaImg2 from "figma:asset/216424e44c9dadbc6eea9d3c72279e0f33381e5f.png";
import selenaImg3 from "figma:asset/1f2251e9bde75b2842d641f4918c7cf68a46e07b.png";

export interface GroupData {
  title: string;
  distance: string;
  description: string;
  tags: string[];
  profiles: ProfileData[];
  metadata: {
    groupSize: number;
    ageRange: [number, number];
    gender: 'men' | 'women' | 'coed';
    interests: string[];
    location: string;
  };
}

export const groups: GroupData[] = [
  {
    title: 'Brooklyn Night Owls',
    distance: '1.2 miles away',
    description: 'Looking for fellow night owls to explore Brooklyn\'s bar scene and try new cocktail lounges!',
    tags: ['Night out', 'Bar hopping', 'Cocktail lounge'],
    metadata: {
      groupSize: 4,
      ageRange: [23, 26],
      gender: 'coed',
      interests: ['night-out', 'bar-hopping', 'cocktail-lounge'],
      location: 'brooklyn-ny',
    },
    profiles: [
      {
        name: 'Carson',
        age: 23,
        college: 'Boston College',
        location: 'Brooklyn, NY',
        bio: 'Recent grad exploring Brooklyn and always down for good vibes and new adventures.',
        images: [
          carsonImg1,
          carsonImg2,
          carsonImg3,
          'https://images.unsplash.com/photo-1720086085038-65abada68588?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kc29tZSUyMHlvdW5nJTIwbWFufGVufDF8fHx8MTc2MDgzMzYwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        ],
      },
      {
        name: 'Emma',
        age: 24,
        college: 'NYU',
        location: 'Brooklyn, NY',
        bio: 'Marketing professional who loves discovering hidden speakeasies and craft cocktails.',
        images: [
          'https://images.unsplash.com/photo-1696607588192-fbc60c626a4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdHRyYWN0aXZlJTIweW91bmclMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDgzMDg0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1672243177294-181516780958?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjB3b21hbiUyMHNtaWxpbmd8ZW58MXx8fHwxNzYwODMwODQyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1533656812321-1868a4d2b72a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmV0dHklMjBjb2xsZWdlJTIwc3R1ZGVudHxlbnwxfHx8fDE3NjA4MzM1OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1660057882688-93b0a0971bff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHlsaXNoJTIweW91bmclMjB3b21hbnxlbnwxfHx8fDE3NjA4MzA4NDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        ],
      },
      {
        name: 'Jake',
        age: 25,
        college: 'Columbia',
        location: 'Brooklyn, NY',
        bio: 'Finance guy who enjoys good vibes and great drinks after work.',
        images: [
          'https://images.unsplash.com/photo-1720086085038-65abada68588?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kc29tZSUyMHlvdW5nJTIwbWFufGVufDF8fHx8MTc2MDgzMzYwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1624797494322-2b7693c54a12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGJ1c2luZXNzbWFuJTIwY2FzdWFsfGVufDF8fHx8MTc2MDgzMzYwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1633106485777-eaa336fb40df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRpYyUyMG1hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDgzMzYwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        ],
      },
      {
        name: 'Sarah',
        age: 23,
        college: 'Fordham',
        location: 'Brooklyn, NY',
        bio: 'Creative director with a passion for nightlife and meeting new people.',
        images: [
          'https://images.unsplash.com/photo-1687202904692-eac728eab0c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMG91dGRvb3IlMjBsaWZlc3R5bGV8ZW58MXx8fHwxNzYwNzI1MzQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1604335079543-975c70217b44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdHRyYWN0aXZlJTIwYnJ1bmV0dGUlMjB3b21hbnxlbnwxfHx8fDE3NjA4MzM2MDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1588571590812-47c47362b56a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9uZGUlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDgzMDc3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMHdvbWFufGVufDF8fHx8MTc2MDgzMzYwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        ],
      },
      {
        name: 'Ryan',
        age: 26,
        college: 'Cornell',
        location: 'Brooklyn, NY',
        bio: 'Tech entrepreneur who loves exploring the city and trying new experiences.',
        images: [
          'https://images.unsplash.com/photo-1609402122820-9cb32081a555?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwZ3V5JTIwc3R1ZGVudHxlbnwxfHx8fDE3NjA4MzM2MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1720086085038-65abada68588?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kc29tZSUyMHlvdW5nJTIwbWFufGVufDF8fHx8MTc2MDgzMzYwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1624797494322-2b7693c54a12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGJ1c2luZXNzbWFuJTIwY2FzdWFsfGVufDF8fHx8MTc2MDgzMzYwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        ],
      },
    ],
  },
  {
    title: 'Manhattan Foodies',
    distance: '0.8 miles away',
    description: 'Food enthusiasts looking to explore NYC\'s best restaurants and dinner spots together!',
    tags: ['Dinner', 'Tasting menu', 'Sushi night'],
    metadata: {
      groupSize: 3,
      ageRange: [25, 28],
      gender: 'women',
      interests: ['dinner', 'tasting-menu', 'sushi-night'],
      location: 'new-york-ny',
    },
    profiles: [
      {
        name: 'Livvy Dunne',
        age: 24,
        college: 'LSU',
        location: 'Manhattan, NY',
        bio: 'LSU athlete who loves great food and exploring the best restaurants in the city!',
        images: [
          livvyImg1,
          livvyImg2,
          livvyImg3,
        ],
      },
      {
        name: 'Julia Molinari',
        age: 21,
        college: 'Rutgers',
        location: 'Manhattan, NY',
        bio: 'Adventure seeker who loves exploring new restaurants and making great memories!',
        images: [
          juliaImg1,
          juliaImg2,
          juliaImg3,
        ],
      },
      {
        name: 'Isabella',
        age: 25,
        college: 'Parsons',
        location: 'Manhattan, NY',
        bio: 'Culinary student with a passion for Japanese cuisine and fine dining experiences.',
        images: [
          'https://images.unsplash.com/photo-1660057882688-93b0a0971bff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHlsaXNoJTIweW91bmclMjB3b21hbnxlbnwxfHx8fDE3NjA4MzA4NDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1672243177294-181516780958?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjB3b21hbiUyMHNtaWxpbmd8ZW58MXx8fHwxNzYwODMwODQyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1696607588192-fbc60c626a4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdHRyYWN0aXZlJTIweW91bmclMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDgzMDg0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1533656812321-1868a4d2b72a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmV0dHklMjBjb2xsZWdlJTIwc3R1ZGVudHxlbnwxfHx8fDE3NjA4MzM1OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        ],
      },
    ],
  },
  {
    title: 'Leonard St. Pickleball',
    distance: '0.8 miles away',
    description: 'Active group looking for pickleball partners! All skill levels welcome. Let\'s stay fit together!',
    tags: ['Pickleball', 'Tennis', 'Outdoor workout'],
    metadata: {
      groupSize: 4,
      ageRange: [27, 33],
      gender: 'coed',
      interests: ['pickleball', 'tennis', 'outdoor-workout'],
      location: 'new-york-ny',
    },
    profiles: [
      {
        name: 'Tom Holland',
        age: 29,
        college: 'BRIT School',
        location: 'Manhattan, NY',
        bio: 'Actor and pickleball enthusiast! Always up for a fun game and good vibes.',
        images: [
          tomImg1,
          tomImg2,
          tomImg3,
        ],
      },
      {
        name: 'Zendaya Coleman',
        age: 29,
        college: 'Oak Park High School',
        location: 'Manhattan, NY',
        bio: 'Actress who loves staying active and trying new sports. Let\'s play!',
        images: [
          zendayaImg1,
          zendayaImg2,
          zendayaImg3,
        ],
      },
      {
        name: 'Benny Blanco',
        age: 27,
        college: 'Institute of Audio Research',
        location: 'Manhattan, NY',
        bio: 'Music producer who loves pickleball and meeting new people. Good vibes only!',
        images: [
          bennyImg1,
          bennyImg2,
          bennyImg3,
        ],
      },
      {
        name: 'Selena Gomez',
        age: 33,
        location: 'Manhattan, NY',
        bio: 'Singer and actress who enjoys staying fit through pickleball. Let\'s connect!',
        images: [
          selenaImg1,
          selenaImg2,
          selenaImg3,
        ],
      },
    ],
  },
  // Continue with more groups...
  {
    title: 'Bronx Brunch Squad',
    distance: '3.1 miles away',
    description: 'Weekend brunch lovers! Join us for bottomless mimosas and good conversation.',
    tags: ['Brunch', 'Bottomless brunch', 'Breakfast'],
    metadata: {
      groupSize: 6,
      ageRange: [24, 27],
      gender: 'women',
      interests: ['brunch', 'bottomless-brunch', 'breakfast'],
      location: 'bronx-ny',
    },
    profiles: [
      {
        name: 'Emily',
        age: 25,
        college: 'Fordham',
        location: 'Bronx, NY',
        bio: 'Brunch enthusiast who believes mimosas are essential to Sunday morning.',
        images: [
          'https://images.unsplash.com/photo-1604335079543-975c70217b44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdHRyYWN0aXZlJTIwYnJ1bmV0dGUlMjB3b21hbnxlbnwxfHx8fDE3NjA4MzM2MDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1687202904692-eac728eab0c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMG91dGRvb3IlMjBsaWZlc3R5bGV8ZW58MXx8fHwxNzYwNzI1MzQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1588571590812-47c47362b56a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9uZGUlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDgzMDc3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        ],
      },
      {
        name: 'Megan',
        age: 26,
        college: 'Manhattan College',
        location: 'Bronx, NY',
        bio: 'Teacher who loves trying new brunch spots and sharing Instagram-worthy food pics.',
        images: [
          'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMHdvbWFufGVufDF8fHx8MTc2MDgzMzYwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1696607588192-fbc60c626a4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdHRyYWN0aXZlJTIweW91bmclMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDgzMDg0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1672243177294-181516780958?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjB3b21hbiUyMHNtaWxpbmd8ZW58MXx8fHwxNzYwODMwODQyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        ],
      },
      {
        name: 'Jessica',
        age: 24,
        college: 'CUNY Lehman',
        location: 'Bronx, NY',
        bio: 'Nurse with weekends off, always looking for new brunch buddies!',
        images: [
          'https://images.unsplash.com/photo-1660057882688-93b0a0971bff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHlsaXNoJTIweW91bmclMjB3b21hbnxlbnwxfHx8fDE3NjA4MzA4NDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1533656812321-1868a4d2b72a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmV0dHklMjBjb2xsZWdlJTIwc3R1ZGVudHxlbnwxfHx8fDE3NjA4MzM1OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1604335079543-975c70217b44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdHRyYWN0aXZlJTIwYnJ1bmV0dGUlMjB3b21hbnxlbnwxfHx8fDE3NjA4MzM2MDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        ],
      },
      {
        name: 'Lauren',
        age: 27,
        college: 'NYU',
        location: 'Bronx, NY',
        bio: 'Event planner who loves organizing group outings and brunch crawls.',
        images: [
          'https://images.unsplash.com/photo-1687202904692-eac728eab0c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMG91dGRvb3IlMjBsaWZlc3R5bGV8ZW58MXx8fHwxNzYwNzI1MzQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1588571590812-47c47362b56a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9uZGUlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDgzMDc3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMHdvbWFufGVufDF8fHx8MTc2MDgzMzYwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        ],
      },
      {
        name: 'Amanda',
        age: 25,
        college: 'Columbia',
        location: 'Bronx, NY',
        bio: 'Grad student who needs a break from studying. Brunch is my therapy!',
        images: [
          'https://images.unsplash.com/photo-1696607588192-fbc60c626a4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdHRyYWN0aXZlJTIweW91bmclMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDgzMDg0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1672243177294-181516780958?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjB3b21hbiUyMHNtaWxpbmd8ZW58MXx8fHwxNzYwODMwODQyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1660057882688-93b0a0971bff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHlsaXNoJTIweW91bmclMjB3b21hbnxlbnwxfHx8fDE3NjA4MzA4NDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        ],
      },
      {
        name: 'Nicole',
        age: 26,
        college: 'Pace',
        location: 'Bronx, NY',
        bio: 'Fashion blogger who treats brunch like a photo shoot. Let\'s look cute and eat!',
        images: [
          'https://images.unsplash.com/photo-1533656812321-1868a4d2b72a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmV0dHklMjBjb2xsZWdlJTIwc3R1ZGVudHxlbnwxfHx8fDE3NjA4MzM1OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1604335079543-975c70217b44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdHRyYWN0aXZlJTIwYnJ1bmV0dGUlMjB3b21hbnxlbnwxfHx8fDE3NjA4MzM2MDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1687202904692-eac728eab0c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMG91dGRvb3IlMjBsaWZlc3R5bGV8ZW58MXx8fHwxNzYwNzI1MzQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        ],
      },
    ],
  },
  {
    title: 'Staten Island Game Night',
    distance: '4.2 miles away',
    description: 'Board game enthusiasts unite! Weekly game nights with snacks and good company.',
    tags: ['Game night', 'Board games', 'Chill night in'],
    metadata: {
      groupSize: 4,
      ageRange: [23, 25],
      gender: 'coed',
      interests: ['game-night', 'board-games', 'chill-night-in'],
      location: 'staten-island-ny',
    },
    profiles: [
      {
        name: 'Hannah',
        age: 24,
        college: 'Wagner College',
        location: 'Staten Island, NY',
        bio: 'Strategy game lover and snack connoisseur. Let\'s play and laugh!',
        images: [
          'https://images.unsplash.com/photo-1588571590812-47c47362b56a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9uZGUlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDgzMDc3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1672243177294-181516780958?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjB3b21hbiUyMHNtaWxpbmd8ZW58MXx8fHwxNzYwODMwODQyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1696607588192-fbc60c626a4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdHRyYWN0aXZlJTIweW91bmclMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDgzMDg0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        ],
      },
      {
        name: 'Mark',
        age: 25,
        college: 'CSI',
        location: 'Staten Island, NY',
        bio: 'Board game collector with 50+ games. Always down for a new challenge!',
        images: [
          'https://images.unsplash.com/photo-1609402122820-9cb32081a555?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwZ3V5JTIwc3R1ZGVudHxlbnwxfHx8fDE3NjA4MzM2MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1720086085038-65abada68588?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kc29tZSUyMHlvdW5nJTIwbWFufGVufDF8fHx8MTc2MDgzMzYwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1624797494322-2b7693c54a12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGJ1c2luZXNzbWFuJTIwY2FzdWFsfGVufDF8fHx8MTc2MDgzMzYwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        ],
      },
      {
        name: 'Katie',
        age: 23,
        college: 'St. John\'s',
        location: 'Staten Island, NY',
        bio: 'Teacher who loves unwinding with friends over board games and wine.',
        images: [
          'https://images.unsplash.com/photo-1533656812321-1868a4d2b72a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmV0dHklMjBjb2xsZWdlJTIwc3R1ZGVudHxlbnwxfHx8fDE3NjA4MzM1OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1660057882688-93b0a0971bff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHlsaXNoJTIweW91bmclMjB3b21hbnxlbnwxfHx8fDE3NjA4MzA4NDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1687202904692-eac728eab0c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMG91dGRvb3IlMjBsaWZlc3R5bGV8ZW58MXx8fHwxNzYwNzI1MzQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        ],
      },
      {
        name: 'Alex',
        age: 24,
        college: 'Rutgers',
        location: 'Staten Island, NY',
        bio: 'Competitive but friendly gamer. Bring your A-game or just come for fun!',
        images: [
          'https://images.unsplash.com/photo-1633106485777-eaa336fb40df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRpYyUyMG1hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDgzMzYwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1609402122820-9cb32081a555?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwZ3V5JTIwc3R1ZGVudHxlbnwxfHx8fDE3NjA4MzM2MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1720086085038-65abada68588?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kc29tZSUyMHlvdW5nJTIwbWFufGVufDF8fHx8MTc2MDgzMzYwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        ],
      },
    ],
  },
  {
    title: 'Manhattan Karaoke Crew',
    distance: '1.5 miles away',
    description: 'Karaoke lovers wanted! No judgment, just fun vibes and terrible singing.',
    tags: ['Karaoke', 'Night out', 'Live music'],
    metadata: {
      groupSize: 7,
      ageRange: [22, 26],
      gender: 'coed',
      interests: ['karaoke', 'night-out', 'live-music'],
      location: 'new-york-ny',
    },
    profiles: [
      {
        name: 'Lily',
        age: 24,
        college: 'NYU',
        location: 'Manhattan, NY',
        bio: 'Can\'t sing but won\'t let that stop me! Karaoke queen in training.',
        images: [
          'https://images.unsplash.com/photo-1604335079543-975c70217b44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdHRyYWN0aXZlJTIwYnJ1bmV0dGUlMjB3b21hbnxlbnwxfHx8fDE3NjA4MzM2MDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1687202904692-eac728eab0c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMG91dGRvb3IlMjBsaWZlc3R5bGV8ZW58MXx8fHwxNzYwNzI1MzQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1588571590812-47c47362b56a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9uZGUlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDgzMDc3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        ],
      },
      {
        name: 'Tom',
        age: 25,
        college: 'Columbia',
        location: 'Manhattan, NY',
        bio: 'Former choir member who takes karaoke very seriously (but still has fun).',
        images: [
          'https://images.unsplash.com/photo-1624797494322-2b7693c54a12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGJ1c2luZXNzbWFuJTIwY2FzdWFsfGVufDF8fHx8MTc2MDgzMzYwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1633106485777-eaa336fb40df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRpYyUyMG1hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDgzMzYwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1720086085038-65abada68588?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kc29tZSUyMHlvdW5nJTIwbWFufGVufDF8fHx8MTc2MDgzMzYwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        ],
      },
      {
        name: 'Grace',
        age: 23,
        college: 'Parsons',
        location: 'Manhattan, NY',
        bio: 'Theater kid turned designer. I live for dramatic karaoke performances!',
        images: [
          'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMHdvbWFufGVufDF8fHx8MTc2MDgzMzYwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1696607588192-fbc60c626a4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdHRyYWN0aXZlJTIweW91bmclMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDgzMDg0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1672243177294-181516780958?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjB3b21hbiUyMHNtaWxpbmd8ZW58MXx8fHwxNzYwODMwODQyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        ],
      },
      {
        name: 'Danny',
        age: 26,
        college: 'Baruch',
        location: 'Manhattan, NY',
        bio: 'Accountant by day, rockstar by night (at karaoke bars).',
        images: [
          'https://images.unsplash.com/photo-1609402122820-9cb32081a555?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwZ3V5JTIwc3R1ZGVudHxlbnwxfHx8fDE3NjA4MzM2MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1624797494322-2b7693c54a12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGJ1c2luZXNzbWFuJTIwY2FzdWFsfGVufDF8fHx8MTc2MDgzMzYwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1633106485777-eaa336fb40df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRpYyUyMG1hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDgzMzYwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        ],
      },
      {
        name: 'Chloe',
        age: 22,
        college: 'FIT',
        location: 'Manhattan, NY',
        bio: 'Fashion student who loves singing 90s pop songs at karaoke!',
        images: [
          'https://images.unsplash.com/photo-1660057882688-93b0a0971bff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHlsaXNoJTIweW91bmclMjB3b21hbnxlbnwxfHx8fDE3NjA4MzA4NDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1533656812321-1868a4d2b72a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmV0dHklMjBjb2xsZWdlJTIwc3R1ZGVudHxlbnwxfHx8fDE3NjA4MzM1OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1604335079543-975c70217b44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdHRyYWN0aXZlJTIwYnJ1bmV0dGUlMjB3b21hbnxlbnwxfHx8fDE3NjA4MzM2MDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        ],
      },
      {
        name: 'Jason',
        age: 24,
        college: 'CUNY Hunter',
        location: 'Manhattan, NY',
        bio: 'Psychology major who finds karaoke therapeutic. Let\'s sing our hearts out!',
        images: [
          'https://images.unsplash.com/photo-1720086085038-65abada68588?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kc29tZSUyMHlvdW5nJTIwbWFufGVufDF8fHx8MTc2MDgzMzYwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1609402122820-9cb32081a555?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwZ3V5JTIwc3R1ZGVudHxlbnwxfHx8fDE3NjA4MzM2MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1624797494322-2b7693c54a12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGJ1c2luZXNzbWFuJTIwY2FzdWFsfGVufDF8fHx8MTc2MDgzMzYwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        ],
      },
      {
        name: 'Zoe',
        age: 23,
        college: 'Juilliard',
        location: 'Manhattan, NY',
        bio: 'Music student who promises not to show off (too much) at karaoke.',
        images: [
          'https://images.unsplash.com/photo-1687202904692-eac728eab0c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMG91dGRvb3IlMjBsaWZlc3R5bGV8ZW58MXx8fHwxNzYwNzI1MzQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1588571590812-47c47362b56a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9uZGUlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDgzMDc3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMHdvbWFufGVufDF8fHx8MTc2MDgzMzYwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        ],
      },
    ],
  },
];
