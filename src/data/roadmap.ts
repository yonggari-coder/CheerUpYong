import { RoadmapCategory } from '@/types';

export const BACKEND_ROADMAP: RoadmapCategory[] = [
  {
    id: 'internet',
    name: '인터넷 기초',
    icon: '🌐',
    items: [
      { id: 'internet-how', title: '인터넷 동작 원리', description: 'HTTP, DNS, 도메인 등', xpReward: 30 },
      { id: 'internet-http', title: 'HTTP/HTTPS 이해', description: '메서드, 상태코드, 헤더', xpReward: 40 },
      { id: 'internet-dns', title: 'DNS 동작 원리', xpReward: 30 },
      { id: 'internet-browser', title: '브라우저 동작 원리', xpReward: 30 },
    ],
  },
  {
    id: 'os',
    name: 'OS 기초',
    icon: '🖥️',
    items: [
      { id: 'os-terminal', title: '터미널 사용법', description: 'bash/zsh 기본 명령어', xpReward: 30 },
      { id: 'os-process', title: '프로세스 & 스레드', xpReward: 40 },
      { id: 'os-memory', title: '메모리 관리', xpReward: 40 },
      { id: 'os-io', title: 'I/O 관리', xpReward: 35 },
      { id: 'os-network', title: '네트워크 기초 (TCP/UDP)', xpReward: 40 },
    ],
  },
  {
    id: 'git',
    name: '버전 관리',
    icon: '📦',
    items: [
      { id: 'git-basic', title: 'Git 기초', description: 'add, commit, push, pull', xpReward: 30 },
      { id: 'git-branch', title: '브랜치 전략', description: 'merge, rebase, conflict 해결', xpReward: 40 },
      { id: 'git-github', title: 'GitHub 활용', description: 'PR, Issue, Actions', xpReward: 35 },
    ],
  },
  {
    id: 'language',
    name: '프로그래밍 언어',
    icon: '💻',
    items: [
      { id: 'lang-pick', title: '주력 언어 선택', description: 'Java / Python / Go / JS 등', xpReward: 20 },
      { id: 'lang-syntax', title: '문법 & 자료구조', xpReward: 50 },
      { id: 'lang-oop', title: 'OOP 개념', description: '캡슐화, 상속, 다형성', xpReward: 50 },
      { id: 'lang-fp', title: '함수형 프로그래밍 기초', xpReward: 40 },
      { id: 'lang-async', title: '비동기 프로그래밍', description: 'async/await, 콜백, Promise', xpReward: 50 },
    ],
  },
  {
    id: 'database',
    name: '데이터베이스',
    icon: '🗄️',
    items: [
      { id: 'db-rdb', title: 'RDB 기초', description: 'PostgreSQL / MySQL', xpReward: 50 },
      { id: 'db-sql', title: 'SQL 심화', description: 'JOIN, 서브쿼리, 인덱스', xpReward: 50 },
      { id: 'db-nosql', title: 'NoSQL 이해', description: 'MongoDB, Redis', xpReward: 40 },
      { id: 'db-orm', title: 'ORM 사용', description: 'Prisma / TypeORM / SQLAlchemy', xpReward: 40 },
      { id: 'db-design', title: 'DB 설계 & 정규화', xpReward: 50 },
    ],
  },
  {
    id: 'api',
    name: 'API 설계',
    icon: '🔌',
    items: [
      { id: 'api-rest', title: 'REST API 설계', description: '리소스, CRUD, 상태코드', xpReward: 50 },
      { id: 'api-auth', title: '인증 & 인가', description: 'JWT, OAuth 2.0, 세션', xpReward: 60 },
      { id: 'api-graphql', title: 'GraphQL 기초', xpReward: 40 },
      { id: 'api-websocket', title: 'WebSocket & 실시간 통신', xpReward: 45 },
      { id: 'api-docs', title: 'API 문서화', description: 'Swagger / OpenAPI', xpReward: 30 },
    ],
  },
  {
    id: 'testing',
    name: '테스트',
    icon: '🧪',
    items: [
      { id: 'test-unit', title: '단위 테스트', description: 'Jest / pytest / JUnit', xpReward: 45 },
      { id: 'test-integration', title: '통합 테스트', xpReward: 45 },
      { id: 'test-e2e', title: 'E2E 테스트', description: 'Playwright / Cypress', xpReward: 40 },
      { id: 'test-tdd', title: 'TDD 실습', xpReward: 50 },
    ],
  },
  {
    id: 'infra',
    name: '인프라 & DevOps',
    icon: '☁️',
    items: [
      { id: 'infra-docker', title: 'Docker', description: '이미지, 컨테이너, Compose', xpReward: 60 },
      { id: 'infra-cicd', title: 'CI/CD 파이프라인', description: 'GitHub Actions / Jenkins', xpReward: 55 },
      { id: 'infra-cloud', title: '클라우드 기초', description: 'AWS / GCP 핵심 서비스', xpReward: 55 },
      { id: 'infra-k8s', title: 'Kubernetes 기초', xpReward: 60 },
      { id: 'infra-nginx', title: '웹서버 & 리버스 프록시', description: 'Nginx / Caddy', xpReward: 40 },
    ],
  },
  {
    id: 'security',
    name: '보안',
    icon: '🔒',
    items: [
      { id: 'sec-owasp', title: 'OWASP Top 10', xpReward: 45 },
      { id: 'sec-cors', title: 'CORS 이해', xpReward: 30 },
      { id: 'sec-hash', title: '해싱 & 암호화', description: 'bcrypt, SSL/TLS', xpReward: 45 },
      { id: 'sec-env', title: '환경변수 & 시크릿 관리', xpReward: 30 },
    ],
  },
  {
    id: 'architecture',
    name: '아키텍처',
    icon: '🏛️',
    items: [
      { id: 'arch-pattern', title: '디자인 패턴', description: 'GoF 핵심 패턴', xpReward: 60 },
      { id: 'arch-clean', title: '클린 아키텍처', xpReward: 55 },
      { id: 'arch-msa', title: '마이크로서비스 기초', xpReward: 60 },
      { id: 'arch-mq', title: '메시지 큐', description: 'RabbitMQ / Kafka', xpReward: 50 },
      { id: 'arch-cache', title: '캐싱 전략', description: 'Redis, CDN, HTTP 캐시', xpReward: 50 },
      { id: 'arch-scale', title: '확장성 설계', description: '로드밸런싱, 샤딩', xpReward: 55 },
    ],
  },
];
