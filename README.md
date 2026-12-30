# claude_one

Claude 프로젝트진행

## 시작하기

Node.js 22.13 이상(또는 24)이 필요합니다.

```bash
npm ci
npx playwright install chromium
npm run dev
```

Claude Code 클라우드 세션에는 브라우저가 이미 설치되어 있으므로 두 번째 명령은 건너뜁니다.

## 검사

```bash
npm run check
```

포맷, 린트, 타입 검사, 단위 테스트, 빌드, 브라우저 테스트를 차례로 실행하고 하나라도 실패하면 멈춥니다. 포맷은 `npm run format`으로 고칩니다.

GitHub Actions가 모든 PR과 `main`, `claude/**` 브랜치 푸시에서 같은 검사를 실행합니다. Claude Code가 작업을 마칠 때도 훅이 이 검사를 실행합니다.

## 버전 고정

- `typescript`는 `typescript-eslint`가 7을 지원할 때까지 6.0.x로 유지합니다.
- `@playwright/test`는 클라우드 세션에 설치된 브라우저와 맞추기 위해 1.63.0으로 고정합니다.
