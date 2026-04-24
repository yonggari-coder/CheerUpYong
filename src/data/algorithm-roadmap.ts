import { RoadmapCategory } from '@/types';

export const ALGORITHM_ROADMAP: RoadmapCategory[] = [
  {
    id: 'array-string',
    name: '배열 & 문자열',
    icon: '📊',
    items: [
      { id: 'algo-array-basic', title: '배열 순회 & 조작', description: 'prefix sum, rotate 등', xpReward: 25 },
      { id: 'algo-two-pointer', title: '투 포인터', description: 'two sum, container with water', xpReward: 35 },
      { id: 'algo-sliding-window', title: '슬라이딩 윈도우', description: 'max subarray, min window substring', xpReward: 40 },
      { id: 'algo-string-manip', title: '문자열 처리', description: 'palindrome, anagram, KMP', xpReward: 30 },
      { id: 'algo-interval', title: '구간(Interval) 문제', description: 'merge intervals, meeting rooms', xpReward: 35 },
    ],
  },
  {
    id: 'hash-set',
    name: '해시 & 집합',
    icon: '#️⃣',
    items: [
      { id: 'algo-hashmap', title: '해시맵 활용', description: 'frequency count, grouping', xpReward: 25 },
      { id: 'algo-hashset', title: '해시셋 활용', description: 'duplicate detection, intersection', xpReward: 25 },
      { id: 'algo-design-hash', title: '해시 구조 설계', description: 'LRU Cache, LFU Cache', xpReward: 45 },
    ],
  },
  {
    id: 'sorting-searching',
    name: '정렬 & 탐색',
    icon: '🔍',
    items: [
      { id: 'algo-sort-basic', title: '기본 정렬', description: 'bubble, selection, insertion', xpReward: 25 },
      { id: 'algo-sort-advanced', title: '고급 정렬', description: 'merge sort, quick sort, heap sort', xpReward: 35 },
      { id: 'algo-binary-search', title: '이진 탐색', description: 'search in rotated array, find peak', xpReward: 35 },
      { id: 'algo-binary-search-adv', title: '이진 탐색 응용', description: 'parametric search, lower/upper bound', xpReward: 40 },
    ],
  },
  {
    id: 'stack-queue',
    name: '스택 & 큐',
    icon: '📚',
    items: [
      { id: 'algo-stack', title: '스택 활용', description: 'valid parentheses, calculator', xpReward: 30 },
      { id: 'algo-monotonic-stack', title: '단조 스택', description: 'next greater element, daily temperatures', xpReward: 40 },
      { id: 'algo-queue', title: '큐 & 데크', description: 'sliding window max, BFS 기초', xpReward: 30 },
      { id: 'algo-priority-queue', title: '우선순위 큐 (힙)', description: 'top K, median finder', xpReward: 40 },
    ],
  },
  {
    id: 'linked-list',
    name: '연결 리스트',
    icon: '🔗',
    items: [
      { id: 'algo-ll-basic', title: '연결 리스트 기초', description: 'reverse, merge, cycle detection', xpReward: 30 },
      { id: 'algo-ll-advanced', title: '연결 리스트 심화', description: 'flatten, copy with random pointer', xpReward: 40 },
    ],
  },
  {
    id: 'tree',
    name: '트리',
    icon: '🌲',
    items: [
      { id: 'algo-tree-traversal', title: '트리 순회', description: 'inorder, preorder, postorder, level order', xpReward: 30 },
      { id: 'algo-bst', title: '이진 탐색 트리 (BST)', description: 'validate BST, kth smallest', xpReward: 35 },
      { id: 'algo-tree-construct', title: '트리 구성 & 변환', description: 'serialize, construct from traversal', xpReward: 40 },
      { id: 'algo-tree-path', title: '트리 경로 문제', description: 'max path sum, LCA', xpReward: 40 },
      { id: 'algo-trie', title: '트라이 (Trie)', description: 'prefix tree, word search', xpReward: 40 },
    ],
  },
  {
    id: 'graph',
    name: '그래프',
    icon: '🕸️',
    items: [
      { id: 'algo-bfs', title: 'BFS', description: 'shortest path, level order, 미로탐색', xpReward: 35 },
      { id: 'algo-dfs', title: 'DFS', description: 'connected components, island 문제', xpReward: 35 },
      { id: 'algo-topological', title: '위상 정렬', description: 'course schedule, task ordering', xpReward: 40 },
      { id: 'algo-dijkstra', title: '다익스트라', description: 'shortest path with weights', xpReward: 45 },
      { id: 'algo-union-find', title: '유니온 파인드', description: 'disjoint set, redundant connection', xpReward: 40 },
      { id: 'algo-mst', title: '최소 신장 트리', description: 'Kruskal, Prim', xpReward: 40 },
    ],
  },
  {
    id: 'dp',
    name: '다이나믹 프로그래밍',
    icon: '🧩',
    items: [
      { id: 'algo-dp-1d', title: '1D DP', description: 'climbing stairs, house robber, fibonacci', xpReward: 35 },
      { id: 'algo-dp-2d', title: '2D DP', description: 'unique paths, edit distance, LCS', xpReward: 45 },
      { id: 'algo-dp-knapsack', title: '배낭 문제', description: '0/1 knapsack, coin change', xpReward: 45 },
      { id: 'algo-dp-string', title: '문자열 DP', description: 'palindrome partitioning, regex matching', xpReward: 45 },
      { id: 'algo-dp-tree', title: '트리 DP', description: 'rob houses on tree, diameter', xpReward: 45 },
    ],
  },
  {
    id: 'greedy',
    name: '그리디',
    icon: '💰',
    items: [
      { id: 'algo-greedy-basic', title: '그리디 기초', description: 'activity selection, jump game', xpReward: 30 },
      { id: 'algo-greedy-interval', title: '구간 그리디', description: 'non-overlapping intervals, min arrows', xpReward: 35 },
      { id: 'algo-greedy-advanced', title: '그리디 심화', description: 'task scheduler, gas station', xpReward: 40 },
    ],
  },
  {
    id: 'backtracking',
    name: '백트래킹',
    icon: '🔄',
    items: [
      { id: 'algo-backtrack-combo', title: '조합 & 순열', description: 'combinations, permutations, subsets', xpReward: 35 },
      { id: 'algo-backtrack-board', title: '보드 탐색', description: 'N-Queens, Sudoku solver, word search', xpReward: 45 },
      { id: 'algo-backtrack-partition', title: '분할 문제', description: 'palindrome partitioning, IP addresses', xpReward: 40 },
    ],
  },
  {
    id: 'bit-math',
    name: '비트 연산 & 수학',
    icon: '🔢',
    items: [
      { id: 'algo-bit', title: '비트 조작', description: 'single number, counting bits, XOR tricks', xpReward: 30 },
      { id: 'algo-math', title: '수학 문제', description: 'GCD, prime, power of two, modular arithmetic', xpReward: 30 },
    ],
  },
  {
    id: 'advanced',
    name: '고급 알고리즘',
    icon: '🏆',
    items: [
      { id: 'algo-segment-tree', title: '세그먼트 트리', description: 'range query, range update', xpReward: 50 },
      { id: 'algo-binary-indexed', title: '펜윅 트리 (BIT)', description: 'prefix sum update', xpReward: 50 },
      { id: 'algo-string-adv', title: '고급 문자열', description: 'Rabin-Karp, Z-algorithm, suffix array', xpReward: 50 },
      { id: 'algo-geometry', title: '기하 알고리즘', description: 'convex hull, line sweep', xpReward: 45 },
    ],
  },
];
