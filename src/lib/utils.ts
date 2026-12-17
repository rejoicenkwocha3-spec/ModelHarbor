export const cn = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(' ');
export const siteUrl = () => process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
export const isAdmin = (email?: string | null) => !!email && (process.env.ADMIN_EMAILS || '').toLowerCase().split(',').map((s) => s.trim()).includes(email.toLowerCase());
