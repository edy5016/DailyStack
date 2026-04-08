# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 개발 명령어

```bash
npm run dev       # Vite 개발 서버 시작 (HMR)
npm run build     # TypeScript 체크 + Vite 번들 (tsc -b && vite build)
npm run lint      # ESLint 실행
npm run preview   # 프로덕션 빌드 미리보기
```

테스트 프레임워크는 아직 통합되지 않음.

## 프로젝트 개요

**DailyStack**은 오프라인 우선 개인정보 보호 PWA로, 백엔드 없이 브라우저에서 모든 데이터를 처리한다. 한국어 UI, 한국 세법(2026) 기준, KRW 통화를 사용한다.

## 아키텍처

### 핵심 계층 구조

```
src/
├── calc/          # 순수 계산 로직 (부수효과 없음)
├── stores/        # Zustand 상태 관리 (로컬 지속성)
├── pages/         # 라우트 수준 컴포넌트
├── components/    # 재사용 UI 컴포넌트
│   ├── calculator/  # 도메인별 계산기
│   ├── common/      # 공통 UI 컴포넌트
│   ├── layout/      # 앱 셸 구조
│   └── ui/          # shadcn/ui 프리미티브
├── lib/           # 유틸리티 (format, db, backup)
├── constants/     # 세금 구간, 단위 변환비, 금융 용어
└── types/         # 중앙화된 TypeScript 타입
```

### 상태 관리 패턴

Zustand 스토어 4개, 모두 `persist` 미들웨어 사용:

| 스토어 | 스토리지 | 용도 |
|--------|---------|------|
| `useHistoryStore` | localStorage | 계산 이력 (최대 100건) |
| `useDdayStore` | localStorage | D-day 이벤트 |
| `useReportStore` | IndexedDB (`idb` 라이브러리) | 스택 저장 항목 (분석용) |
| `useSettingsStore` | localStorage | 앱 설정 |

### 계산기 데이터 흐름

각 계산기는 다음 패턴을 따름:
1. `src/calc/*.ts` 순수 함수로 계산 실행
2. 결과를 `ResultCard`에 표시 + "스택에 추가" 버튼
3. 스택 추가 시 `useReportStore` → IndexedDB 저장
4. `useHistoryStore`에 이력 자동 기록

### 라우팅

`React Router DOM v7` 사용. 계산기 탭은 URL 쿼리 파라미터(`?tab=compound` 등)로 전환됨 (`CalculatorsPage.tsx`).

### 레이아웃

`AppShell` → Header(상단) + Sidebar(데스크톱) + Main(콘텐츠) + BottomNav(모바일 하단 고정)

## 주요 타입

`src/types/index.ts`에 전체 타입 정의 집중. `CalculatorType`은 `'compound' | 'loan' | 'salary' | 'vat' | 'unit' | 'dday'`.

## 데이터 지속성

- **단기**: 이력/D-day → localStorage (Zustand persist, 키: `'dailystack-history'`, `'dailystack-dday'`)
- **장기**: 리포트 스택 → IndexedDB (`src/lib/db.ts` 래퍼)
- **백업**: `src/lib/backup.ts`로 내보내기/가져오기 지원

## 상수 주의 사항

`src/constants/tax.ts`에 2026년 한국 4대보험율 및 소득세 누진구간 정의. 세율 변경 시 이 파일만 수정.

## UI 컴포넌트 규칙

- `src/components/ui/`는 shadcn/ui 컴포넌트 (Radix UI 기반) — 직접 편집하지 말 것
- 숫자 입력은 항상 `NumberInput` 컴포넌트 사용 (천단위 콤마 포맷 내장)
- 결과 표시는 항상 `ResultCard` 컴포넌트 사용
- `src/lib/format.ts`의 포맷 유틸리티로 숫자/통화/날짜 표시 (한국 로케일)

## PWA 설정

`vite.config.ts`에서 `vite-plugin-pwa` 구성. 서비스 워커 자동 업데이트, 오프라인 완전 동작. 아이콘은 `public/` 디렉토리.

## TypeScript 설정

`tsconfig.app.json`에서 `strict` 모드 + `noUnusedLocals`, `noUnusedParameters` 활성화. 빌드 전 `tsc -b`로 타입 체크 실행됨.
