---
title: "Web Attack Surface Notes"
description: "웹 애플리케이션 공격면을 정리하고 재현 가능한 체크리스트로 바꾸는 리서치 노트입니다."
publishedAt: 2026-05-20
tags: ["web", "checklist", "research"]
featured: true
area: "web"
difficulty: "intermediate"
---

## 개요

공개 웹 서비스의 입력 지점, 인증 경계, 파일 업로드, 외부 연동을 빠르게 분류하기 위한 노트입니다.

## 관찰 기준

1. 권한이 바뀌는 지점
2. 사용자 입력이 저장되거나 렌더링되는 지점
3. 외부 시스템으로 전달되는 지점

각 항목은 재현 단계와 영향도를 함께 기록해야 이후 프로젝트 포트폴리오에서도 검증 가능한 성과로 남습니다.
