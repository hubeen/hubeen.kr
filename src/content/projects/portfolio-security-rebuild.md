---
title: "Portfolio Security Rebuild"
description: "hubeen.kr을 보안 리서치 중심 포트폴리오와 Git 기반 CMS로 재구성한 프로젝트입니다."
publishedAt: 2026-06-16
role: "Owner / Developer"
stack: ["Astro", "Decap CMS", "TypeScript", "VPS"]
links:
  - label: "Website"
    url: "https://hubeen.kr"
featured: true
status: "active"
---

## 문제

기존 사이트는 오래된 정적 템플릿과 직접 HTML 수정 방식에 가까워 포트폴리오와 리서치 기록을 지속적으로 관리하기 어려웠습니다.

## 해결

Astro의 정적 빌드와 콘텐츠 컬렉션을 사용해 빠른 공개 사이트를 만들고, Decap CMS로 프로젝트와 글을 Git 기반으로 관리할 수 있게 설계했습니다.

## 운영 포인트

- 프로젝트와 리서치는 Markdown으로 보존합니다.
- `/admin`에서 GitHub OAuth 인증 후 편집합니다.
- VPS에는 정적 산출물과 OAuth 프록시를 배포합니다.
