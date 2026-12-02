(() => {
  'use strict';

  // English is the HTML default, including when JavaScript or storage is unavailable.
  const korean = {
    "skip": "본문으로 건너뛰기",
    "nav.projects": "프로젝트",
    "nav.stack": "런타임 구조",
    "nav.start": "시작하기",
    "hero.lead": "임베디드에서 데스크톱까지.\n하나의 C/C++ 코드베이스로.",
    "hero.description": "CRT Dev SDK, CRT-CLI, CRT for VS Code 0.5.0이 공식 출시되었습니다. Linux, Windows, macOS용 C/C++ 앱을 터미널과 VS Code에서 개발하세요.",
    "hero.cta": "개발 시작하기",
    "hero.explore": "프로젝트 살펴보기",
    "hero.note": "공식 0.5.0 출시 · 서명된 SDK·CLI·VSIX 제공",
    "hero.diagram": "각 호스트에 맞게 빌드하는 네이티브 실행 파일",
    "principle.1": "임베디드 Linux 중심",
    "principle.2": "호스트별 네이티브 빌드",
    "principle.3": "Clang / LLVM 기반",
    "principle.4": "오픈 소스 개발",
    "projects.title": "CRT 개발 도구 살펴보기",
    "projects.description": "공식 0.5.0으로 연결되는\n런타임·개발 도구·에디터.",
    "crt.tagline": "앱은 네이티브로.\n플랫폼 차이는 런타임 안으로.",
    "crt.description": "Bionic 호환 C/C++ 런타임과 플랫폼 계층을 제공합니다. 공식 Dev SDK 0.5.0은 C/C++ 개발용 dev 프로필(02-cxx)을 담고 있으며, 컴파일러와 OS SDK는 별도로 준비합니다.",
    "crt.feature1": "Linux·Windows 각 2종, macOS/arm64 SDK",
    "crt.feature2": "각 SDK 파일에 게시자 분리 서명 제공",
    "crt.feature3": "그래픽·미디어·UI·Web SDK는 별도 배포 범위",
    "crt.fingerprint": "배포 서명 공개 키 지문",
    "crt.fingerprintGuide": "공개 키 및 검증 안내 ↗",
    "common.repository": "GitHub 저장소",
    "common.docs": "문서 보기",
    "cli.tagline": "SDK 선택부터 실행까지.\n터미널에서 이어지는 개발.",
    "cli.description": "서명된 CRT-CLI 0.5.0으로 SDK 설치와 프로젝트 생성, 빌드, 테스트, 실행을 연결합니다. 같은 호스트의 Dev SDK 0.5.0과 외부 LLVM 도구를 사용합니다.",
    "cli.feature1": "공개 키와 분리 서명을 이용한 SDK 설치·검증",
    "cli.feature2": "crt.json 프로젝트와 LLVM 직접 빌드",
    "cli.feature3": "Editor API 1로 VS Code 확장과 연동",
    "editor.label": "VS CODE 확장",
    "editor.tagline": "VS Code에서 빌드부터\nclangd 코드 탐색까지.",
    "editor.description": "공식 CRT for VS Code 0.5.0은 crt-cli를 호출해 C/C++ 프로젝트를 빌드·테스트·실행합니다. GitHub에서 서명된 VSIX를 내려받아 설치할 수 있습니다.",
    "editor.feature1": "Build·Test·Run·Doctor 명령과 Problems 진단",
    "editor.feature2": "Project Info로 SDK·대상·필수 도구 확인",
    "editor.feature3": "compile_commands.json 내보내기와 clangd 연동",
    "editor.status": "VSIX 0.5.0 · Linux/x86_64, macOS/arm64, Windows/x64 검증",
    "editor.release": "VSIX 0.5.0 다운로드",
    "architecture.title": "런타임에서 화면까지.\n하나로 연결되는 스택.",
    "architecture.description": "공통 C/C++ 기반 위에 필요한 계층을 쌓습니다. 임베디드 Linux 제품을 위한 코드를 데스크톱에서도 개발하고 실행할 수 있도록 설계했습니다.",
    "architecture.link": "아키텍처와 로드맵",
    "architecture.scope": "Dev SDK 0.5.0의 공개 배포 범위는 C/C++용 dev 프로필(02-cxx)입니다. 위쪽 그래픽·미디어·UI·Web 계층은 이 SDK에 포함되지 않으며, 계층별 구현과 배포 상태는 별도 문서에서 확인할 수 있습니다.",
    "architecture.status": "현재 구현 상태 ↗",
    "architecture.optional": "Web 선택 사항",
    "architecture.footnote": "구조 개요 · 계층별 지원은 호스트와 장치에 따라 다릅니다.",
    "workflow.title": "아이디어에서 첫 실행까지.",
    "workflow.description": "익숙한 터미널에서,\n명시적이고 재현 가능한 흐름으로.",
    "workflow.step1.title": "개발 환경 준비",
    "workflow.step1.description": "호스트에 맞는 CLI·Dev SDK 0.5.0의 서명과 해시를 확인하고, SDK와 외부 LLVM 도구를 준비합니다.",
    "workflow.step2.title": "프로젝트 생성과 빌드",
    "workflow.step2.description": "C/C++ 프로젝트를 만들고 SDK와 도구 경로를 지정해 첫 빌드를 실행합니다.",
    "workflow.step3.title": "테스트하고 실행",
    "workflow.step3.description": "고정된 SDK와 도구 설정으로 빌드·테스트·실행을 반복합니다.",
    "workflow.copy": "명령 복사",
    "workflow.codeNote": "# CLI·Dev SDK 0.5.0 준비 후 · 실제 도구 경로로 변경",
    "workflow.note": "SDK 설치 후의 C++ 예시입니다. macOS는 Xcode 도구 경로를, Windows는 LLVM과 OS SDK 경로를 준비하세요. 호스트별 설치 방법은 첫 프로젝트 가이드를 확인하세요.",
    "workflow.editor.title": "VS Code에 0.5.0 설치하기",
    "workflow.editor.description": "서명을 확인한 VSIX를 설치하고, CLI·Dev SDK 0.5.0을 준비하세요. crt.json이 있는 신뢰하는 폴더에서 crt.cliPath를 CLI 절대 경로로 설정합니다. CLI를 통해 프로젝트의 SDK와 LLVM 도구를 설정한 뒤 CRT 명령으로 빌드·테스트·실행하고, 컴파일 데이터베이스를 내보내 clangd와 연결할 수 있습니다.",
    "workflow.editor.link": "설치 및 clangd 설정 안내",
    "usecases.title": "작은 기기에서,\n더 넓은 가능성으로.",
    "usecases.hmi": "산업용 HMI",
    "usecases.hmiText": "제어 패널과 대시보드 프로토타입",
    "usecases.media": "미디어 & 디스플레이",
    "usecases.mediaText": "스트리밍 클라이언트와 STB·TV 인터페이스",
    "usecases.native": "네이티브 시각화",
    "usecases.nativeText": "GPU 그래픽 실험과 데스크톱 개발 도구",
    "start.title": "다음 네이티브 프로젝트,\n여기서 시작하세요.",
    "start.description": "5개 호스트용 서명된 CLI와 Dev SDK를 선택하세요.\nVS Code 확장은 별도의 VSIX로 제공합니다.",
    "start.linux": "외부 LLVM 21 필요 · arm64 검증: Ubuntu 26.04 / glibc 2.43",
    "start.windows": "외부 LLVM + Windows SDK 필요",
    "start.macos": "macOS 15.0 이상 · Xcode Command Line Tools 필요",
    "start.editor": "VS Code 1.90 이상 · CLI 0.5.0(Editor API 1)과 Dev SDK 필요. Marketplace 대신 GitHub의 VSIX로 설치합니다.",
    "start.editorHosts": "에디터 워크플로 검증: Linux/x86_64 · macOS/arm64 · Windows/x64. Linux/aarch64와 Windows/arm64의 에디터 워크플로는 아직 검증되지 않았습니다.",
    "start.sdk": "Dev SDK 0.5.0 배포 안내",
    "start.workflow": "CLI 0.5.0 첫 프로젝트",
    "start.editorGuide": "VS Code 설치 가이드",
    "start.note": "0.5.0은 공식 배포된 pre-1.0 개발자 소프트웨어입니다. 설치 전에 SDK·CLI·VSIX와 필요한 메타데이터 각각의 해시 및 분리 서명을 신뢰하는 공개 키로 확인하세요. 검증된 호스트·도구 조합은 릴리스 문서에서 확인할 수 있습니다.",
    "start.signing": "공개 키 및 서명 검증 안내",
    "contribute.title": "함께 만드는 네이티브 생태계.",
    "contribute.description": "코드를 살펴보고, 직접 실행하고, 발견한 문제와 아이디어를 나눠주세요.",
    "contribute.link": "GitHub에서 함께하기",
    "footer.archive": "이전 블로그 글",
    "footer.top": "맨 위로 ↑",
  };
  const elements = [...document.querySelectorAll('[data-i18n]')];
  const english = new Map(elements.map(element => [element, element.innerHTML]));
  const languageButtons = document.querySelectorAll('[data-language]');
  const status = document.querySelector('.copy-status');
  let language = 'en';

  function setLanguage(next) {
    if (next !== 'en' && next !== 'ko') return;
    language = next;
    document.documentElement.lang = next;
    elements.forEach(element => {
      if (next === 'en') {
        element.innerHTML = english.get(element);
      } else {
        const text = korean[element.dataset.i18n];
        if (text === undefined) return;
        // Translation values are plain text; only explicit newlines become breaks.
        element.replaceChildren(...text.split('\n').flatMap((line, index) =>
          index === 0 ? [document.createTextNode(line)] : [document.createElement('br'), document.createTextNode(line)]
        ));
      }
    });
    languageButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === next)));
    status.textContent = '';
    try { localStorage.setItem('webos21-language', next); } catch (_) { /* Storage can be disabled. */ }
  }

  let savedLanguage;
  try { savedLanguage = localStorage.getItem('webos21-language'); } catch (_) { /* Use the default. */ }
  if (savedLanguage === 'ko') setLanguage('ko');
  document.querySelector('.language-switch').hidden = false;
  languageButtons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language)));

  const copyButton = document.querySelector('.copy-button');
  if (navigator.clipboard && window.isSecureContext) {
    copyButton.hidden = false;
    copyButton.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(document.querySelector('#workflow-code').textContent);
        status.textContent = language === 'ko' ? '명령을 복사했습니다. /path/to/ 경로를 실제 도구 경로로 바꿔주세요.' : 'Commands copied. Replace /path/to/ with your actual tool paths.';
      } catch (_) {
        status.textContent = language === 'ko' ? '복사할 수 없습니다. 코드 영역의 명령을 선택해 복사해주세요.' : 'Clipboard unavailable. Select and copy the commands from the code block.';
      }
    });
  }
})();
