export function WhatsAppIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.9 11.9 0 0 0 12.06 0C5.55 0 .22 5.33.22 11.94c0 2.1.55 4.12 1.6 5.92L0 24l6.28-1.77a11.7 11.7 0 0 0 5.78 1.55h.01c6.6 0 11.93-5.33 11.93-11.94-.01-3.19-1.25-6.19-3.48-8.36Zm-8.46 18.3h-.01c-1.93 0-3.82-.52-5.47-1.52l-.39-.23-3.73 1.05 1-3.64-.25-.37a9.87 9.87 0 0 1-1.53-5.36c0-5.44 4.43-9.87 9.88-9.87 2.64 0 5.12 1.03 6.98 2.9a9.79 9.79 0 0 1 2.9 6.96c0 5.45-4.43 9.88-9.88 9.88Zm5.43-7.38c-.3-.15-1.76-.86-2.03-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.15-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.44-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.38-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.27.5 1.7.64.72.23 1.38.2 1.9.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.18-1.42-.07-.12-.27-.2-.57-.35Z"/>
    </svg>
  );
}

export function CalendarChat({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2"/>
      <path d="M8 2v4M16 2v4M3 10h18"/>
      <circle cx="9" cy="14" r="1"/>
      <circle cx="13" cy="14" r="1"/>
      <circle cx="17" cy="14" r="1"/>
      <path d="M7 20l2.5-.8 1.2 1.2"/>
    </svg>
  );
}

export function Check() {
  return (
    <svg className="mt-1 w-5 h-5 text-emerald-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 0 1 0 1.414l-7.25 7.25a1 1 0 0 1-1.414 0l-3-3a1 1 0 0 1 1.414-1.414l2.293 2.293 6.543-6.543a1 1 0 0 1 1.414 0Z" clipRule="evenodd" />
    </svg>
  );
}

export function MP() {
  return (
    <svg className="w-6 h-6 text-emerald-700" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 5.582 2 10s4.477 8 10 8 10-3.582 10-8-4.477-8-10-8Zm-.5 5.5c1.657 0 3 .895 3 2s-1.343 2-3 2-3-.895-3-2 1.343-2 3-2Zm6.5 6.25c0 1.795-3.134 3.25-7 3.25s-7-1.455-7-3.25c0-1.093 1.138-2.06 2.898-2.637.264.295.581.563.945.794C8.84 13.094 10.36 13.5 12 13.5s3.16-.406 4.157-1.093c.364-.231.681-.499.945-.794 1.76.578 2.898 1.545 2.898 2.637Z"/>
    </svg>
  );
}

export function Shield() {
  return (
    <svg className="w-6 h-6 text-emerald-700" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2 4 5v6c0 5 3.8 9.7 8 11 4.2-1.3 8-6 8-11V5l-8-3Z"/>
    </svg>
  );
}

export function Bell() {
  return (
    <svg className="w-6 h-6 text-emerald-700" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 22a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22Zm6-6V11a6 6 0 1 0-12 0v5l-2 2h18l-2-2Z"/>
    </svg>
  );
}

export function ListIcon() {
  return (
    <svg className="w-6 h-6 text-emerald-700" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4 6h16v2H4V6Zm0 5h16v2H4v-2Zm0 5h10v2H4v-2Z"/>
    </svg>
  );
}

export function Dashboard() {
  return (
    <svg className="w-6 h-6 text-emerald-700" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 3h8v8H3V3Zm10 0h8v5h-8V3ZM3 13h8v8H3v-8Zm10 7h8v-10h-8v10Z"/>
    </svg>
  );
}
