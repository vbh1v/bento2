'use client';

import Image from 'next/image';

const GRID_ITEMS = [
  { src: '/auth/photo1.png', alt: 'Photo', cols: 2, rows: 2 },
  { src: '/auth/behance.png', alt: 'Behance', cols: 1, rows: 1 },
  { src: '/auth/linkedin.png', alt: 'LinkedIn', cols: 1, rows: 1 },
  { src: '/auth/dribbble.png', alt: 'Dribbble', cols: 2, rows: 2 },
  { src: '/auth/figma.png', alt: 'Figma', cols: 1, rows: 1 },
  { src: '/auth/insta.png', alt: 'Instagram', cols: 2, rows: 1 },
  { src: '/auth/twitter.png', alt: 'Twitter', cols: 1, rows: 1 },
  { src: '/auth/github.png', alt: 'GitHub', cols: 1, rows: 2 },
];

export function SignupAnimation() {
  return (
    <div className="grid aspect-square max-h-[640px] max-w-[640px] gap-8 grid-cols-4 grid-rows-4 p-8">
      {GRID_ITEMS.map((item) => (
        <div
          key={item.alt}
          className={`moving-image overflow-hidden rounded-lg ${
            item.cols === 2 ? 'col-span-2' : 'col-span-1'
          } ${item.rows === 2 ? 'row-span-2' : 'row-span-1'}`}
          style={
            {
              '--random-x': `${Math.random() * 14 - 7}px`,
              '--random-y': `${Math.random() * 14 - 7}px`,
              '--random-x2': `${Math.random() * 14 - 7}px`,
              '--random-y2': `${Math.random() * 14 - 7}px`,
              '--random-x3': `${Math.random() * 14 - 7}px`,
              '--random-y3': `${Math.random() * 14 - 7}px`,
              '--duration': `${10 + Math.random() * 6}s`,
            } as React.CSSProperties
          }
        >
          <Image
            src={item.src}
            alt={item.alt}
            width={320}
            height={320}
            className="object-cover w-full h-full"
          />
        </div>
      ))}
    </div>
  );
}
