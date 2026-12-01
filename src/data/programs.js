import strengthImg from '../assets/images/program-strength.jpg';
import conditioningImg from '../assets/images/program-conditioning.jpg';
import mobilityImg from '../assets/images/program-mobility.jpg';
import personalImg from '../assets/images/program-personal.jpg';

export const programs = [
  {
    id: 'strength',
    number: '01',
    title: 'Strength Training',
    tag: 'FOUNDATION',
    description:
      'Progressive resistance training focused on strength development, technique and physical capability.',
    details: 'Barbell mechanics, compound lifts, and structured overload cycles.',
    image: strengthImg,
    alt: 'Athlete performing a heavy barbell lift in a concrete strength studio',
  },
  {
    id: 'conditioning',
    number: '02',
    title: 'Conditioning',
    tag: 'CAPACITY',
    description:
      'Structured training focused on cardiovascular fitness, endurance and overall athletic capacity.',
    details: 'Energy system intervals, sled work, and metabolic resilience.',
    image: conditioningImg,
    alt: 'Athlete pushing a prowler sled across dark turf during conditioning work',
  },
  {
    id: 'mobility',
    number: '03',
    title: 'Mobility & Movement',
    tag: 'LONGEVITY',
    description:
      'Movement-based sessions focused on flexibility, stability and controlled mobility.',
    details: 'Joint articulation, end-range control, and restorative mechanics.',
    image: mobilityImg,
    alt: 'Athlete practicing controlled mobility and deep lunge mechanics on a mat',
  },
  {
    id: 'personal',
    number: '04',
    title: 'Personal Training',
    tag: 'BESPOKE',
    description:
      'Individualized coaching built around personal goals, fitness levels and training preferences.',
    details: 'One-on-one programming, movement screening, and continuous feedback.',
    image: personalImg,
    alt: 'Coach guiding an athlete through kettlebell technique in a private studio',
  },
];
