/** Small inline icons. Decorative unless given a title. */
type P = { size?: number };
const s = (size = 22) => ({ width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true });

export const HomeIcon = ({ size }: P) => (<svg {...s(size)}><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></svg>);
export const GridIcon = ({ size }: P) => (<svg {...s(size)}><rect x="3" y="3" width="7.5" height="7.5" rx="2" /><rect x="13.5" y="3" width="7.5" height="7.5" rx="2" /><rect x="3" y="13.5" width="7.5" height="7.5" rx="2" /><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" /></svg>);
export const TrophyIcon = ({ size }: P) => (<svg {...s(size)}><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z" /><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" /></svg>);
export const UserIcon = ({ size }: P) => (<svg {...s(size)}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>);
export const ClockIcon = ({ size }: P) => (<svg {...s(size)}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>);
export const ArrowIcon = ({ size }: P) => (<svg {...s(size)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
export const CheckIcon = ({ size }: P) => (<svg {...s(size)}><path d="m5 12 5 5 9-10" /></svg>);
