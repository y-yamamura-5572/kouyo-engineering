import type { Metadata } from 'next'
import Link from 'next/link'
import {
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  ArrowRight,
} from 'lucide-react'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'お問い合わせ | 向洋エンジニアリング（神戸・電気工事）',
  description:
    '向洋エンジニアリング株式会社へのお問い合わせ。採用のご相談はLINEが便利です。電話・メールでも受け付けています。',
  robots: { index: true, follow: true },
}

export default function ContactPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">お問い合わせ</h1>
          <p className="text-slate-300">
            採用のご相談はLINEが早くて確実です。お電話・メールでも受け付けています。
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        {/* LINE 主CTA */}
        <div className="bg-gradient-to-r from-green-500 to-green-400 rounded-2xl p-8 md:p-10 shadow-xl text-white text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            LINEで話を聞いてみる
          </h2>
          <p className="text-green-50 mb-6">
            求人への応募・質問はこちらから。ニックネームでの相談も大丈夫です。
          </p>
          <Link
            href={SITE.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-green-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-colors duration-300 shadow-lg"
          >
            <MessageCircle size={22} />
            LINEで相談する
          </Link>
        </div>

        {/* 電話・メール・地図 */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <h2 className="text-xl font-bold text-slate-900 mb-6">
            電話・メール・所在地
          </h2>
          <div className="space-y-4">
            <a
              href={`tel:${SITE.tel}`}
              className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/50 transition-colors duration-300"
            >
              <Phone size={20} className="text-emerald-600 shrink-0" />
              <div>
                <p className="text-slate-900 font-semibold">{SITE.tel}</p>
                <p className="text-sm text-slate-500">受付時間 8:30〜17:30（土日祝除く）</p>
              </div>
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/50 transition-colors duration-300"
            >
              <Mail size={20} className="text-emerald-600 shrink-0" />
              <p className="text-slate-900 font-semibold break-all">{SITE.email}</p>
            </a>
            <Link
              href={SITE.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/50 transition-colors duration-300"
            >
              <MapPin size={20} className="text-emerald-600 shrink-0" />
              <div>
                <p className="text-slate-900 font-semibold">{SITE.address}</p>
                <p className="text-sm text-slate-500">Googleマップで開く</p>
              </div>
            </Link>
          </div>
        </div>

        {/* 現行HPリンク */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <h2 className="text-xl font-bold text-slate-900 mb-3">
            会社概要・協力会社の方へ
          </h2>
          <p className="text-slate-600 mb-4">
            会社概要や協力会社に関するご案内は、メイン企業ホームページをご覧ください。
          </p>
          <Link
            href={SITE.corporateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-emerald-700 font-semibold hover:text-emerald-800 transition-colors duration-300"
          >
            <ExternalLink size={18} />
            kouyo-eng.com（メイン企業ホームページ）
          </Link>
        </div>

        {/* 採用への導線 */}
        <div className="text-center">
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-full font-semibold transition-colors duration-300 shadow-lg"
          >
            採用情報を見る
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  )
}
