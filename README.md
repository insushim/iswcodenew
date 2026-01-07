# 🚀 CodeMaster Pro

학년별 맞춤형 AI 올인원 코딩 코스웨어

## 📋 프로젝트 개요

CodeMaster Pro는 초등학교 1학년부터 고등학교 3학년까지 체계적인 코딩 교육을 제공하는 올인원 코스웨어입니다.

### 핵심 특징

- **블록코딩 → 텍스트코딩 → 바이브코딩(AI 코딩)** 단계별 진행
- **404개 레슨**의 체계적인 커리큘럼
- **Gemini AI** 기반 맞춤형 힌트 및 코드 생성
- **게이미피케이션** (XP, 레벨, 업적, 상점)
- **2022 개정 교육과정** 정보교과 성취기준 반영

## 🛠️ 기술 스택

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **UI**: Radix UI, Framer Motion
- **Backend**: Firebase (Auth, Firestore, Storage)
- **AI**: Google Gemini API
- **코드 실행**: Piston API (무료)
- **에디터**: Monaco Editor

## 🚀 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.local` 파일을 생성하고 다음 내용을 추가하세요:

```env
# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Gemini API
GEMINI_API_KEY=your_gemini_api_key
```

### 3. 개발 서버 실행

```bash
npm run dev
```

http://localhost:3000 에서 앱을 확인하세요!

### 4. 빌드

```bash
npm run build
```

## 📁 프로젝트 구조

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # 인증 페이지 (로그인, 회원가입)
│   ├── (main)/            # 메인 페이지 (대시보드, 학습 등)
│   └── api/               # API 라우트
├── components/            # React 컴포넌트
│   ├── ui/               # UI 컴포넌트
│   ├── editors/          # 코드 에디터
│   └── layout/           # 레이아웃 컴포넌트
├── contexts/             # React Context
├── lib/                  # 유틸리티 함수
├── hooks/                # 커스텀 훅
├── stores/               # 상태 관리
└── types/                # TypeScript 타입 정의
```

## 📚 주요 기능

### 🎓 학습 시스템
- 5단계 레벨 시스템 (코딩 씨앗 → 코딩 산)
- 학년별 맞춤 커리큘럼
- 진도 추적 및 저장

### 💻 코딩 환경
- **블록 코딩**: 시각적 프로그래밍
- **텍스트 코딩**: Python, JavaScript
- **AI 바이브 코딩**: 자연어로 코드 생성

### 🎮 게이미피케이션
- XP 시스템 및 레벨업
- 코인/젬 보상
- 연속 학습 스트릭
- 업적 시스템
- 아이템 상점

### 🤖 AI 기능
- 맞춤형 힌트 제공
- 코드 설명
- 자연어 → 코드 변환
- 퀴즈 자동 생성

## 🔑 API 키 발급

| API | 발급 URL |
|-----|----------|
| Firebase | https://console.firebase.google.com |
| Gemini API | https://makersuite.google.com/app/apikey |

## 📝 라이선스

MIT License

## 🤝 기여하기

버그 리포트, 기능 제안, PR 환영합니다!
