export type LeadershipPhoto = {
  id: string;
  name: string;
  role: string;
  image: string;
  position: string;
};

export const leadershipPhotos = [
  {
    id: 'bethany',
    name: 'Bethany Roberts Mann',
    role: 'Founder and Executive Director',
    image: '/images/bethany.webp',
    position: '65% 50%',
  },
  {
    id: 'linda',
    name: 'Linda Manning, PhD',
    role: 'Board Member',
    image: '/images/linda.webp',
    position: '50% 0%',
  },
  {
    id: 'dan',
    name: 'Dan Mann',
    role: 'Board Member',
    image: '/images/dan.webp',
    position: '77% 50%',
  },
  {
    id: 'sally',
    name: 'Dr. Sally Barton-Arwood',
    role: 'Board Member',
    image: '/images/sally.webp',
    position: '50% 0%',
  },
  {
    id: 'richard',
    name: 'The Reverend Richard Wineland',
    role: 'Board Member',
    image: '/images/richard.webp',
    position: '50% 50%',
  },
  {
    id: 'libby',
    name: 'Libby Dayhuff',
    role: 'Board Member',
    image: '/images/libby.webp',
    position: '50% 20%',
  },
  {
    id: 'lucy',
    name: 'Lucy Hendrickson',
    role: 'Board Member',
    image: '/images/Lucy.JPEG',
    position: '50% 50%',
  },
] as const satisfies readonly LeadershipPhoto[];
