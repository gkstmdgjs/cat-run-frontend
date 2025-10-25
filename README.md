# 🐱 Cat Run 게임

🎮 **게임 URL**: https://cat-run.seunghoney.com/

## 📖 프로젝트 소개

Cat Run은 웹 기반의 재미있는 고양이 달리기 게임입니다! 🏃‍♂️ Canvas API와 TypeScript로 개발된 브라우저 게임으로, 실시간 소켓 통신을 지원합니다.

## 🛠️ 기술 스택

- **Frontend Framework**: Vanilla TypeScript
- **Build Tool**: Vite ⚡
- **Styling**: Sass/SCSS 🎨
- **Real-time Communication**: STOMP.js + SockJS 🔌
- **Canvas Rendering**: HTML5 Canvas API 🎯

## 📁 프로젝트 구조

```
cat-run-front-dev/
├── 📄 index.html
├── 📦 package.json
├── ⚙️ vite.config.ts
├── 🔧 tsconfig.json
└── 📂 src/
    ├── 🎮 game/          # 게임 엔진 및 컴포넌트
    │   ├── engine.ts     # 메인 게임 엔진
    │   ├── components/   # 게임 컴포넌트들
    │   └── draw/         # 렌더링 관련 모듈
    ├── 🎨 assets/        # 게임 리소스
    │   ├── imgs/         # 이미지 파일
    │   ├── scss/         # 스타일시트
    │   └── fonts/        # 폰트 파일
    ├── 📊 constants/     # 상수 정의
    ├── 🔗 shared/        # 공유 모듈
    └── 🚀 main.ts        # 엔트리 포인트
```

## 🚀 시작하기

### 설치

```bash
# npm을 사용하는 경우
npm install

# yarn을 사용하는 경우
yarn install
```

### 개발 서버 실행

```bash
# 개발 환경
npm run dev
# 또는
yarn dev

# 프로덕션 환경
npm run prod
# 또는
yarn prod
```

### 빌드

```bash
npm run build
# 또는
yarn build
```

### 미리보기

```bash
npm run preview
# 또는
yarn preview
```

## 🎯 주요 기능

- 🐱 귀여운 고양이 캐릭터
- 🏃 부드러운 애니메이션
- 🌐 실시간 멀티플레이어 지원
- 📱 반응형 디자인
- 🎮 직관적인 게임 조작
---

## 👨‍💻 개발자 정보

- **이름**: 한승헌
- **닉네임**: Honey
- **직업**: Full Stack Developer
- **이메일**: sh725473@gmail.com
- **GitHub**: [gkstmdgjs](https://github.com/gkstmdgjs)