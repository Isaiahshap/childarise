import Image from 'next/image';
import { leadershipPhotos } from '@/data/leadershipPhotos';

export function StaffPhotoGrid() {
  return (
    <>
      <h2 className="section-label" id="team-index">Our team</h2>
      <nav className="staff-index" aria-labelledby="team-index">
        {leadershipPhotos.map((member) => (
          <a key={member.id} href={`#${member.id}`} title={member.name}>
            <Image
              src={member.image}
              alt={member.name}
              fill
              style={{ objectPosition: member.position }}
              sizes="(max-width: 1024px) 144px, (max-width: 1480px) 12vw, 180px"
            />
          </a>
        ))}
      </nav>
    </>
  );
}
