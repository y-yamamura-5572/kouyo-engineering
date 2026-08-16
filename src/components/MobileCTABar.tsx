import Link from 'next/link'
import { MessageCircle } from 'lucide-react'
import { SITE } from '@/lib/site'

export default function MobileCTABar() {
  return (
    <>
      {/* 固定バーの高さ分のスペーサー */}
      <div className="h-14 md:hidden" aria-hidden="true" />
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden">
        <Link
          href={SITE.lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 h-14 bg-green-500 text-white font-bold text-lg shadow-[0_-4px_12px_rgba(0,0,0,0.15)]"
        >
          <MessageCircle size={22} />
          LINEで話を聞く
        </Link>
      </div>
    </>
  )
}
