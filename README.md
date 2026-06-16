# hubeen.kr 리뉴얼

Astro 기반 정적 포트폴리오 사이트입니다. 보안 리서치, 프로젝트, 기존 블로그 글, 이력 데이터를 Git 기반 CMS(Decap CMS)로 관리합니다.

## 개발

```bash
npm install
npm run dev
npm test
npm run build
```

## 주요 경로

- `/` — 포트폴리오 홈
- `/about/` — 소개와 이력
- `/projects/` — 프로젝트 목록
- `/research/` — 보안 리서치 목록
- `/archive/` — 기존 블로그 이관 글
- `/admin/` — Decap CMS 관리자 화면

## 콘텐츠 관리

- 프로필: `src/data/profile.json`
- 프로젝트: `src/content/projects/*.md`
- 리서치: `src/content/research/*.md`
- 기존 글: `src/content/posts/*.md`
- 이력: `src/content/career/*.md`

CMS 설정은 `public/admin/config.yml`에 있습니다. VPS 운영 시 `https://cms-auth.hubeen.kr`에 GitHub OAuth 프록시를 연결해야 합니다.
