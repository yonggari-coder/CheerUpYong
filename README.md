# CheerUpYong - 나 키우기

자기 성장을 게임화한 캐릭터 육성 웹서비스. 개발 로드맵 클리어 + 일상 활동으로 픽셀 아트 캐릭터를 성장시킵니다.

## 주요 기능

- **픽셀 아트 캐릭터** - 10단계 성장 (씨앗 ~ 마스터, Lv.1~100)
- **알고리즘 로드맵** - LeetCode 기반 12카테고리 48항목, 반복 풀이 카운팅
- **백엔드 로드맵** - 인터넷 기초부터 아키텍처까지 10카테고리 46항목
- **GitHub 스캔** - 특정 레포의 커밋 diff를 Gemini AI로 분석하여 로드맵 자동 클리어
- **학습 달력** - 날짜별 알고리즘 풀이 기록
- **커스텀 퀘스트** - 개발/운동/학습/일상 카테고리

## 시작하기

```bash
git clone https://github.com/yonggari-coder/CheerUpYong.git
cd CheerUpYong
npm install
```

### 환경 변수 설정

```bash
cp .env.sample .env.local
```

`.env.local`에 API 키를 입력하세요:

- `GEMINI_API_KEY` - [Google AI Studio](https://aistudio.google.com/apikey)에서 발급
- `GITHUB_TOKEN` - [GitHub Settings > Developer settings > Personal access tokens](https://github.com/settings/tokens)에서 발급

### 실행

```bash
npm run dev
```

http://localhost:3000 에서 확인할 수 있습니다.

## 기술 스택

- Next.js (App Router, TypeScript)
- Tailwind CSS
- Gemini API (커밋 분석)
- GitHub API (커밋 diff 수집)
- LocalStorage (데이터 저장)
