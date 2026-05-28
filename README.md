# 토픽 월드컵 (Topic Worldcup)

코미디 빅리그 *사망토론*과 *이상형 월드컵*에서 영감을 받은,
주제 토론 + 토너먼트 선택 웹사이트.

오늘의 카테고리: **우정**.

## 바로 실행

설치할 것 없습니다. `index.html`을 더블클릭하세요.
GitHub Pages에 그대로 올려도 동작합니다.

## 구성

- **토론** — 우정에 관한 사망토론 한 가지. 찬반 의견 + 가상 실시간 투표 + 반전.
- **우정 월드컵** — 32명의 친구 후보 중 8 / 16 / 32강 토너먼트.
  매번 무작위 셔플, 1대1 매치, 우승자 화면.

각 선택지는 일부러 *모호하고 병맛*입니다. 정답이 없는 게 포인트.

## 우정에 대하여

- 우정은 **합의된 거리**다. 너무 가까우면 다치고, 너무 멀면 의미가 없다.
- 가족처럼 책임지지 않아도 되고, 연인처럼 약속하지 않아도 된다.
  그래서 우정은 **매번 새로 협상**해야 한다.
- 이 사이트의 두 카테고리는 그 협상을 강제로 꺼내보는 장치다.

## 파일 구조

```
index.html              # 진입점 (해시 라우팅 SPA)
assets/styles.css       # 스타일 (Pretendard + 모던 미니멀)
assets/topics.js        # 32개 우정 토픽 + 토론 데이터
assets/app.js           # 라우팅 + 뷰 + 토너먼트 로직
```

## 기술 스택

- HTML / CSS / Vanilla JS (의존성 없음, 빌드 없음)
- Pretendard (jsDelivr CDN)
- 해시 기반 SPA 라우팅 (`#/`, `#/debate`, `#/worldcup`, `#/worldcup/play?size=16`)

## GitHub Pages 배포

레포 Settings → Pages → Source: `main` 브랜치, `/ (root)` 폴더 선택.
1~2분 뒤 `https://<user>.github.io/topic-worldcup/`에서 동작합니다.
