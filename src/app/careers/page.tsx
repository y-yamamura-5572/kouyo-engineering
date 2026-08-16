'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'
import {
  MessageCircle,
  ChevronDown,
  CalendarDays,
  Banknote,
  GraduationCap,
} from 'lucide-react'
import { SITE } from '@/lib/site'

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
}

const chapterVideos = [
  { src: '/hero-road.mp4', caption: '作業管理' },
  { src: '/hero-plant.mp4', caption: '施工管理' },
  { src: '/hero-addon.mp4', caption: '現場の空気' },
]

const daySchedule = [
  { time: '08:30', label: '朝礼', detail: '現場で当日の作業内容と安全事項を確認します。' },
  { time: '09:00', label: '現場管理', detail: '作業指示、進捗・品質の確認、写真記録を行います。' },
  { time: '12:00', label: '休憩', detail: 'しっかり1時間休みます。' },
  { time: '13:00', label: '確認・事務', detail: '午後の進捗確認、書類作成や材料の手配をします。' },
  { time: '17:00', label: '翌日の段取り', detail: '17:00〜17:30に整理して、現場から直帰します。' },
]

const workFacts = [
  '休日は土日祝。年間休日120日以上',
  '社用車（または自家用車）で直行直帰',
  '超過勤務は全額支給',
  '現場は近畿・中部が中心。出張は相談のうえ決定',
  '出張時も2週に1回は帰宅できます',
]

const requirements: { label: string; value: string[] }[] = [
  { label: '募集職種', value: ['施工管理（電気工事等）'] },
  { label: '雇用形態', value: ['正社員（期間契約社員も同時募集。給与条件は正社員と同じ）'] },
  {
    label: '給与',
    value: [
      '経験者：月給 30万円〜40万円（経験・資格・現在の給与を考慮）',
      '未経験者：応相談',
    ],
  },
  { label: '賞与', value: ['昨年実績 3.8〜3.9か月分', '業績が好調の場合は別途報奨金あり'] },
  { label: '試用期間', value: ['3ヶ月'] },
  { label: '勤務時間', value: ['8:30〜17:30'] },
  { label: '休日', value: ['土日祝、年間休日120日以上'] },
  {
    label: '勤務地',
    value: [
      `${SITE.address}（会社）`,
      '基本は現場に常駐。社用車（または自家用車）で直行直帰',
    ],
  },
  {
    label: '福利厚生',
    value: [
      '社会保険完備、退職金制度、定期健康診断',
      'スマートフォン・タブレット支給',
      '資格取得支援（費用は会社負担）',
    ],
  },
  { label: '手当', value: ['交通費、資格、出張、住宅、家族の各手当あり'] },
  { label: '応募資格', value: ['普通自動車運転免許（第1種）', '学歴不問・未経験可'] },
  {
    label: '歓迎資格',
    value: [
      '電気工事施工管理技士、電気工事士、消防設備士、電気通信工事施工管理技士',
      '※資格がなくても大丈夫。取得支援制度があります',
    ],
  },
  { label: '応募方法', value: ['LINEからご連絡ください（ニックネーム可）'] },
]

const selectionSteps = [
  { step: '01', label: 'LINEで連絡', detail: 'ニックネームでの質問だけでも大丈夫です。' },
  { step: '02', label: '面接', detail: '日程はLINEで調整します。' },
  { step: '03', label: '内定', detail: '結果は速やかにお知らせします。' },
  { step: '04', label: '入社', detail: '入社日は相談のうえ決定します。' },
]

const faqs = [
  {
    q: '未経験でも本当に大丈夫ですか？',
    a: 'はい。先輩社員がしっかりサポートしますし、資格取得の費用は会社が負担します。未経験から施工管理として成長した社員がいます。',
  },
  {
    q: '学歴は関係ありますか？',
    a: '学歴は不問です。やる気とコミュニケーションを大切にしています。',
  },
  {
    q: '資格取得支援について教えてください。',
    a: '電気工事士や施工管理技士などの受験費用・講習費用を会社が負担します。資格を取れば資格手当も付きます。',
  },
  {
    q: 'どんな資格が役立ちますか？',
    a: '電気工事施工管理技士、電気工事士、消防設備士、電気通信工事施工管理技士などです。入社後の取得で問題ありません。',
  },
  {
    q: '車は必要ですか？',
    a: '普通自動車運転免許（第1種）は必須です。現場へは社用車（または自家用車）で直行直帰します。',
  },
  {
    q: '手当にはどんなものがありますか？',
    a: '交通費、資格、出張、住宅、家族の各手当があります。超過勤務は全額支給です。',
  },
  {
    q: '残業は多いですか？',
    a: '勤務時間は8:30〜17:30です。超過が発生した場合は全額支給します。',
  },
  {
    q: '出張はありますか？',
    a: '現場は近畿・中部が中心です。出張は相談のうえ決めており、出張中も2週に1回は帰宅できます。',
  },
]

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <button
        className="w-full flex items-center justify-between gap-4 p-5 text-left"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="font-semibold text-slate-900">{q}</span>
        <ChevronDown
          size={20}
          className={`shrink-0 text-emerald-600 transition-transform duration-300 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && (
        <p className="px-5 pb-5 text-slate-600 leading-relaxed">{a}</p>
      )}
    </div>
  )
}

export default function CareersPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* 1. Job hero */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeIn}>
            <p className="text-emerald-600 font-semibold mb-3">採用情報</p>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              施工管理
            </h1>
            <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto mb-10 leading-relaxed">
              道路やプラントの防災設備を支える電気工事の現場を、計画から記録まで動かす仕事です。
              未経験の方も安心してください。先輩社員がしっかりサポートします。
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                <CalendarDays className="w-8 h-8 text-emerald-600 mx-auto mb-3" />
                <p className="text-2xl font-bold text-slate-900">年休120日</p>
                <p className="text-sm text-slate-500 mt-1">土日祝休み</p>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                <Banknote className="w-8 h-8 text-emerald-600 mx-auto mb-3" />
                <p className="text-2xl font-bold text-slate-900">月給30〜40万</p>
                <p className="text-sm text-slate-500 mt-1">経験者／未経験は応相談</p>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                <GraduationCap className="w-8 h-8 text-emerald-600 mx-auto mb-3" />
                <p className="text-2xl font-bold text-slate-900">資格支援</p>
                <p className="text-sm text-slate-500 mt-1">費用は会社負担</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Chapter film */}
      <section className="bg-slate-900 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 {...fadeIn} className="text-2xl md:text-3xl font-bold text-white text-center mb-10">
            現場の空気を見てください
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {chapterVideos.map((video) => (
              <motion.figure key={video.src} {...fadeIn} className="group">
                <div className="rounded-2xl overflow-hidden aspect-video bg-slate-800">
                  <video
                    src={video.src}
                    muted
                    loop
                    playsInline
                    autoPlay
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="text-slate-300 text-sm mt-3 text-center">
                  {video.caption}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 仕事内容 */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn}>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-10">
              仕事内容
            </h2>
            <div className="prose-slate max-w-none space-y-5 text-lg text-slate-700 leading-relaxed">
              <p>
                担当いただくのは、電気工事等の施工管理です。工事の計画を立て、材料を発注し、
                協力業者と調整しながら現場を進め、品質と安全を記録に残す。
                案件の始まりから終わりまでを動かす、現場の司令塔のような役割です。
              </p>
              <p>
                現場は道路・トンネルの非常用設備やプラントの電気設備が中心で、公共工事が多く安定しています。
                最初は先輩社員と一緒に現場に入り、写真記録や書類づくりから少しずつ覚えていけば大丈夫です。
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
              {['計画', '調達・調整', '施工', '記録'].map((beat, i) => (
                <div
                  key={beat}
                  className="bg-slate-50 rounded-xl border border-slate-200 p-5 text-center"
                >
                  <p className="text-emerald-600 font-bold text-sm mb-1">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <p className="font-semibold text-slate-900">{beat}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. 一日の流れ */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 {...fadeIn} className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-12">
            一日の流れ
          </motion.h2>
          <div className="space-y-0">
            {daySchedule.map((item, i) => (
              <motion.div key={item.time} {...fadeIn} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-20 shrink-0 bg-emerald-500 text-white font-bold rounded-full py-1.5 text-center text-sm">
                    {item.time}
                  </div>
                  {i < daySchedule.length - 1 && (
                    <div className="w-px flex-1 bg-slate-300 my-2" />
                  )}
                </div>
                <div className="pb-8">
                  <h3 className="font-bold text-slate-900 mb-1">{item.label}</h3>
                  <p className="text-slate-600">{item.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 働き方の事実 */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 {...fadeIn} className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-12">
            働き方の事実
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {workFacts.map((fact) => (
              <motion.div
                key={fact}
                {...fadeIn}
                className="flex items-center gap-3 bg-slate-50 rounded-xl border border-slate-200 p-5"
              >
                <div className="w-2 h-2 bg-emerald-500 rounded-full shrink-0" />
                <p className="text-slate-800">{fact}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. 募集要項（明るい表） */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 {...fadeIn} className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-12">
            募集要項
          </motion.h2>
          <motion.div
            {...fadeIn}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
          >
            <dl>
              {requirements.map((row, i) => (
                <div
                  key={row.label}
                  className={`grid grid-cols-1 sm:grid-cols-[10rem_1fr] gap-1 sm:gap-6 px-6 py-5 ${
                    i > 0 ? 'border-t border-slate-200' : ''
                  }`}
                >
                  <dt className="font-bold text-slate-900">{row.label}</dt>
                  <dd className="text-slate-700 space-y-1">
                    {row.value.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </section>

      {/* 7. 選考フロー */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 {...fadeIn} className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-12">
            選考フロー
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            {selectionSteps.map((item) => (
              <motion.div
                key={item.step}
                {...fadeIn}
                className="bg-slate-50 rounded-xl border border-slate-200 p-6 text-center"
              >
                <p className="text-emerald-600 font-bold text-sm mb-2">
                  STEP {item.step}
                </p>
                <h3 className="font-bold text-slate-900 mb-2">{item.label}</h3>
                <p className="text-sm text-slate-600">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 {...fadeIn} className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-12">
            よくある質問
          </motion.h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <FaqItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. 応募CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeIn}
            className="bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-3xl shadow-xl text-white p-8 md:p-12 text-center"
          >
            <h2 className="text-3xl font-bold mb-4">まずはLINEで話を聞いてみる</h2>
            <p className="text-lg mb-8 text-emerald-50">
              ニックネームでの質問だけでも大丈夫です。お気軽にどうぞ。
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href={SITE.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-emerald-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-emerald-50 transition-colors duration-300 shadow-lg"
              >
                <MessageCircle size={22} />
                LINEできいてみる
              </Link>
              <Link
                href="/contact"
                className="text-emerald-50 underline underline-offset-4 hover:text-white transition-colors duration-300"
              >
                その他のお問い合わせ
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
