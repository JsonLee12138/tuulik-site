import type { SiteCopy } from "./types";

export const ko: SiteCopy = {
  locale: "ko",
  localeLabel: "한국어",
  localeShortLabel: "한국어",
  htmlLang: "ko",
  meta: {
    homeTitle: "Tuulik — 조용한 이메일, 내 PC 안의 프라이빗 AI",
    homeDescription:
      "Gmail, Outlook, iCloud, 네이버 메일, IMAP을 지원하는 무료 오픈소스 데스크톱 이메일 클라이언트. 중요한 메일만 알려주고 요약·번역·답장 초안까지 AI가 돕습니다. 메일은 내 컴퓨터에만 저장됩니다.",
    downloadTitle: "Tuulik 다운로드 — macOS, Windows & Linux 데스크톱",
    downloadDescription:
      "macOS(Apple Silicon / Intel), Windows, Linux용 Tuulik 데스크톱 설치 파일과 SHA-256 체크섬. 모바일 앱(iOS / Android)은 준비 중입니다.",
    changelogTitle: "변경 기록 — Tuulik 릴리스 노트",
    changelogDescription: "GitHub Releases와 동기화된 Tuulik 데스크톱 업데이트 기록.",
    privacyTitle: "개인정보처리방침 — Tuulik",
    privacyDescription:
      "Tuulik 개인정보처리방침 및 Google API Services User Data Policy(Limited Use) 준수 안내. 로컬 우선 저장, OS 키체인 암호화, 메일 중계 서버 없음, 끌 수 있는 오류 진단.",
    termsTitle: "이용약관 — Tuulik",
    termsDescription: "Tuulik 데스크톱 이메일 클라이언트의 오픈소스 라이선스(GPL-3.0) 및 이용약관.",
    keywords:
      "Tuulik, AI 이메일 클라이언트, 로컬 AI 메일, 프라이버시 이메일, 이메일 번역, Gmail 데스크톱, Outlook 클라이언트, 네이버 메일 클라이언트, 무료 이메일 앱, Mac 메일, 오픈소스",
    ogImageAlt: "Tuulik — 조용한 이메일, 내 PC 안의 프라이빗 AI",
    applicationSubCategory: "이메일 및 생산성 클라이언트",
    alternateNames: ["tuulik", "Tuulik Mail", "风铃"],
    featureList: [
      "3단계 알림(즉시·요약·조용히 보관)과 한 번의 클릭으로 로컬 학습",
      "외국어 메일 요약, 대조 번역 및 편집 가능한 답장 초안",
      "일괄 정리·보관·삭제 전 반드시 사용자 확인 카드 표시",
      "Gmail, Outlook, iCloud, 네이버 메일, Fastmail, 모든 IMAP 직접 연결",
      "무료 오픈소스 데스크톱 앱, 내장 로컬 AI 및 OS 키체인 암호화",
    ],
  },
  nav: {
    logoAlt: "Tuulik 로고",
    home: "홈",
    features: "기능",
    safety: "개인정보",
    download: "다운로드",
    changelog: "변경 기록",
    privacy: "개인정보",
    installCta: "다운로드",
    languageLabel: "언어",
    themeToDark: "다크 모드로 전환",
    themeToLight: "라이트 모드로 전환",
    menu: "메뉴 열기/닫기",
  },
  hero: {
    headline: "조용한 이메일, 내 PC 안의 프라이빗 AI.",
    subcopy:
      "Gmail, Outlook, 네이버 메일, iCloud를 하나의 차분한 데스크톱 앱에 모으세요. 중요한 메일과 잡음을 구분하고, 요약·번역·답장 초안까지 도와줍니다. 보관과 삭제는 항상 당신의 확인을 거칩니다. 앱과 로컬 AI는 무료이며 메일은 컴퓨터 밖으로 나가지 않습니다.",
  },
  smartDownload: {
    defaultLabel: "Tuulik 다운로드",
    forOsLabel: {
      macos: "macOS용 다운로드",
      windows: "Windows용 다운로드",
      linux: "Linux용 다운로드",
    },
    archLabels: {
      macos: {
        aarch64: "Apple Silicon",
        x86_64: "Intel",
      },
      windows: {
        aarch64: "ARM64",
        x86_64: "x64",
      },
      linux: {
        aarch64: "ARM64",
        x86_64: "x64",
      },
    },
    macosNotice: {
      title: "첫 실행 시 간단한 안내 (macOS)",
      body: "Tuulik macOS 빌드는 아직 Apple 공증 전입니다. 응용 프로그램 폴더로 옮긴 뒤 열리지 않으면 터미널에서 한 번만 실행하세요.",
      command: "xattr -dr com.apple.quarantine /Applications/Tuulik.app",
      copyLabel: "복사",
      copiedLabel: "복사됨",
      guideLabel: "설치 안내",
      dismissLabel: "닫기",
    },
  },
  home: {
    titleStrip: {
      otherPlatforms: "다른 플랫폼 및 설치 안내",
    },
    demo: {
      windowTitle: "Tuulik",
      sampleBadge: "인터랙티브 데모 · 샘플 데이터",
      restartTour: "가이드 다시 보기",
      desktopOnlyNote: "PC에서 열면 전체 인터랙티브 데모를 직접 체험할 수 있습니다",
      posterAlt:
        "Tuulik 데스크톱 화면: 왼쪽 메일함 목록, 가운데 자동 분류된 메일 목록, 오른쪽 본문 읽기 영역",
    },
    providers: {
      title: "이미 쓰고 있는 메일함을 그대로",
      subtitle: "공식 서버에 암호화 직접 연결 — 전달도, 중계 서버도 없습니다.",
      moreNote:
        "Yahoo Mail, QQ 메일, NetEase 163/126, Feishu, Alimail 및 모든 표준 IMAP 메일함을 지원합니다.",
      items: [
        { id: "gmail", label: "Gmail" },
        { id: "outlook", label: "Outlook / 365" },
        { id: "naver", label: "네이버 메일" },
        { id: "icloud", label: "iCloud" },
        { id: "fastmail", label: "Fastmail" },
        { id: "custom", label: "모든 IMAP" },
      ],
    },
    features: {
      title: "도움은 똑똑하게, 받은편지함은 조용하게.",
      subtitle:
        "매일 수많은 이메일을 처리하는 사람들을 위해 만들었습니다. 복잡한 필터나 복사-붙여넣기는 이제 그만.",
      interactiveBadge: "체험하기",
      pillars: {
        triage: {
          index: "01",
          title: "중요한 메일만 울리고, 한 번의 클릭으로 배웁니다",
          body: "인증 코드, 보안 알림, 주요 연락처만 바로 알려줍니다. 업무 업데이트는 요약으로, 뉴스레터와 프로모션은 조용히 정리됩니다. 한 번만 분류를 바꾸면 다음부터 내 PC에서 자동으로 기억합니다.",
          allTab: "전체",
          labels: {
            instant: "즉시",
            digest: "요약",
            silent: "조용히 보관",
          },
          messages: [
            {
              tier: "instant",
              from: "이지은",
              subject: "Re: 1분기 클라이언트 제안서 최종 확인",
              time: "2분 전",
              verdict: "즉시 알림",
            },
            {
              tier: "instant",
              from: "보안 알림",
              subject: "로그인 인증 코드: 849216 (5분간 유효)",
              time: "5분 전",
              verdict: "즉시 알림",
            },
            {
              tier: "digest",
              from: "Linear",
              subject: "작업 4건이 검토 대기 상태로 이동됨",
              time: "28분 전",
              verdict: "18:00 요약",
            },
            {
              tier: "digest",
              from: "Stripe 청구서",
              subject: "월간 결제 명세서 #INV-2026-1204",
              time: "1시간 전",
              verdict: "18:00 요약",
            },
            {
              tier: "silent",
              from: "위클리 브리핑",
              subject: "590호 — 이번 주 소식과 제휴 혜택",
              time: "3시간 전",
              verdict: "조용히 보관",
            },
          ],
          learnPrompt: "이 보낸 사람의 앞으로의 알림 방식을 한 번 클릭해 보세요:",
          learnSender: "billing@cloudservice.example",
          learnDefaultTier: "silent",
          learnedTemplate: "로컬 저장됨 · 앞으로 {sender} 메일은 '{tier}'(으)로 분류됩니다",
        },
        language: {
          index: "02",
          title: "외국어 메일도 바로 요약·번역하고 답장 초안까지",
          body: "해외 파트너에게 온 긴 영문 메일을 열자마자 핵심 요약과 자연스러운 한국어 번역, 편집 가능한 답장 초안을 한 화면에서 확인하세요.",
          tabs: {
            original: "원문 (영어)",
            translated: "요약 및 번역",
            reply: "답장 초안",
          },
          sender: "Sarah Jenkins · Northstar",
          senderEmail: "sarah@northstar.example",
          time: "14분 전",
          originalLangBadge: "English",
          originalSubject: "Updated Q1 timeline & contract sign-off for the joint launch",
          originalBody:
            "Hi Alex,\n\nThanks again for the productive call earlier this week. I've attached the revised Q1 launch timeline and cost estimate. If everything looks good on your side, we can finalize the agreement by Friday.",
          translatedLangBadge: "한국어로 번역됨",
          translatedSubject: "공동 출시 Q1 일정 업데이트 및 계약서 검토 요청",
          translatedBody:
            "민수 님,\n\n이번 주 초 유익한 미팅 감사드립니다. 수정된 1분기 출시 일정표와 예상 견적서를 첨부합니다. 검토 후 괜찮으시면 이번 주 금요일까지 최종 계약서를 확정할 수 있습니다.",
          summaryTitle: "핵심 요약",
          summaryBullets: [
            "첨부된 1분기 수정 일정표와 견적 검토 요청",
            "이상 없을 경우 이번 주 금요일까지 최종 계약 체결 예정",
          ],
          replyBadge: "초안 준비 완료 · 전송 전 확인",
          replyToLabel: "받는 사람: Sarah Jenkins <sarah@northstar.example>",
          replyDraft:
            "Hi Sarah,\n\nThanks for sending over the revised timeline and estimate. I'll review the details today and confirm by Thursday so we stay on track for Friday.\n\nBest,\nMinsu",
          replySendNote: "Tuulik은 절대 임의로 메일을 보내지 않습니다. 수정 후 직접 전송하세요.",
        },
        approval: {
          index: "03",
          title: "정리는 AI가, 결정은 언제나 당신이",
          body: "밀린 청구서 요약이나 지난 프로모션 일괄 정리도 손쉽게. 중요한 연락처는 보호 목록으로 잠겨 있으며, 보관·구독 취소·삭제는 반드시 확인 카드를 거쳐 실행됩니다.",
          batches: [
            {
              id: "promos",
              label: "프로모션 및 할인 알림",
              sender: "offers@retail-weekly.example",
              count: 128,
            },
            {
              id: "digests",
              label: "종료된 이벤트 안내",
              sender: "events@summit.example",
              count: 43,
            },
          ],
          protectedSender: "이지은 · 재무 및 법무",
          protectedBadge: "보호됨",
          actionTemplate: "{count}건 미리보기 및 정리",
          emptyAction: "정리할 항목을 선택하세요",
          confirmedTitle: "최종 확인 단계로 이동했습니다",
          confirmedNote: "승인하기 전에는 아무것도 삭제되지 않으며 보호된 발신자는 제외됩니다.",
          assistantPrompt: "지난주 프로모션 뉴스레터 14건을 보관해 줘",
          pendingTitle: "프로모션 메일 14건 보관",
          pendingBadge: "승인 대기",
          confirmBtn: "실행하기",
          rejectBtn: "취소",
          approvedMsg: "완료 · 프로모션 메일 14건을 보관했습니다.",
          rejectedMsg: "취소됨 · 메일함은 변경되지 않았습니다.",
          resetBtn: "다시 해보기",
        },
        privacy: {
          index: "04",
          title: "프라이버시는 내 PC에. 앱은 무료, AI는 자유롭게 선택.",
          body: "메일 중계 서버 없이 TLS/SSL로 메일 제공업체에 직접 연결됩니다. 내장 로컬 AI나 보유한 API 키로 무료로 쓰고, 설정이 번거로우면 곧 출시될 선택형 매니지드 AI 서비스를 이용하세요.",
          deviceLabel: "내 컴퓨터",
          deviceSub: "로컬 메일 저장소 · OS 키체인 암호화",
          badge: "직접 암호화 연결 · 메일 중계 서버 0",
          providers: [
            { id: "gmail", label: "Gmail" },
            { id: "outlook", label: "Outlook" },
            { id: "naver", label: "네이버 메일" },
            { id: "icloud", label: "iCloud" },
          ],
          tiers: {
            freeTitle: "데스크톱 앱 + 로컬 AI / 내 API 키",
            freeBadge: "무료·오픈소스",
            freeBody:
              "모든 핵심 메일 기능과 내장 로컬 모델, 직접 연결한 API 키를 GPL-3.0 아래 무료로 이용할 수 있습니다.",
            managedTitle: "선택형 매니지드 AI 서비스",
            managedBadge: "출시 예정",
            managedBody:
              "모델 다운로드나 키 설정 없이 바로 요약·번역·답장 초안을 쓰고 싶은 분을 위한 유료 옵션입니다.",
          },
        },
      },
    },
    install: {
      title: "더 조용한 받은편지함을 만나보세요.",
      subtitle: "macOS, Windows, Linux용 무료 데스크톱 앱. 1분이면 첫 메일함 연결 끝.",
      cliHint: "터미널로 설치하는 것을 선호하시나요?",
      cliLinkLabel: "다운로드 페이지에서 명령어 및 체크섬 보기",
      commandLabel: "한 줄 명령어로 설치 (내 컴퓨터에 맞는 버전 자동 선택)",
      tabs: {
        unix: "macOS · Linux",
        windows: "Windows",
      },
      detectedTag: "현재 기기",
      copy: "복사",
      copied: "복사됨",
      allPackages: "모든 설치 파일 및 안내",
    },
    founderNote: {
      eyebrow: "Tuulik을 만든 이유",
      title: "당신의 메일함이 특정 회사의 생존에 묶여선 안 됩니다.",
      paragraphs: [
        "대부분의 AI 메일 서비스는 모든 이메일을 외부 클라우드에 올리게 하고, 서버 비용을 감당하려 높은 월 구독료를 받습니다. 저는 정반대가 필요했습니다. 내 노트북에서 조용하고 든든하게 작동하며, 내가 허락하지 않으면 메일이 밖으로 나가지 않는 앱.",
        "Tuulik은 메일 중계 서버 없이 제공업체에 직접 연결되기 때문에, 설령 언젠가 업데이트가 멈추더라도 내 PC에서는 계속 정상 작동합니다. 데스크톱 앱은 무료 오픈소스로 유지하며, 선택형 유료 매니지드 AI 서비스가 장기적인 개발을 뒷받침합니다.",
      ],
      signature: "— JsonLee12138, Tuulik 개발자",
    },
    faq: {
      title: "자주 묻는 질문",
      items: [
        {
          q: "Tuulik은 무료인가요?",
          a: "네. 데스크톱 앱은 GPL-3.0 라이선스의 무료 오픈소스이며, 내장 로컬 AI나 개인 API 키 연결도 무료입니다. 모델 설정이나 키 관리가 번거로운 분을 위해 선택형 유료 매니지드 AI 서비스를 준비 중입니다.",
        },
        {
          q: "모바일 앱도 있나요?",
          a: "iOS와 Android 앱을 계획 중입니다. 지금은 Tuulik이 표준 IMAP으로 메일함을 정리·보관해 주기 때문에, 스마트폰의 기존 Gmail이나 Apple Mail 앱에서도 훨씬 깔끔한 받은편지함을 볼 수 있습니다.",
        },
        {
          q: "어떤 이메일 서비스를 지원하나요?",
          a: "Gmail / Google Workspace, Outlook / Microsoft 365, iCloud, 네이버 메일, Fastmail, Yahoo Mail, QQ 메일, NetEase 163/126, Feishu, Alimail 및 모든 표준 IMAP 메일함을 지원합니다.",
        },
        {
          q: "내 이메일은 어디에 저장되나요?",
          a: "내 컴퓨터에만 저장됩니다. 메일 중계 서버는 없으며, 로그인 자격 증명은 OS 키체인으로 보호되어 로컬에 암호화 저장됩니다.",
        },
        {
          q: "Gmail 권한은 어디에 쓰이나요?",
          a: "내 컴퓨터에서 이메일을 송수신·동기화·검색·정리하고 연결된 주소를 표시하는 데만 사용됩니다. 연락처·캘린더·드라이브는 읽지 않으며, 광고나 AI 학습에 사용·판매·공유하지 않습니다. 직접 외부 AI 서비스를 설정하고 요약·번역·초안을 요청할 때만 해당 메일 1건이 선택한 서비스로 전송됩니다.",
          link: {
            label: "개인정보처리방침",
            href: "/ko/privacy/",
          },
        },
        {
          q: "사용 통계나 오류 보고서를 수집하나요?",
          a: "행동 분석, 광고 추적, 이메일 내용 수집은 전혀 하지 않습니다. 안정성 개선을 위해 개인정보를 제거한 선택형 오류 진단(Sentry)이 허용된 이벤트 코드만 전송하며, '설정 → 개인정보'에서 언제든 끌 수 있습니다.",
        },
        {
          q: "macOS에서 '손상됨' 또는 '확인되지 않은 개발자' 경고가 뜨면?",
          a: "아직 Apple 공증 전입니다. 응용 프로그램 폴더로 옮긴 뒤 터미널에서 `xattr -dr com.apple.quarantine /Applications/Tuulik.app`을 한 번 실행하면 됩니다. 다운로드 페이지의 한 줄 설치 명령어를 쓰면 이 과정이 필요 없습니다.",
        },
      ],
    },
  },
  support: {
    eyebrow: "오픈소스 · GPL-3.0",
    title: "Tuulik 후원하기",
    description:
      "데스크톱 앱은 무료 오픈소스로 제공됩니다. 받은편지함이 조금이라도 편안해지셨다면 커피 한 잔으로 지속적인 개발을 응원해 주세요.",
    kofiCta: "Ko-fi로 응원하기",
    kofiNote: "Ko-fi를 통한 자유 후원입니다. 매니지드 AI는 별도의 선택 서비스로 출시됩니다.",
    wechatTrigger: "",
    wechatModalTitle: "",
    wechatHint: "",
    wechatAlt: "",
    closeLabel: "닫기",
  },
  downloadPage: {
    eyebrow: "데스크톱 릴리스",
    title: "Tuulik 다운로드",
    subtitle:
      "macOS, Windows, Linux용 무료 오픈소스 설치 파일. 매니지드 AI(선택)는 곧 출시되며, iOS / Android 앱은 계획 중입니다.",
    channelStable: "안정판",
    channelBeta: "Beta 미리보기",
    publishedLabel: "배포일",
    recommendedBadge: "현재 기기에 추천",
    detectedLabel: "감지 방식",
    downloadBtn: "다운로드",
    otherFormatsLabel: "같은 아키텍처의 다른 형식",
    cliToggleLabel: "명령줄로 설치하기 (macOS / Linux / Windows)",
    allPlatformsToggleShow: "모든 플랫폼 및 아키텍처 보기",
    allPlatformsToggleHide: "전체 목록 숨기기",
    verifyTitle: "파일 무결성 확인",
    verifyBody:
      "모든 릴리스는 GitHub Releases에 개별 `.sha256` 파일과 통합 `SHA256SUMS` 목록을 함께 제공합니다.",
    checksumBtn: "SHA256SUMS 다운로드",
    releaseNotesBtn: "GitHub Release",
    noArtifacts: "이 채널에 아직 배포된 설치 파일이 없습니다.",
    mobileRoadmapTitle: "모바일 앱 (iOS & Android)",
    mobileRoadmapBadge: "계획 중",
    mobileRoadmapBody:
      "현재는 데스크톱 버전만 제공됩니다. IMAP으로 정리 결과가 동기화되어 기존 모바일 앱에서도 쾌적하게 쓸 수 있으며, iOS 및 Android 네이티브 앱도 순차 출시될 예정입니다.",
    mobileTargets: ["iOS (iPhone / iPad) — 계획 중", "Android — 계획 중"],
    sourceLabels: {
      "client-hints": "Client Hints",
      ua: "User-Agent",
      webgl: "WebGL GPU 감지",
      default: "기본 추정",
    },
    archLabels: {
      aarch64: "ARM64 / Apple Silicon",
      x86_64: "x86_64 (64비트)",
      universal: "유니버설",
    },
    guide: {
      title: "설치 방법",
      copyCommand: "복사",
      copiedCommand: "복사됨",
      os: {
        macos: [
          {
            title: ".dmg 파일 다운로드",
            body: "M1 이후 Mac은 Apple Silicon, 이전 모델은 Intel을 선택하세요(위 버튼이 자동 선택됩니다).",
          },
          {
            title: "응용 프로그램으로 이동",
            body: ".dmg를 열고 Tuulik을 응용 프로그램 폴더로 끌어다 놓으세요.",
          },
          {
            title: "첫 실행 전 격리 해제",
            body: "Apple 공증 전이므로 첫 실행 전에 터미널에서 아래 명령어를 한 번 실행하세요. 위 명령줄 설치를 쓰면 필요 없습니다.",
            commands: ["xattr -dr com.apple.quarantine /Applications/Tuulik.app"],
          },
        ],
        windows: [
          {
            title: "설치 파일 다운로드",
            body: "대부분의 PC는 x64, ARM 기기는 ARM64를 선택하세요(-setup.exe 권장).",
          },
          {
            title: "설치 실행",
            body: "더블 클릭해 실행합니다. 'Windows의 PC 보호' 창이 뜨면 '추가 정보' → '실행'을 클릭하세요.",
          },
          {
            title: "Tuulik 실행",
            body: "시작 메뉴에서 Tuulik을 열고 첫 이메일 계정을 추가하세요.",
          },
        ],
        linux: [
          {
            title: "배포판에 맞는 형식 선택",
            body: "Debian / Ubuntu는 .deb, Fedora / RHEL은 .rpm, 그 외에는 AppImage를 권장합니다.",
          },
          {
            title: "설치 또는 실행",
            body: "패키지 관리자로 설치하거나 AppImage에 실행 권한을 주고 바로 실행하세요.",
            commands: [
              "sudo apt install ./tuulik-*.deb",
              "sudo dnf install ./tuulik-*.rpm",
              "chmod +x tuulik-*.AppImage && ./tuulik-*.AppImage",
            ],
          },
          {
            title: "Tuulik 실행",
            body: "앱 메뉴에서 Tuulik을 열고 첫 이메일 계정을 추가하세요.",
          },
        ],
      },
    },
  },
  changelogPage: {
    eyebrow: "릴리스 기록",
    title: "변경 기록",
    subtitle: "GitHub Releases와 동기화된 데스크톱 업데이트 및 수정 내역.",
    liveSyncedBadge: "GitHub Releases 실시간 동기화",
    bundledBadge: "빌드 스냅샷",
    prereleaseBadge: "Beta",
    stableBadge: "안정판",
    showAllLabel: "Beta 및 유지보수 기록 보기 ({count})",
    hideAllLabel: "Beta 및 유지보수 기록 숨기기",
    viewOnGithub: "GitHub에서 릴리스 보기",
    emptyState: "아직 변경 기록이 없습니다.",
    sectionLabels: {
      features: "새 기능",
      fixes: "버그 수정",
      improvements: "주요 개선",
    },
  },
  privacyPage: {
    eyebrow: "법률 및 규정 준수",
    title: "개인정보처리방침",
    subtitle:
      "Tuulik 데스크톱 이메일 클라이언트가 사용자 기기에서 이메일과 Google 계정 데이터를 어떻게 접근·이용·저장·보관·삭제하는지 안내합니다.",
    effectiveDate: "최종 업데이트: 2026년 12월 24일",
    limitedUseBadge: "Google API Services User Data Policy (Limited Use) 준수",
    tocTitle: "목차",
    overview: {
      title: "개인정보와 보안, 핵심 요약",
      items: [
        {
          title: "메일은 내 컴퓨터에만 저장",
          body: "메일 제공업체에 직접 연결하며, 동기화된 메일·첨부파일·검색 인덱스는 모두 로컬에 저장됩니다. 메일을 보관하는 서버는 없습니다.",
        },
        {
          title: "자격 증명 로컬 암호화",
          body: "Google OAuth 토큰 등 로그인 정보는 OS 네이티브 키체인으로 보호되어 기기 내에만 암호화 저장됩니다.",
        },
        {
          title: "Google 데이터는 메일 기능에만 사용",
          body: "Gmail 권한은 로컬 송수신·동기화·검색·정리에만 사용되며 광고나 AI 학습, 판매·공유에 절대 사용하지 않습니다.",
        },
        {
          title: "투명하고 끌 수 있는 오류 진단",
          body: "행동 분석 및 광고 추적 없음. 개인정보를 제거한 오류 진단(Sentry)은 허용된 오류 코드만 전송하며 설정에서 언제든 끌 수 있습니다.",
        },
      ],
    },
    sections: [
      {
        id: "overview",
        heading: "1. 개요, 제공자 및 로컬 우선 구조",
        paragraphs: [
          "본 개인정보처리방침은 오픈소스 데스크톱 이메일 클라이언트 Tuulik과 공식 웹사이트 https://tuulik.jsonlee12138.com/(이용약관: https://tuulik.jsonlee12138.com/terms/)에 적용되며, 개발자 JsonLee12138(문의: lijunsong2@gmail.com)이 운영합니다. 현재 macOS, Windows, Linux 데스크톱 버전을 공개 배포 중이며(iOS/Android 계획 중) 웹사이트 열람과 다운로드에 로그인이 필요하지 않습니다.",
          "Tuulik은 사용자 컴퓨터에서 직접 실행되며 TLS/SSL 암호화 연결로 메일 제공업체에 직접 접속합니다. 메일 중계 서버, 행동 분석 서비스, 광고 추적기 또는 이메일·OAuth 자격 증명을 저장하는 원격 데이터베이스를 운영하지 않습니다. 충돌 수정용 선택형·익명화 오류 진단(Sentry)은 제5조에 명시되어 있으며 '설정 → 개인정보'에서 언제든 끌 수 있습니다.",
        ],
      },
      {
        id: "google-data-accessed",
        heading: "2. 접근 및 처리하는 Google 사용자 데이터",
        paragraphs: [
          "Google OAuth 2.0으로 Gmail 또는 Google Workspace 계정을 연결할 때, Tuulik은 데스크톱 메일 클라이언트 동작에 필요한 최소 권한만 요청합니다:",
        ],
        bullets: [
          "`openid` 및 `email` (`https://www.googleapis.com/auth/userinfo.email`): 연결된 계정 식별을 위해 기본 이메일 주소와 계정 ID를 읽습니다.",
          "`https://mail.google.com/`: 오프라인 검색, 폴더·라벨 동기화, 송수신 및 정리에 필요한 표준 IMAP/SMTP XOAUTH2 권한입니다.",
          "수집하지 않는 데이터: Google 주소록, 캘린더, 드라이브, 포토, 브라우저 기록, 광고 식별자에는 접근하지 않습니다.",
        ],
      },
      {
        id: "how-data-is-used",
        heading: "3. 이용 목적 및 금지 행위 준수",
        paragraphs: [
          "수신한 Google 사용자 데이터는 로컬 이메일 클라이언트 기능 제공에만 사용하며 Google API 서비스 약관을 엄격히 준수합니다:",
        ],
        bullets: [
          "Google IMAP/SMTP 서버와 로컬 기기 간 폴더, 스레드, 라벨, 첨부파일, 임시보관함 동기화.",
          "빠른 오프라인 전문 검색을 위한 로컬 SQLite + FTS5 인덱싱.",
          "사용자 지시 및 확인에 따른 작성, 답장, 전달, 보관, 일괄 정리.",
          "로컬 규칙 또는 로컬 추론을 통한 즉시·요약·조용히 보관 3단계 분류.",
          "금지 용도 보장: 타깃 광고, 데이터 판매, 신용 평가, 범용 AI/ML 모델 학습, 이미지 생성 및 비동의 성적 이미지(NCII) 생성에 절대 사용하지 않습니다.",
        ],
      },
      {
        id: "storage-security",
        heading: "4. 로컬 저장 및 암호화 보호",
        paragraphs: [
          "동기화된 메일 메타데이터, 첨부 캐시, 본문 및 검색 인덱스는 기기 내 앱 데이터 폴더(`tuulik.db` SQLite 데이터베이스)에만 저장됩니다.",
          "OAuth 2.0 토큰 및 자격 증명은 OS 네이티브 키체인(macOS Keychain, Windows Credential Manager, Linux Secret Service)의 32바이트 루트 키에서 파생된 HMAC-SHA256 하위 키와 AAD를 사용해 AES-256-GCM으로 암호화되며, 메모리 해제 시 즉시 0으로 지워집니다(zeroize).",
        ],
      },
      {
        id: "sharing-ai",
        heading: "5. 제3자 공유, 오류 진단 및 선택형 AI 서비스",
        paragraphs: [
          "Tuulik은 이메일 내용이나 Google 사용자 데이터를 광고주, 데이터 브로커, 분석 업체 등 어떠한 제3자에게도 판매·임대·공개·공유하지 않습니다.",
          "선택형 오류 및 충돌 진단(Sentry): v1.4.0부터 속도 제한이 적용된 단일 Rust 경로를 통해 PII를 제거한 진단 이벤트를 Sentry로 전송합니다. 허용된 오류 코드, 앱 버전, OS 정보만 포함되며 메일 제목·본문·첨부·주소·OAuth 토큰은 엄격히 제외됩니다. '설정 → 개인정보'에서 언제든 끌 수 있습니다(기본값: 켜짐).",
          "기본 규칙 분류(L0)와 로컬 모델(L1 Laya ONNX / 내장 llama-server Qwen 모델)은 오프라인에서 실행됩니다. 사용자가 외부 AI API, 로컬 CLI 또는 향후 선택형 매니지드 AI 서비스를 직접 설정하고 요약·번역·초안을 실행할 때만 해당 메일 내용이 전송됩니다. Google 사용자 데이터는 AI 모델 학습에 사용되지 않습니다.",
        ],
      },
      {
        id: "limited-use",
        heading: "6. Google API Services User Data Policy (Limited Use)",
        paragraphs: [
          "Google API로부터 수신한 정보의 사용 및 다른 앱으로의 전송은 Limited Use 요구사항을 포함한 Google API Services User Data Policy를 준수합니다.",
        ],
        link: {
          label: "Google API Services User Data Policy 원문 보기",
          href: "https://developers.google.com/terms/api-services-user-data-policy",
        },
      },
      {
        id: "retention-deletion",
        heading: "7. 보관 기간, 삭제 및 권한 철회",
        paragraphs: [
          "보관 정책: 모든 동기화 메일과 토큰은 사용자 PC에만 저장되며 개발자 서버에는 이메일 데이터를 전혀 보관하지 않습니다. 계정 제거 또는 로컬 데이터 삭제 시 즉시 완전히 삭제됩니다.",
          "다음 방법으로 언제든 삭제하거나 권한을 철회할 수 있습니다:",
        ],
        bullets: [
          "앱 내 계정 삭제: 설정에서 Gmail 계정을 제거하면 암호화된 토큰과 캐시, 검색 인덱스가 즉시 삭제됩니다.",
          "로컬 폴더 수동 삭제: Tuulik 로컬 데이터 폴더를 삭제하면 모든 오프라인 데이터가 영구 제거됩니다.",
          "Google 권한 철회: https://myaccount.google.com/permissions 에서 언제든 철회할 수 있으며, 도움은 lijunsong2@gmail.com 으로 문의하세요.",
        ],
        link: {
          label: "Google 계정 권한 관리 열기",
          href: "https://myaccount.google.com/permissions",
        },
      },
      {
        id: "scope-contact",
        heading: "8. 적용 플랫폼, 정책 변경 및 문의",
        paragraphs: [
          "현재 데스크톱(macOS, Windows, Linux)을 지원하며, 향후 모바일 앱(iOS, Android)도 동일한 로컬 우선 암호화 구조를 따릅니다. 주요 변경 사항은 https://tuulik.jsonlee12138.com/privacy/ 에 개정일과 함께 공지합니다.",
          "개인정보처리방침이나 Google API 데이터 처리 관련 문의는 lijunsong2@gmail.com (개발자 JsonLee12138)으로 연락해 주세요.",
        ],
        link: {
          label: "lijunsong2@gmail.com 으로 메일 보내기",
          href: "mailto:lijunsong2@gmail.com",
        },
      },
    ],
  },
  termsPage: {
    eyebrow: "법률 안내",
    title: "이용약관",
    subtitle: "Tuulik 데스크톱 앱과 공식 웹사이트 이용에 적용되는 약관입니다.",
    effectiveDate: "최종 업데이트: 2026년 12월 9일",
    sections: [
      {
        id: "license",
        heading: "1. 오픈소스 라이선스",
        paragraphs: [
          "Tuulik 데스크톱 앱과 Rust 코어는 GNU General Public License v3.0(GPL-3.0-only) 라이선스를 따릅니다. 라이선스 조건에 따라 소스코드를 열람, 빌드, 수정, 배포할 수 있습니다.",
        ],
      },
      {
        id: "user-responsibility",
        heading: "2. 로컬 실행 및 사용자 책임",
        paragraphs: [
          "Tuulik은 사용자 컴퓨터에서 실행되며 Gmail, Outlook, iCloud, 네이버 메일, Fastmail, Yahoo, NetEase, QQ 메일 등 외부 메일 제공업체 및 사용자가 설정한 AI 서비스에 직접 연결됩니다.",
          "기기 보안 유지, 메일 제공업체 약관 준수, 영구 삭제나 전송 등 되돌릴 수 없는 작업 전 확인 책임은 사용자에게 있습니다.",
        ],
      },
      {
        id: "beta-disclaimer",
        heading: "3. 보증 부인",
        paragraphs: [
          "본 소프트웨어는 '있는 그대로(AS IS)' 제공되며 상품성 또는 특정 목적 적합성을 포함한 어떠한 명시적·묵시적 보증도 제공하지 않습니다. 중요한 이메일은 항상 메일 서버에 백업을 유지하세요.",
        ],
      },
      {
        id: "contact",
        heading: "4. 문의",
        paragraphs: [
          "약관 또는 Tuulik 프로젝트에 관한 문의는 lijunsong2@gmail.com 또는 GitHub Issues(https://github.com/JsonLee12138/Tuulik/issues)로 보내주세요.",
        ],
      },
    ],
  },
  footer: {
    logoAlt: "Tuulik 마크",
    etymologyTitle: "Tuulik · 풍경",
    etymologyBody:
      "에스토니아어로 '풍차'를 뜻하는 단어에서 이름을 따왔습니다(중국어 별칭 '风铃'·풍경). 꼭 필요한 순간에만 맑게 울리고, 나머지 시간엔 고요함을 남깁니다.",
    groups: {
      product: "제품",
      legal: "개인정보 및 약관",
      community: "오픈소스",
    },
    links: {
      features: "기능",
      download: "데스크톱 다운로드",
      changelog: "변경 기록",
      privacy: "개인정보처리방침",
      terms: "이용약관",
      github: "GitHub",
      releases: "릴리스",
      issues: "이슈 제보",
      email: "lijunsong2@gmail.com",
    },
    license: "GPL-3.0 오픈소스 · macOS, Windows & Linux 지원",
    copyright: "© 2026 JsonLee12138 · Tuulik",
  },
};
