
import Link from 'next/link';
import {
  BookOpen,
  LogOut,
  Newspaper,
  LayoutDashboard,
  Image as ImageIcon,
  GraduationCap,
  ClipboardCheck,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';

const navLinks = [
  {
    href: '/admin/dashboard',
    label: 'แดชบอร์ด',
    icon: LayoutDashboard,
  },
  {
    href: '/admin/dashboard/course-management',
    label: 'จัดการหลักสูตร',
    icon: GraduationCap,
  },
  {
    href: '/admin/dashboard/test-management',
    label: 'จัดการแบบทดสอบ',
    icon: ClipboardCheck,
  },
  {
    href: '/admin/dashboard/knowledge-library',
    label: 'จัดการคลังความรู้',
    icon: BookOpen,
  },
  { href: '/admin/dashboard/new-updates', label: 'จัดการข่าวสารใหม่', icon: Newspaper },
  { href: '/admin/dashboard/image-management', label: 'จัดการรูปภาพ', icon: ImageIcon },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full bg-muted/50">
      <aside className="hidden w-64 flex-col border-r bg-background p-4 sm:flex">
        <div className="mb-8">
          <Logo />
        </div>
        <nav className="flex flex-col gap-2">
          {navLinks.map((link) => (
            <Button
              key={link.href}
              variant="ghost"
              className="justify-start"
              asChild
            >
              <Link href={link.href}>
                <link.icon className="mr-2 h-4 w-4" />
                {link.label}
              </Link>
            </Button>
          ))}
        </nav>
        <div className="mt-auto">
          <Button variant="outline" className="w-full justify-start" asChild>
            <Link href="/">
              <LogOut className="mr-2 h-4 w-4" />
              ออกจากระบบ
            </Link>
          </Button>
        </div>
      </aside>
      <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
    </div>
  );
}
