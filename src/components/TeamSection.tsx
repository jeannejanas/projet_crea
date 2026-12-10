import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import Reveal from './Reveal';

const TEAM_PHOTO_EXTENSIONS: Record<number, string> = {
  1: 'png',
  2: 'jpg',
  3: 'jpg',
  4: 'jpeg',
  5: 'jpg',
  6: 'jpg',
  7: 'jpg',
  8: 'jpg',
  9: 'jpeg',
  10: 'jpeg',
  11: 'jpeg',
};

function MemberAvatar({
  position,
  name,
  initials,
}: {
  position: number;
  name: string;
  initials: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const ext = TEAM_PHOTO_EXTENSIONS[position] ?? 'jpg';
  const photoSrc = `${import.meta.env.BASE_URL}team/membre1-${position}.${ext}`;

  if (imgFailed) {
    return (
      <div
        aria-hidden="true"
        className="flex h-24 w-24 md:h-28 md:w-28 items-center justify-center rounded-full border border-[#D3B9FF] bg-[#F5F0FF] font-display text-lg md:text-xl font-bold text-[#3D2A5C] tracking-wide shrink-0"
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={photoSrc}
      alt={name}
      loading="lazy"
      onError={() => setImgFailed(true)}
      className="h-24 w-24 md:h-28 md:w-28 rounded-full object-cover object-[center_20%] border border-[#D3B9FF] bg-[#F5F0FF] shrink-0"
    />
  );
}

export default function TeamSection() {
  const { t } = useLanguage();

  return (
    <section
      id="equipe"
      className="border-b border-[#D3B9FF]/60 bg-gradient-to-b from-[#FAF8FC] to-[#F5F0FF]/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#5E4785]">
              {t.team.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#3D2A5C]">
              {t.team.title}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {t.team.members.map((member, idx) => (
              <div
                key={member.name}
                className="rounded-2xl border border-[#D3B9FF] bg-white p-6 shadow-[0_8px_24px_-18px_rgba(61,42,92,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-18px_rgba(61,42,92,0.18)] flex flex-col justify-start"
              >
                <MemberAvatar
                  position={idx + 1}
                  name={member.name}
                  initials={member.initials}
                />
                <h3 className="mt-4 font-display text-base font-bold text-[#3D2A5C]">
                  {member.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4A3B63]">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
