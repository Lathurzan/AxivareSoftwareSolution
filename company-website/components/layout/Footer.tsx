import Link from 'next/link';
import { Layers } from 'lucide-react';
import { Container } from '@/components/ui/Container';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950 py-16 text-slate-400 text-sm">
      <Container className="space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-white">
              <div className="h-8 w-8 rounded-lg bg-brand-600 flex items-center justify-center text-white">
                <Layers className="h-4 w-4" />
              </div>
              <span>AXIVARE</span>
            </Link>
            <p className="text-slate-400 max-w-sm">
              Enterprise Software Engineering, Cloud Infrastructure Architecture & AI Platform Systems.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider">Solutions</h4>
            <ul className="space-y-2">
              <li><Link href="/services/custom-software" className="hover:text-brand-400 transition-colors">Custom Software</Link></li>
              <li><Link href="/services/cloud-architecture" className="hover:text-brand-400 transition-colors">Cloud Architecture</Link></li>
              <li><Link href="/services/ai-solutions" className="hover:text-brand-400 transition-colors">AI & ML Systems</Link></li>
              <li><Link href="/services/security-auditing" className="hover:text-brand-400 transition-colors">Cybersecurity</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="hover:text-brand-400 transition-colors">About Us</Link></li>
              <li><Link href="/projects" className="hover:text-brand-400 transition-colors">Projects</Link></li>
              <li><Link href="/blog" className="hover:text-brand-400 transition-colors">Blog</Link></li>
              <li><Link href="/careers" className="hover:text-brand-400 transition-colors">Careers</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider">Legal</h4>
            <ul className="space-y-2">
              <li><Link href="/privacy" className="hover:text-brand-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-brand-400 transition-colors">Terms of Service</Link></li>
              <li><Link href="/contact" className="hover:text-brand-400 transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Axivare Software Solution. All rights reserved.</p>
          <p>Built with Next.js 15 Enterprise Architecture.</p>
        </div>
      </Container>
    </footer>
  );
}
