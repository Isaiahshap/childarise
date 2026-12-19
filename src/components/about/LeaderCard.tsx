import type { ReactNode } from 'react';
import Image from 'next/image';
import type { LeadershipPhoto } from '@/data/leadershipPhotos';

export function LeaderCard({ member, children }: { member: LeadershipPhoto; children: ReactNode }) {
  return (
    <article id={member.id} className="staff-profile" tabIndex={-1} aria-labelledby={`${member.id}-name`}>
      <div className="staff-photo-column">
        <div className="staff-portrait">
          <Image
            src={member.image}
            alt={member.name}
            fill
            style={{ objectPosition: member.position }}
            sizes="(max-width: 759px) 75vw, (max-width: 1480px) 32vw, 460px"
          />
        </div>
      </div>
      <div>
        <span className="section-label">{member.role}</span>
        <h3 id={`${member.id}-name`}>{member.name}</h3>
        <div className="staff-bio prose-reading">{children}</div>
      </div>
    </article>
  );
}
