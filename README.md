# MapleStory Union Calculator

메이플스토리 캐릭터를 NEXON Open API에서 불러와 성장의 비약 사용 후 레벨과 유니온 상승량을 계산하는 웹 도구입니다.

## 다운로드

https://github.com/ssaldapam/union_calc/archive/refs/heads/main.zip

## API 키 발급

1. [NEXON Open API](https://openapi.nexon.com/ko/)에 넥슨 ID로 로그인합니다.
2. **내 애플리케이션 → 애플리케이션 등록하기**를 선택합니다.
3. 게임으로 **메이플스토리**를 선택하고 애플리케이션 정보를 입력합니다.
   - 로컬에서 개발·테스트할 때는 **개발 단계**를 선택하고 서비스명을 입력합니다.
   - 공개 서비스로 운영할 때는 **서비스 단계**를 선택하고 서비스명, 개발 환경, URL, 소개 등 요청된 정보를 입력합니다.
4. 이용 약관에 동의하고 등록합니다. 등록이 완료되면 API Key가 발급됩니다.
5. **내 애플리케이션 → 애플리케이션 목록 → 애플리케이션 상세**에서 발급된 키를 확인합니다.

자세한 내용은 넥슨의 [사전 준비 가이드](https://openapi.nexon.com/ko/guide/prepare-in-advance/)를 참고하세요.

## 로컬 설정

프로젝트 폴더에서 `config.example.js`를 복사해 `config.js`를 만들고, 발급받은 키를 입력합니다.

```sh
cp config.example.js config.js
```

`config.js`의 `apiKey` 값을 발급받은 키로 바꾼 다음 `index.html`을 실행합니다. Windows에서는 파일 탐색기에서 `config.example.js`를 복사하고 이름을 `config.js`로 바꿔도 됩니다.

## API 키 보안

`config.js`는 `.gitignore`에 등록되어 있으므로 GitHub에 커밋하지 마세요. 공개 GitHub Pages 등 브라우저에서 실행되는 사이트에 키를 포함하면 방문자가 개발자 도구나 네트워크 요청에서 키를 확인할 수 있습니다. 공개 배포 시에는 키를 서버에 보관하고 서버를 통해 API를 호출하는 구성이 필요합니다.
