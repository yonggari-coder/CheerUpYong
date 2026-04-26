# CheerUpYong - 나 키우기 🌱

> 자기 성장을 게임화한 캐릭터 육성 웹서비스. **개발 로드맵을 클리어하면 픽셀아트 캐릭터가 자란다**는 컨셉으로, 학습 동기 부여를 시각적으로 풀어낸 개인 프로젝트입니다.

## ✨ 한눈에 보는 특징

- 🎮 **픽셀아트 캐릭터 10단계 성장** (씨앗 → 마스터, Lv.1~100)
- 🤖 **AI 기반 자동 클리어** — 지정한 GitHub repo의 커밋 diff를 **Gemini로 분석**해 로드맵 항목을 자동 체크
- 🗺 **두 종류 로드맵 내장**
  - 알고리즘: LeetCode 기반 12카테고리 / 48항목 (반복 풀이 카운팅)
  - 백엔드: 인터넷 기초 → 아키텍처 10카테고리 / 46항목
- 📅 **학습 달력** — 날짜별 알고리즘 풀이 기록 시각화
- ✏️ **커스텀 퀘스트** — 개발/운동/학습/일상 4 카테고리

## 🛠 기술 스택

| 영역 | 사용 기술 |
|---|---|
| Framework | Next.js 16 (App Router), TypeScript |
| UI | Tailwind CSS v4, 자체 픽셀아트 컴포넌트 |
| AI | Google Gemini API (커밋 diff 분석) |
| 외부 연동 | GitHub REST API (커밋·diff 수집) |
| 저장소 | LocalStorage (서버 비의존, 클라이언트 사이드 영속화) |

## 🧩 아키텍처 메모

```
src/
├── app/
│   ├── api/scan/route.ts      # GitHub diff 수집 → Gemini 호출 진입점
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Character.tsx          # 단계별 픽셀 렌더링
│   ├── ExpBar.tsx, LevelBadge.tsx
│   ├── GitHubScan.tsx         # AI 자동 클리어 UI
│   ├── QuestForm.tsx, QuestList.tsx
│   ├── Roadmap.tsx
│   └── StudyCalendar.tsx
├── data/
│   ├── algorithm-roadmap.ts   # 12카테고리 / 48항목 메타
│   └── roadmap.ts             # 백엔드 로드맵
├── lib/
│   ├── experience.ts          # 레벨/경험치 계산
│   └── storage.ts             # LocalStorage 래퍼
└── types/index.ts
```

- **서버는 한 줄도 띄우지 않음**: `/api/scan`만 Next.js API route로 쓰고, 나머지 상태는 LocalStorage. 비용 0으로 운영 가능.
- **AI 호출 책임을 한 곳에**: 외부 API(Gemini, GitHub)는 `src/app/api/scan/route.ts`에 격리.

## 🚀 시작하기

```bash
git clone https://github.com/yonggari-coder/CheerUpYong.git
cd CheerUpYong
npm install
cp .env.sample .env.local
# .env.local 에 키 입력
npm run dev
```

| 환경 변수 | 발급 위치 |
|---|---|
| `GEMINI_API_KEY` | [Google AI Studio](https://aistudio.google.com/apikey) |
| `GITHUB_TOKEN` | [GitHub Settings → Developer settings → PAT](https://github.com/settings/tokens) |

http://localhost:3000

## 💭 프로젝트를 만들며 배운 것

- **AI를 "기능"으로 쓸 때의 책임**: 외부 LLM 응답을 신뢰하기 전에 어떤 형식으로 받을지 미리 정해두는 것이 중요했습니다. 프롬프트로 JSON 스키마를 강제하고, 파싱 실패 시 폴백을 두는 식으로 처리했습니다.
- **상태를 어디에 둘 것인가**: 처음에는 DB부터 떠올렸지만, "혼자 쓰는 도구"라는 컨셉상 LocalStorage로 충분했습니다. 과한 인프라부터 깔지 않는 선택을 연습했습니다.
- **로드맵 데이터를 코드로 두는 이유**: `src/data/*.ts`로 관리해서 git 히스토리에 학습 진로의 변화를 그대로 남기고 싶었습니다.
