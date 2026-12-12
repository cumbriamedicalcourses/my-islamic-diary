const base = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, 'aria-hidden': true };
export const CalendarIcon = () => (<svg {...base}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></svg>);
export const BookIcon = () => (<svg {...base}><path d="M12 6c-2-1.5-5-2-8-1.5v14c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-14c-3-.5-6 0-8 1.5z" /><path d="M12 6v14" /></svg>);
export const ChartIcon = () => (<svg {...base}><path d="M4 19V9M10 19V5M16 19v-7M22 19H2" /></svg>);
export const CheckIcon = ({ color = 'currentColor' }) => (<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>);
export const ResetIcon = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 12a8 8 0 1 0 3-6.2" /><path d="M4 4v5h5" /></svg>);
export const StarMark = ({ size = 40 }) => (<svg width={size} height={size} viewBox="0 0 100 100" fill="none" stroke="#E7C873" strokeWidth="6" aria-hidden="true"><rect x="22" y="22" width="56" height="56" /><rect x="22" y="22" width="56" height="56" transform="rotate(45 50 50)" /></svg>);
