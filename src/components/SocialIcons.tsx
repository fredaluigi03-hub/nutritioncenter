export function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12" />
    </svg>
  );
}

export function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function YoutubeIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23 12s0-3.6-.46-5.32a2.9 2.9 0 0 0-2-2.05C18.9 4.2 12 4.2 12 4.2s-6.9 0-8.54.43a2.9 2.9 0 0 0-2 2.05C1 8.4 1 12 1 12s0 3.6.46 5.32a2.9 2.9 0 0 0 2 2.05c1.64.43 8.54.43 8.54.43s6.9 0 8.54-.43a2.9 2.9 0 0 0 2-2.05C23 15.6 23 12 23 12M9.75 15.5v-7l6 3.5z" />
    </svg>
  );
}

export function TikTokIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M16.6 5.82c-.9-.88-1.4-2.06-1.4-3.32h-3.1v13.44c0 1.5-1.22 2.72-2.72 2.72a2.72 2.72 0 0 1-2.72-2.72 2.72 2.72 0 0 1 2.72-2.72c.28 0 .55.04.8.12v-3.15a5.8 5.8 0 0 0-.8-.05A5.83 5.83 0 0 0 3.55 15.9a5.83 5.83 0 0 0 5.83 5.82 5.83 5.83 0 0 0 5.83-5.82V9.15a8.7 8.7 0 0 0 4.9 1.5v-3.1c-1.13 0-2.17-.35-3-.94-.2-.14-.38-.3-.55-.47z" />
    </svg>
  );
}
