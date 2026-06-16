# VPS 배포 및 CMS 인증 운영 가이드

## 1. 빌드/배포 개요

1. GitHub 저장소 `hubeen/hubeen.kr`에 변경 사항을 push합니다.
2. VPS에서 저장소를 pull합니다.
3. `npm ci && npm run build`를 실행합니다.
4. `dist/`를 웹 서버 루트로 동기화합니다.
5. Nginx/Caddy가 `https://hubeen.kr`을 `dist/`에 연결합니다.

## 2. Decap CMS GitHub OAuth 프록시

Decap CMS의 GitHub backend는 브라우저에서 GitHub OAuth를 완료할 프록시가 필요합니다. VPS에는 별도 경량 OAuth 프록시를 `https://cms-auth.hubeen.kr`로 배포합니다.

필수 환경 변수 예시:

```bash
OAUTH_CLIENT_ID=github_oauth_app_client_id
OAUTH_CLIENT_SECRET=github_oauth_app_client_secret
ORIGIN=https://hubeen.kr
```

GitHub OAuth App callback URL은 프록시 구현에 맞춰 `https://cms-auth.hubeen.kr/callback`으로 설정합니다.

## 3. Nginx 예시

```nginx
server {
  server_name hubeen.kr www.hubeen.kr;
  root /var/www/hubeen.kr/dist;
  index index.html;

  location / {
    try_files $uri $uri/ =404;
  }
}
```

## 4. 운영 체크리스트

- `npm run build` 성공 여부 확인
- `https://hubeen.kr/admin/` 접근 확인
- GitHub OAuth 로그인 확인
- CMS에서 테스트 글 생성 후 GitHub commit 생성 확인
- SSL 인증서 자동 갱신 확인
