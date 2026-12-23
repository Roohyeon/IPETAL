import type { Metadata, Viewport } from "next";
import { Caladea, Carlito, Noto_Sans_KR } from "next/font/google";
import localFont from "next/font/local";
import { MobileOnlyFrame } from "@/components/common/MobileOnlyFrame";
import { MOBILE_ONLY, MOBILE_ONLY_SCRIPT } from "@/lib/mobileOnly";
import "@/styles/globals.css";

// 영문 본문 (Calibri와 같은 메트릭)
const carlito = Carlito({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-carlito",
});

// 한글 본문: Noto Sans KR (한글 글리프는 unicode-range로 나눠 필요한 조각만 받는다)
// 굵기를 따로 고르지 않고 가변 글꼴 하나로 쓴다: 굵기마다 @font-face 묶음이 늘어 첫 화면을 막는 CSS가 커지지 않게
const notoSansKr = Noto_Sans_KR({
  display: "swap",
  preload: false,
  variable: "--font-noto-kr",
});

// 영문 장식 세리프 (Cambria와 같은 메트릭)
const caladea = Caladea({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  // 첫 화면의 배경 이미지·CSS보다 먼저 받지 않게 한다 (쓰이는 굵기만 필요할 때 받는다)
  preload: false,
  variable: "--font-caladea",
});

// 한글 제목 세리프: Gowun Batang Bold에서 KS X 1001 한글 2,350자 + 영문만 남긴 파일
// (OFL, src/styles/fonts/GowunBatang-OFL.txt). 목록 밖 글자는 바탕체로 대체된다.
// 화면 문구에 쓰는 글자(ui)와 나머지(rest)로 나눠, 나머지는 그 글자가 나올 때만 받는다 (모양은 같다).
const gowunBatang = localFont({
  src: "../styles/fonts/gowun-batang-bold-ui.woff2",
  weight: "700",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+20-7E, U+B7, U+201C-201D, U+2026, U+AC00-AC01, U+AC04, U+AC08, U+AC10, U+AC19, U+AC1C, U+AC70, U+AC74, U+AC78, U+AC83, U+AC8C, U+ACA0, U+ACA8, U+ACAC, U+ACB0, U+ACC4, U+ACE0, U+ACE8, U+ACF1, U+ACF5, U+ACFC, U+AD00, U+AD1C, U+AD6C, U+AD81, U+ADE0, U+ADF8, U+ADFC, U+AE00, U+AE08, U+AE30, U+AE34, U+AE38, U+AE4C, U+AEBC, U+AED8, U+AF43, U+AFB8, U+B04A, U+B05D, U+B08C, U+B098, U+B09C, U+B0A0, U+B0A8, U+B0B4, U+B0B8, U+B0C8, U+B0E5, U+B108, U+B124, U+B141, U+B144, U+B18D, U+B204, U+B208, U+B20C, U+B274, U+B290, U+B294, U+B298, U+B2A6, U+B2C8, U+B2D8, U+B2E4, U+B2E8, U+B2EB-B2EC, U+B2F4, U+B2F9, U+B300, U+B354, U+B358, U+B35F, U+B370, U+B3C4, U+B3CC, U+B3D9, U+B3FC, U+B410, U+B418, U+B41C, U+B428, U+B450, U+B458, U+B46C, U+B4DC, U+B4E4, U+B530, U+B54C, U+B5A0, U+B5A4, U+B610, U+B6F0, U+B73B, U+B744, U+B77C-B77D, U+B78C, U+B798, U+B7AC, U+B7EC, U+B7F0, U+B7FC, U+B807, U+B824-B825, U+B85C-B85D, U+B860, U+B8E8, U+B974, U+B978, U+B97C, U+B984, U+B9AC, U+B9B0, U+B9B4, U+B9C1, U+B9C8, U+B9CC, U+B9CE, U+B9D0, U+B9DE, U+B9E4, U+BA38, U+BA3C, U+BA48, U+BA54, U+BA70, U+BA74, U+BA85, U+BA87, U+BAA8-BAA9, U+BABB, U+BB34, U+BB38, U+BB3B-BB3C, U+BBF8, U+BBFC, U+BC00, U+BC14, U+BC18, U+BC1B-BC1C, U+BC24, U+BC29, U+BC31, U+BC84, U+BC88, U+BC94, U+BCBC, U+BCC4, U+BCCD, U+BCF4-BCF5, U+BCF8, U+BCFC, U+BD10, U+BD24, U+BD80, U+BD84, U+BD95, U+BD99, U+BE0C, U+BE44, U+BE57, U+BE60, U+BE75, U+BE7C, U+BFD0, U+C058, U+C0AC-C0AD, U+C0B0, U+C0B4, U+C0C8-C0C9, U+C0DD, U+C11C, U+C120, U+C12F, U+C131, U+C138-C139, U+C158, U+C168, U+C18C-C18D, U+C1A1, U+C218, U+C21C, U+C26C, U+C2A4, U+C2B5, U+C2DC, U+C2E0, U+C2E4, U+C2F6, U+C313, U+C368, U+C3DF, U+C42C, U+C4F0, U+C544, U+C548-C54A, U+C54C, U+C558, U+C55E, U+C57C-C57D, U+C5B4-C5B5, U+C5B8, U+C5BB-C5BC, U+C5C6-C5C8, U+C5D0, U+C5D4, U+C5EC, U+C5F0, U+C5F4, U+C600, U+C608, U+C624, U+C62C, U+C640, U+C644, U+C678, U+C694, U+C6A9, U+C6B0, U+C6B4, U+C6B8, U+C6C3, U+C6CC, U+C6D0, U+C6D4, U+C704, U+C73C, U+C740, U+C744, U+C74C, U+C758, U+C774, U+C778, U+C77C, U+C784-C785, U+C788, U+C78E, U+C790-C791, U+C794, U+C798, U+C7A0, U+C7A5, U+C800-C801, U+C804, U+C810-C811, U+C815, U+C81C, U+C838, U+C870-C871, U+C88B, U+C8FC, U+C900, U+C904, U+C911, U+C918, U+C9C0-C9C1, U+C9C4, U+C9C8, U+C9D1, U+C9E7, U+C9F8, U+CC2E, U+CC3D-CC3E, U+CC44-CC45, U+CC59, U+CC98, U+CC9C, U+CCAB, U+CCB4, U+CCD0, U+CCE4, U+CD5C, U+CD94, U+CDA9, U+CDE8, U+CE5C, U+CE60, U+CE68, U+CE74, U+CE78, U+CF55, U+D034, U+D0A4, U+D0DD, U+D130, U+D134, U+D1A0, U+D1B5, U+D2B8-D2B9, U+D2BC, U+D2C0, U+D2C8, U+D30C, U+D328, U+D398, U+D3B4, U+D3C9, U+D3EC, U+D45C, U+D504, U+D53C, U+D558, U+D55C, U+D560, U+D568, U+D574, U+D588-D589, U+D5D8, U+D600, U+D611, U+D638, U+D648-D649, U+D654, U+D65C, U+D69F, U+D6C4, U+D750, U+D788, U+D790, U+D798",
    },
  ],
  variable: "--font-gowun",
});
const gowunBatangRest = localFont({
  src: "../styles/fonts/gowun-batang-bold-rest.woff2",
  weight: "700",
  display: "swap",
  preload: false,
  adjustFontFallback: "Times New Roman",
  variable: "--font-gowun-rest",
});

// IPETAL 워드마크: ZCOOL XiaoWei에서 영문 대문자만 남긴 파일 (OFL, src/styles/fonts/ZCOOL-OFL.txt)
const zcool = localFont({
  src: "../styles/fonts/zcool-xiaowei-caps.woff2",
  weight: "400",
  display: "swap",
  variable: "--font-zcool",
});

// 태블릿 메뉴의 "Daily Petal" 장식 글씨: Pinyon Script에서 해당 글자만 남긴 파일 (OFL)
const pinyon = localFont({
  src: "../styles/fonts/pinyon-script-daily-petal.woff2",
  weight: "400",
  display: "swap",
  preload: false,
  variable: "--font-script",
});

export const metadata: Metadata = {
  title: "IPETAL — 하루 1분 라이프로그",
  description:
    "오늘 한 일과 기분만 고르면 하루가 꽃잎이 돼요. 꽃잎이 모여 한 달의 꽃이 피고, 꽃이 모인 정원이 나의 생활을 알려줘요.",
};

export const viewport: Viewport = {
  themeColor: "#fdfbfa",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ko"
      className={`${carlito.variable} ${notoSansKr.variable} ${caladea.variable} ${gowunBatang.variable} ${gowunBatangRest.variable} ${zcool.variable} ${pinyon.variable}`}
      suppressHydrationWarning
    >
      {MOBILE_ONLY ? (
        <head>
          <script dangerouslySetInnerHTML={{ __html: MOBILE_ONLY_SCRIPT }} />
        </head>
      ) : null}
      <body>
        <MobileOnlyFrame>{children}</MobileOnlyFrame>
      </body>
    </html>
  );
}
