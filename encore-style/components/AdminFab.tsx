'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AdminFab() {
  const pathname = usePathname();
  if (pathname.startsWith('/admin')) return null;
  return (
    <Link href="/admin" aria-label="Admin Panel">
      <div className="admin-fab" title="Admin Panel">👑</div>
    </Link>
  );
}
