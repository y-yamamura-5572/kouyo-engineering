import { Metadata } from 'next'

export const metadata: Metadata = {
  title: "施工管理の採用 | 向洋エンジニアリング（神戸・電気工事）",
  description: "向洋エンジニアリング株式会社の採用情報。未経験歓迎、年間休日120日以上、資格取得支援あり。神戸の電気施工管理として一緒に働きませんか？応募・相談はLINEで。",
  keywords: "神戸,電気施工管理,年休120日,未経験,資格支援,施工管理,採用,求人,兵庫",
  robots: {
    index: true,
    follow: true,
  },
}

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}