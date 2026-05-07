interface IconProps {
  name: string;
  size?: number;
  stroke?: number;
  className?: string;
}

export default function Icon({ name, size = 20, stroke = 1.5, className = "" }: IconProps) {
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none" as const,
    stroke: "currentColor",
    strokeWidth: stroke,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
  };

  switch (name) {
    case "arrow-right":
      return <svg {...props}><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
    case "arrow-up-right":
      return <svg {...props}><path d="M7 17 17 7M8 7h9v9"/></svg>;
    case "globe":
      return <svg {...props}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>;
    case "layout":
      return <svg {...props}><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>;
    case "shop":
      return <svg {...props}><path d="M3 9h18l-1.4 10a2 2 0 0 1-2 1.7H6.4A2 2 0 0 1 4.4 19L3 9Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/></svg>;
    case "building":
      return <svg {...props}><rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M9 8h2M13 8h2M9 12h2M13 12h2M9 16h2M13 16h2"/></svg>;
    case "code":
      return <svg {...props}><path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/></svg>;
    case "workflow":
      return <svg {...props}><rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><rect x="9" y="11" width="6" height="2" rx="1"/><path d="M6 9v3h3M18 15v-3h-3"/></svg>;
    case "cart":
      return <svg {...props}><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M3 4h2l2.4 11.4a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.5L21 8H6"/></svg>;
    case "plug":
      return <svg {...props}><path d="M9 2v4M15 2v4M7 6h10v5a5 5 0 0 1-10 0V6ZM12 16v6"/></svg>;
    case "chat":
      return <svg {...props}><path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-5.4A8 8 0 1 1 21 12Z"/></svg>;
    case "hammer":
      return <svg {...props}><path d="m12 12-7 7-2-2 7-7M14 6l4 4M11 9l6-6 4 4-6 6-4-4Z"/></svg>;
    case "rocket":
      return <svg {...props}><path d="M5 19c2-6 7-11 13-13-2 6-7 11-13 13ZM9 15l-3 3M5 19c-2 1-3 3-3 3s2-1 3-3"/><circle cx="14.5" cy="9.5" r="1.5"/></svg>;
    case "plus":
      return <svg {...props}><path d="M12 5v14M5 12h14"/></svg>;
    case "minus":
      return <svg {...props}><path d="M5 12h14"/></svg>;
    case "wa":
      return <svg {...props}><path d="M21 12a9 9 0 0 1-13.6 7.7L3 21l1.4-4.3A9 9 0 1 1 21 12Z"/><path d="M9 9c0 4 2 6 6 6l1.5-1.5-2-1-1 .8c-1.2-.4-2-1.2-2.4-2.4l.8-1-1-2L9 9Z"/></svg>;
    case "check":
      return <svg {...props}><path d="m5 12 4 4 10-10"/></svg>;
    case "spark":
      return <svg {...props}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l3 3M15 15l3 3M6 18l3-3M15 9l3-3"/></svg>;
    case "calendar":
      return <svg {...props}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>;
    default:
      return null;
  }
}
