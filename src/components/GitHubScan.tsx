'use client';

import { useState } from 'react';
import { TrackedRepo } from '@/types';

interface GitHubScanProps {
  trackedRepos: TrackedRepo[];
  completedIds: string[];
  onRepoAdd: (fullName: string) => void;
  onRepoRemove: (fullName: string) => void;
  onScanComplete: (ids: string[], dateMap: Record<string, string[]>, repoFullName: string) => void;
}

export default function GitHubScan({
  trackedRepos,
  completedIds,
  onRepoAdd,
  onRepoRemove,
  onScanComplete,
}: GitHubScanProps) {
  const [repoInput, setRepoInput] = useState('');
  const [scanningRepo, setScanningRepo] = useState<string | null>(null);
  const [results, setResults] = useState<{ repo: string; ids: string[]; dateMap: Record<string, string[]> } | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleAdd() {
    const name = repoInput.trim();
    if (!name || !name.includes('/')) return;
    if (trackedRepos.some((r) => r.fullName === name)) return;
    onRepoAdd(name);
    setRepoInput('');
  }

  async function handleScan(repo: TrackedRepo) {
    setScanningRepo(repo.fullName);
    setError(null);
    setResults(null);

    try {
      const res = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ repo: repo.fullName, since: repo.lastScannedAt }),
      });

      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        const newIds = (data.matchedIds as string[]).filter((id) => !completedIds.includes(id));
        setResults({ repo: repo.fullName, ids: newIds, dateMap: data.dateMap || {} });
      }
    } catch {
      setError('스캔 중 오류가 발생했습니다.');
    } finally {
      setScanningRepo(null);
    }
  }

  return (
    <div className="space-y-3">
      {/* Add repo */}
      <div className="flex gap-2">
        <input
          type="text"
          value={repoInput}
          onChange={(e) => setRepoInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          placeholder="owner/repo"
          className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono"
        />
        <button
          onClick={handleAdd}
          disabled={!repoInput.includes('/')}
          className="px-3 py-2 bg-indigo-500 hover:bg-indigo-600 disabled:bg-gray-400 text-white text-sm rounded-lg transition-colors"
        >
          추가
        </button>
      </div>

      {/* Tracked repos */}
      {trackedRepos.length === 0 ? (
        <p className="text-xs text-gray-400 text-center py-2">
          추적할 레포를 추가하세요
        </p>
      ) : (
        <ul className="space-y-2">
          {trackedRepos.map((repo) => (
            <li
              key={repo.fullName}
              className="flex items-center gap-2 p-2.5 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-mono text-gray-800 dark:text-gray-200 truncate">
                  {repo.fullName}
                </p>
                {repo.lastScannedAt && (
                  <p className="text-[10px] text-gray-400">
                    마지막 스캔: {new Date(repo.lastScannedAt).toLocaleDateString('ko-KR')}
                  </p>
                )}
              </div>
              <button
                onClick={() => handleScan(repo)}
                disabled={scanningRepo !== null}
                className="px-3 py-1 bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white text-xs rounded-lg transition-colors whitespace-nowrap"
              >
                {scanningRepo === repo.fullName ? '분석 중...' : '스캔'}
              </button>
              <button
                onClick={() => onRepoRemove(repo.fullName)}
                className="text-gray-400 hover:text-red-500 transition-colors text-sm px-1"
                title="삭제"
              >
                &times;
              </button>
            </li>
          ))}
        </ul>
      )}

      {scanningRepo && (
        <p className="text-xs text-gray-400 animate-pulse">
          {scanningRepo} 커밋을 분석하고 있습니다...
        </p>
      )}

      {error && <p className="text-xs text-red-500">{error}</p>}

      {results && (
        <div>
          {results.ids.length === 0 ? (
            <p className="text-xs text-gray-400">새로 매칭된 항목이 없습니다.</p>
          ) : (
            <div className="space-y-2">
              <p className="text-xs text-green-600 dark:text-green-400">
                {results.ids.length}개 항목이 감지되었습니다!
              </p>
              <button
                onClick={() => {
                  onScanComplete(results.ids, results.dateMap, results.repo);
                  setResults(null);
                }}
                className="w-full py-2 bg-green-500 hover:bg-green-600 text-white text-sm rounded-lg transition-colors"
              >
                {results.ids.length}개 항목 클리어 반영하기
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
