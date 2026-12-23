"use client";

import dynamic from "next/dynamic";
import { useState, type ReactNode } from "react";
import { RecordSheet, RecordSheetContext, RecordSheetHead } from "./RecordSheet";

// 기록 폼은 시트를 열 때 불러온다 (첫 화면 스크립트에서 뺀다). 불러오는 동안에는 시트 머리만 보인다
const QuickRecord = dynamic(
  () => import("@/components/home/member/QuickRecord").then((module) => module.QuickRecord),
  { loading: () => <RecordSheetHead /> },
);

type RecordSheetProviderProps = {
  children: ReactNode;
  /** YYYY-MM-DD */
  today: string;
  /** 시트 안의 내용 (기본: 이 화면 전용 오늘 기록 폼) */
  content?: ReactNode;
};

/** 하단 탭 +(와 화면 안의 '오늘의 꽃잎 남기기')가 아래에서 올라오는 오늘 기록 시트를 열 수 있게 한다 */
export function RecordSheetProvider({ children, today, content }: RecordSheetProviderProps) {
  const [open, setOpen] = useState(false);
  const openSheet = () => setOpen(true);

  return (
    <RecordSheetContext value={openSheet}>
      {children}
      <RecordSheet open={open} onClose={() => setOpen(false)} today={today}>
        {content ?? <QuickRecord today={today} />}
      </RecordSheet>
    </RecordSheetContext>
  );
}
