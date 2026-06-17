# hubeen.kr

개인 포트폴리오/보안 리서치 아카이브 사이트입니다. 1.0은 GitHub 저장소의 기존 정적 홈페이지를 기준으로 정리했고, 2.0은 Astro + Decap CMS 기반으로 리빌딩한 현재 버전입니다.

- 사이트: https://hubeen.kr
- 저장소: https://github.com/hubeen/hubeen.kr
- 현재 버전: **2.0.0**
- 언어: 한국어

## Version Management

| Version | 상태 | 기준 | 요약 |
| --- | --- | --- | --- |
| 1.0.0 | Legacy | 기존 GitHub 저장소 코드 | Bootstrap/jQuery 기반 단일 정적 포트폴리오 |
| 2.0.0 | Current | 현재 리빌드 코드 | Astro 정적 사이트 + Git 기반 CMS + 콘텐츠 컬렉션 |

버전 정책은 기능 단위로 관리합니다.

- **Major**: 사이트 구조, 콘텐츠 관리 방식, 빌드/배포 방식이 바뀌는 리빌드
- **Minor**: 페이지, 콘텐츠 모델, CMS 필드, 마이그레이션 기능 추가
- **Patch**: 문구, 스타일, 버그 수정, 의존성 보안 패치

## 1.0.0 Legacy Summary

기존 저장소(`https://github.com/hubeen/hubeen.kr`)에서 확인한 초기 홈페이지입니다.

### 기술 구성

- 단일 `index.html` 중심의 정적 사이트
- Bootstrap 기반 레이아웃
- jQuery 기반 동작
- Font Awesome 아이콘
- LESS/CSS 스타일 파일
- GitHub Calendar / GitHub Activity 플러그인
- jQuery RSS 플러그인
- 이미지와 플러그인을 `assets/` 아래에 직접 포함

### 제공 기능

- 프로필 헤더: `SeunghyunMoon`, 학생/개발자 소개
- About Me 섹션
- Activity 목록
- Other Projects 섹션
- Work Experience 섹션
- My GitHub 섹션
  - GitHub contribution graph
  - GitHub activity feed
- Basic Information 섹션
- Skills 섹션
  - Python, Visual Basic .NET, C#, Go, Web Programming
  - Pwnable, Reversing, Forensic, Web Hacking
- Education 섹션
- Languages 섹션
- Latest Blog Posts RSS 섹션
- GitHub 외부 링크

### 1.0 한계

- 모든 콘텐츠가 HTML에 직접 작성되어 이력/프로젝트 관리가 어려움
- 프로젝트/리서치/블로그 글이 구조화된 데이터로 분리되지 않음
- 오래된 Bootstrap/jQuery 플러그인 의존
- 관리자 화면 없음
- 빌드/타입체크/테스트 자동화 없음
- SEO/메타데이터/사이트맵 관리가 제한적

## 2.0.0 Rebuild Summary

2.0은 오래된 템플릿형 홈페이지를 현대적인 보안/리서치 중심 포트폴리오로 다시 만든 버전입니다.

### 핵심 변경

- Astro 6 기반 정적 사이트로 재구성
- 보안/리서치 랩 감성의 다크 UI 적용
- 프로젝트, 리서치, 기존 글, 이력 데이터를 콘텐츠 컬렉션으로 분리
- Decap CMS 관리자 화면 추가: `/admin/`
- GitHub 저장소 기반 콘텐츠 관리 흐름 추가
- VPS 배포와 GitHub OAuth 프록시 운영 문서 추가
- RSS 기반 기존 블로그 글 이관 스크립트 추가
- 테스트, 타입체크, 정적 빌드, npm audit 검증 흐름 추가

### 2.0 페이지 구조

- `/` — 포트폴리오 홈
- `/about/` — 소개와 이력
- `/projects/` — 프로젝트 목록
- `/projects/[slug]/` — 프로젝트 상세
- `/research/` — 보안 리서치 목록
- `/research/[slug]/` — 보안 리서치 상세
- `/archive/` — 기존 블로그 이관 글 목록
- `/archive/[slug]/` — 이관 글 상세
- `/admin/` — Decap CMS 관리자 화면

### 2.0 콘텐츠 관리

- 프로필: `src/data/profile.json`
- 프로젝트: `src/content/projects/*.md`
- 보안 리서치: `src/content/research/*.md`
- 기존 블로그 이관 글: `src/content/posts/*.md`
- 이력: `src/content/career/*.md`
- CMS 설정: `public/admin/config.yml`

### 2.0 운영 기능

- Astro content collection schema로 콘텐츠 필드 검증
- Sitemap 자동 생성
- 한국어 메타데이터와 Open Graph 기본 설정
- 프로젝트/리서치/아카이브 상세 페이지 정적 생성
- GitHub backend 기반 Decap CMS 설정
- `cms-auth.hubeen.kr` OAuth 프록시 연동 전제
- `npm run migrate:rss`로 RSS 글을 Markdown으로 변환

## Rebuild Log

### 2026-06-17 — 2.0.0

- 기존 GitHub 저장소 1.0 코드를 조사해 기능과 한계를 README에 정리
- 기존 정적 템플릿 구조를 Astro 프로젝트로 대체
- 보안/리서치 중심 정보구조 설계
- 콘텐츠 모델 추가: profile, projects, research, posts, career
- Decap CMS 관리자 설정 추가
- VPS 배포 문서 추가: `docs/deployment-vps.md`
- 콘텐츠 이관 문서 추가: `docs/migration.md`
- RSS 이관 스크립트 추가: `scripts/migrate-rss.mjs`
- 콘텐츠 유틸 및 CMS 설정 테스트 추가
- npm audit 취약점 0건 상태로 정리

## Development

```bash
npm install
npm run dev
npm test
npm run build
npm run audit
```

## Migration

기존 블로그 RSS에서 글을 가져오려면 다음 명령을 사용합니다.

```bash
npm run migrate:rss -- https://blog.hubeen.kr/rss
```

결과는 `src/content/posts/`에 Markdown으로 저장되고, 이관 리포트는 `docs/migration-report.json`에 생성됩니다.

## Deployment

VPS 배포와 CMS OAuth 구성은 `docs/deployment-vps.md`를 참고합니다.

필수 전제:

- GitHub 저장소: `hubeen/hubeen.kr`
- 배포 도메인: `https://hubeen.kr`
- CMS OAuth 프록시: `https://cms-auth.hubeen.kr`
- GitHub OAuth App callback: 프록시 구현에 맞춰 `/callback` 설정

## Verification

2.0.0 리빌드 기준 검증 결과:

- `npm test` — 5 tests passed
- `npm run build` — Astro check 0 errors / 0 warnings / 0 hints, 8 pages built
- `npm audit --audit-level=high` — 0 vulnerabilities
