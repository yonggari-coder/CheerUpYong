import { NextRequest, NextResponse } from 'next/server';
import { BACKEND_ROADMAP } from '@/data/roadmap';
import { ALGORITHM_ROADMAP } from '@/data/algorithm-roadmap';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

interface GitHubCommit {
  sha: string;
  commit: { message: string; author?: { date?: string } };
}

interface GitHubCommitDetail {
  sha: string;
  commit: { message: string; author?: { date?: string } };
  files?: { filename: string; patch?: string }[];
}

async function fetchGitHub(url: string) {
  const headers: Record<string, string> = {
    'Accept': 'application/vnd.github.v3+json',
    'User-Agent': 'CheerUpYong',
  };
  if (GITHUB_TOKEN) {
    headers['Authorization'] = `Bearer ${GITHUB_TOKEN}`;
  }
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);
  return res.json();
}

// 모든 로드맵 항목을 합쳐서 프롬프트용 목록 생성
function buildRoadmapList() {
  const all = [...BACKEND_ROADMAP, ...ALGORITHM_ROADMAP];
  return all.flatMap((cat) =>
    cat.items.map((item) => `- ${item.id}: ${item.title}${item.description ? ` (${item.description})` : ''}`)
  ).join('\n');
}

function getAllValidIds(): string[] {
  return [...BACKEND_ROADMAP, ...ALGORITHM_ROADMAP].flatMap((c) => c.items.map((i) => i.id));
}

export async function POST(req: NextRequest) {
  try {
    const { repo, since } = await req.json() as { repo: string; since?: string };
    if (!repo) {
      return NextResponse.json({ error: 'repo 필요 (owner/repo 형식)' }, { status: 400 });
    }

    // 1. Fetch commits
    let commitsUrl = `https://api.github.com/repos/${repo}/commits?per_page=10`;
    if (since) {
      commitsUrl += `&since=${since}`;
    }

    const commits: GitHubCommit[] = await fetchGitHub(commitsUrl);

    if (commits.length === 0) {
      return NextResponse.json({ matchedIds: [], dateMap: {} });
    }

    // 2. Get diffs with dates
    const commitData: { date: string; diff: string }[] = [];

    for (const commit of commits.slice(0, 8)) {
      try {
        const detail: GitHubCommitDetail = await fetchGitHub(
          `https://api.github.com/repos/${repo}/commits/${commit.sha}`
        );

        const date = (detail.commit.author?.date || '').slice(0, 10); // YYYY-MM-DD
        const files = (detail.files || [])
          .slice(0, 5)
          .map((f) => {
            const patch = f.patch ? f.patch.slice(0, 300) : '';
            return `${f.filename}\n${patch}`;
          })
          .join('\n');

        commitData.push({
          date,
          diff: `[${date}] ${commit.commit.message}\n${files}`,
        });
      } catch {
        // skip
      }
    }

    if (commitData.length === 0) {
      return NextResponse.json({ matchedIds: [], dateMap: {} });
    }

    // 3. Build prompt
    const roadmapList = buildRoadmapList();

    const prompt = `다음은 GitHub 레포 "${repo}"의 최근 커밋 diff입니다. 각 커밋 앞에 [날짜]가 있습니다:

---
${commitData.map((c) => c.diff).join('\n---\n')}
---

다음은 개발 로드맵 + 알고리즘 항목입니다:
${roadmapList}

커밋 내용을 분석해서, 이 사용자가 실제로 사용/학습한 항목을 날짜별로 분류해주세요.
응답 형식 (JSON만):
{"2026-04-20": ["algo-dp-1d", "algo-bfs"], "2026-04-21": ["algo-binary-search"]}
해당하는 항목이 없으면 빈 객체 {} 를 응답하세요.
JSON만 응답하고, 다른 텍스트는 포함하지 마세요.`;

    const geminiRes = await fetch(GEMINI_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    });

    if (!geminiRes.ok) {
      const errText = await geminiRes.text();
      return NextResponse.json({ error: `Gemini API error: ${errText}` }, { status: 500 });
    }

    const geminiData = await geminiRes.json();
    const text = geminiData.candidates?.[0]?.content?.parts?.[0]?.text || '{}';

    // Parse JSON
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    const dateMap: Record<string, string[]> = jsonMatch ? JSON.parse(jsonMatch[0]) : {};

    // Validate IDs
    const validIds = getAllValidIds();
    const cleanDateMap: Record<string, string[]> = {};
    const allMatchedIds: string[] = [];

    for (const [date, ids] of Object.entries(dateMap)) {
      const filtered = ids.filter((id) => validIds.includes(id));
      if (filtered.length > 0) {
        cleanDateMap[date] = filtered;
        allMatchedIds.push(...filtered);
      }
    }

    // Deduplicate matchedIds
    const uniqueIds = [...new Set(allMatchedIds)];

    return NextResponse.json({ matchedIds: uniqueIds, dateMap: cleanDateMap });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
