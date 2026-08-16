import Link from 'next/link'
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react'
import { SITE, NAVIGATION } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-emerald-400">
              向洋エンジニアリング
            </h3>
            <p className="text-slate-300 mb-6">社会と共に、未来を創造する</p>
            <nav className="flex flex-wrap gap-x-6 gap-y-2 mb-6">
              {NAVIGATION.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-slate-300 hover:text-emerald-400 transition-colors duration-300"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
            <p className="text-sm text-slate-400 leading-relaxed">
              建設業許可：電気工事業・管工事業・電気通信工事業・消防施設工事業
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-white">お問い合わせ</h4>
            <div className="space-y-4">
              <Link
                href={SITE.corporateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center p-3 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-emerald-500/50 hover:bg-slate-700/50 transition-all duration-300"
              >
                <ExternalLink size={18} className="mr-3 text-emerald-400 shrink-0" />
                <span className="text-slate-300 hover:text-emerald-400 transition-colors duration-300">
                  メイン企業ホームページ
                </span>
              </Link>
              <Link
                href={SITE.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center p-3 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-emerald-500/50 hover:bg-slate-700/50 transition-all duration-300"
              >
                <MapPin size={18} className="mr-3 text-emerald-400 shrink-0" />
                <span className="text-slate-300 hover:text-emerald-400 transition-colors duration-300">
                  {SITE.address}
                </span>
              </Link>
              <a
                href={`tel:${SITE.tel}`}
                className="flex items-center p-3 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-emerald-500/50 transition-all duration-300"
              >
                <Phone size={18} className="mr-3 text-emerald-400 shrink-0" />
                <span className="text-slate-300">{SITE.tel}</span>
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center p-3 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-emerald-500/50 transition-all duration-300"
              >
                <Mail size={18} className="mr-3 text-emerald-400 shrink-0" />
                <span className="text-slate-300 break-all">{SITE.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-12 pt-8 text-center">
          <p className="text-slate-400">
            &copy; 2026 向洋エンジニアリング. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
