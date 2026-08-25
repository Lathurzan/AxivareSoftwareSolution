import type { Metadata } from 'next';
import '../styles/globals.css';
import { ThemeProvider } from '@/providers/theme-provider';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminHeader } from '@/components/admin/AdminHeader';

export const metadata: Metadata = {
  title: 'Axivare Admin Executive Portal',
  description: 'Enterprise Analytics, Developed Websites, Income Tracking, and Inquiries Management.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100 min-h-screen flex antialiased transition-colors duration-200">
        <ThemeProvider>
          {/* Admin Sidebar */}
          <AdminSidebar className="hidden md:flex" />

          {/* Main Content View */}
          <div className="flex-1 flex flex-col min-w-0 min-h-screen">
            <AdminHeader />
            <main className="p-6 sm:p-8 flex-1 overflow-y-auto max-w-7xl mx-auto w-full">
              {children}
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
