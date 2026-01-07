import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/contexts/AuthContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CodeMaster Pro - 학년별 맞춤형 AI 코딩 코스웨어',
  description:
    '초등학교 1학년부터 고등학교 3학년까지 체계적인 코딩 교육을 제공하는 올인원 코스웨어. 블록코딩, 텍스트코딩, AI 바이브코딩까지!',
  keywords: [
    '코딩교육',
    '프로그래밍',
    '블록코딩',
    'Python',
    'JavaScript',
    'AI코딩',
    '학생코딩',
    '초등코딩',
    '중등코딩',
    '고등코딩',
  ],
  authors: [{ name: 'CodeMaster Pro Team' }],
  openGraph: {
    title: 'CodeMaster Pro - AI 코딩 코스웨어',
    description: '학년별 맞춤형 AI 올인원 코딩 교육 플랫폼',
    type: 'website',
    locale: 'ko_KR',
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className="dark">
      <body className={`${inter.className} bg-gray-900 text-white antialiased`}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
