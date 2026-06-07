import React, { useState } from 'react';

const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
  </svg>
);
const YoutubeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.54C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none"/>
  </svg>
);
const LinkedinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
  </svg>
);
const FacebookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const socials = [
  { name: 'Instagram', href: 'https://www.instagram.com/necstoreparis?igsh=MTFoNWk3Zm44NXlidQ%3D%3D&utm_source=qr', icon: InstagramIcon, color: 'hover:text-pink-400 hover:border-pink-400/40 hover:bg-pink-400/10' },
  { name: 'YouTube', href: 'https://youtube.com/@necstoreparis?si=ue1krSxkW-mZ-ly5', icon: YoutubeIcon, color: 'hover:text-red-500 hover:border-red-500/40 hover:bg-red-500/10' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/necstore-paris/', icon: LinkedinIcon, color: 'hover:text-blue-400 hover:border-blue-400/40 hover:bg-blue-400/10' },
  { name: 'Facebook', href: 'https://www.facebook.com/share/14nzkAdJUuo/?mibextid=wwXIfr', icon: FacebookIcon, color: 'hover:text-blue-500 hover:border-blue-500/40 hover:bg-blue-500/10' },
];

export default function SocialWidget() {
  const [clicked, setClicked] = useState(null);

  const handleClick = (name) => {
    setClicked(name);
    setTimeout(() => setClicked(null), 500);
  };

  return (
    <div className="fixed right-2 sm:right-4 bottom-6 sm:bottom-8 z-[9990] flex flex-col gap-1.5 sm:gap-2">
      {socials.map(({ name, href, icon: Icon, color }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          title={name}
          onClick={() => handleClick(name)}
          className={`group flex items-center justify-center w-7 h-7 sm:w-9 sm:h-9 bg-black/70 backdrop-blur-sm border border-white/10 text-zinc-500 transition-all duration-300 ${color}`}
        >
          <div style={clicked === name ? { animation: 'iconPop 500ms cubic-bezier(0.34,1.56,0.64,1) forwards' } : {}}>
            <Icon />
          </div>
        </a>
      ))}
    </div>
  );
}
