import type { Metadata } from 'next'
import { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: '플릿매니저',
  description: '차량 관리 및 운영 비용 분석 플랫폼',
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="ko">
      <body className="bg-gray-50 text-gray-900">
        <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-blue-600">플릿매니저</h1>
              <div className="flex gap-4 text-sm">
                <a href="/" className="hover:text-blue-600">대시보드</a>
                <a href="/vehicles" className="hover:text-blue-600">차량</a>
                <a href="/drivers" className="hover:text-blue-600">운전자</a>
                <a href="/costs" className="hover:text-blue-600">비용</a>
                <a href="/maintenance" className="hover:text-blue-600">정비</a>
              </div>
            </div>
          </div>
        </nav>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
      </body>
    </html>
  )
}
