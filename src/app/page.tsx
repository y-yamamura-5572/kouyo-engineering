'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  ArrowRight,
  MessageCircle,
  CalendarDays,
  Award,
  Users,
  ExternalLink,
} from 'lucide-react'
import dynamic from 'next/dynamic'
import { SITE } from '@/lib/site'

const VideoBackground = dynamic(() => import('@/components/SwitchingVideoBackground'), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
      <div className="absolute inset-0 bg-slate-900/60" />
    </div>
  )
})

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
}

const whyItems = [
  {
    icon: CalendarDays,
    no: '01',
    title: '年間休日120日以上',
    description: '土日祝休み。しっかり休んで、しっかり働く。',
  },
  {
    icon: Award,
    no: '02',
    title: '資格取得支援・手当',
    description: '受験費用は会社負担。資格を取れば手当も付きます。',
  },
  {
    icon: Users,
    no: '03',
    title: '未経験からできる',
    description: '先輩社員がサポート。写真記録や書類づくりから始められます。',
  },
]

const workBeats = [
  { no: '01', title: '計画', description: '工程表をつくり、工事の段取りを組み立てます。' },
  { no: '02', title: '調達・調整', description: '材料を発注し、協力業者と日程や役割を調整します。' },
  { no: '03', title: '施工', description: '現場で品質・安全を確認しながら工事を進めます。' },
  { no: '04', title: '記録', description: '写真と書類で工事を記録し、次の現場につなげます。' },
]

export default function Home() {
  return (
    <div className="bg-white">
      {/* 1. Hero / Atmosphere */}
      <section className="relative h-[100svh] flex items-center justify-center text-white overflow-hidden">
        <VideoBackground />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="block">社会と共に、未来を創造する</span>
              <span className="block text-emerald-400 whitespace-nowrap text-[clamp(1rem,5vw,2.25rem)] mt-4">
                ～向洋エンジニアリング株式会社～
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-10 text-slate-100">
              <span className="inline-block">未経験歓迎</span>
              <span className="inline-block"><span className="mx-2">・</span>年間休日120日</span>
              <br className="sm:hidden" />
              <span className="inline-block"><span className="mx-2 hidden sm:inline">・</span>資格取得支援</span>
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/careers"
                className="w-full sm:w-auto bg-emerald-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-emerald-600 transition-colors duration-300 flex items-center justify-center shadow-lg"
              >
                採用情報を見る
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link
                href={SITE.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-green-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-green-600 transition-colors duration-300 flex items-center justify-center shadow-lg"
              >
                <MessageCircle className="mr-2" size={20} />
                LINEで話を聞く
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Identity */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeIn}>
            <p className="text-2xl md:text-3xl font-bold text-slate-900 leading-relaxed mb-12">
              関西・中部の道路とプラントで、
              <br className="hidden md:block" />
              防災設備の電気工事をしている会社です。
            </p>
            <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
              <div>
                <p className="text-3xl md:text-4xl font-bold text-emerald-600">2002</p>
                <p className="text-sm text-slate-500 mt-1">設立</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-bold text-emerald-600">4業種</p>
                <p className="text-sm text-slate-500 mt-1">建設業許可</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-bold text-emerald-600">120日</p>
                <p className="text-sm text-slate-500 mt-1">年間休日</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Why 3 */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.p {...fadeIn} className="text-center text-lg text-slate-600 mb-14">
            私たちが選ばれる理由
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {whyItems.map((item) => (
              <motion.div
                key={item.no}
                {...fadeIn}
                className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm"
              >
                <p className="text-emerald-600 font-bold text-sm mb-4">{item.no}</p>
                <item.icon className="w-10 h-10 text-emerald-600 mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-slate-900">{item.title}</h3>
                <p className="text-slate-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Work in 4 beats */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">施工管理の仕事</h2>
            <p className="text-slate-300">現場を計画から記録まで動かす、4つのステップ。</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {workBeats.map((beat) => (
              <motion.div
                key={beat.no}
                {...fadeIn}
                className="bg-slate-800/60 rounded-2xl border border-slate-700 p-6"
              >
                <p className="text-emerald-400 font-bold text-sm mb-3">{beat.no}</p>
                <h3 className="text-xl font-bold mb-2">{beat.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{beat.description}</p>
              </motion.div>
            ))}
          </div>
          <motion.div {...fadeIn} className="text-center">
            <Link
              href="/careers"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-8 py-3 rounded-full transition-colors duration-300 shadow-lg"
            >
              仕事内容をくわしく見る
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 5. People + Film */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              先輩社員からのメッセージ
            </h2>
            <p className="text-lg text-slate-600">実際に働く先輩の声をお聞きください</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeIn}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-slate-900 p-2 aspect-[9/16] max-w-sm mx-auto">
                <iframe
                  className="w-full h-full rounded-xl"
                  src="https://www.youtube.com/embed/rOGTAqbKKAk"
                  title="先輩社員インタビュー"
                  style={{ border: 'none' }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </motion.div>

            <motion.div {...fadeIn}>
              <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
                <div className="flex items-start space-x-6">
                  <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-xl shrink-0">
                    S
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-900 mb-2 text-xl">
                      2017年入社　S　男性30代
                    </h4>
                    <p className="text-slate-600 leading-relaxed text-lg">
                      &ldquo;成果に応じた報酬が得られるので、がんばった分だけやりがいを感じられます。私は資格取得を目指して勉強中ですが、社長や仲間のサポートがあるので成長しやすいですよ。実務と学びが直結しており、結果が出ればさらに評価されるからモチベーションも高まります。&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. Company strip */}
      <section className="py-14 bg-slate-50 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} className="text-center space-y-3">
            <p className="text-xl font-bold text-slate-900">{SITE.name}</p>
            <p className="text-slate-600">{SITE.address}</p>
            <p className="text-sm text-slate-500">
              建設業許可：電気工事業・管工事業・電気通信工事業・消防施設工事業
            </p>
            <Link
              href={SITE.corporateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-800 font-medium transition-colors duration-300"
            >
              <ExternalLink size={16} />
              メイン企業ホームページ（kouyo-eng.com）
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 7. CTA band */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeIn}
            className="bg-gradient-to-r from-green-500 to-green-400 rounded-3xl p-8 md:p-12 shadow-xl text-white text-center"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              LINEで気軽にきいてみる
            </h2>
            <p className="text-green-50 mb-8">
              ニックネームでの質問だけでも大丈夫。応募もこちらからどうぞ。
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href={SITE.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-green-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-colors duration-300 shadow-lg"
              >
                <MessageCircle size={22} />
                LINEで話を聞く
              </Link>
              <Link
                href="/careers"
                className="text-green-50 underline underline-offset-4 hover:text-white transition-colors duration-300"
              >
                採用情報を見る
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
