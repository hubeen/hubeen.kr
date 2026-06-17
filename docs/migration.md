# 기존 콘텐츠 전체 이관 계획

## 대상

- `blog.hubeen.kr` RSS feed
- 공개 글 상세 페이지
- 원본 URL, 제목, 발행일, 태그, 본문, 이미지 링크

## 절차

1. RSS에서 글 목록을 수집합니다.
2. 각 글의 본문 HTML을 가져옵니다.
3. Markdown으로 변환합니다.
4. `src/content/posts`에 저장합니다.
5. 누락 이미지/깨진 링크/본문 추출 실패를 리포트합니다.

## 검수 기준

- 글 수가 RSS 항목 수와 일치해야 합니다.
- 각 Markdown 파일은 `title`, `description`, `publishedAt`, `tags`, `originalUrl`을 포함해야 합니다.
- 원본 URL은 반드시 보존합니다.
- 자동 변환이 깨진 글은 수동 보정 목록에 남깁니다.
