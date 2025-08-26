import React, { useMemo, useState } from "react";
// 갤러리 가우디움 홈페이지 2차 시안 (콘텐츠 반영 버전)
// 메뉴: 개요, 대관안내, 그룹전안내, 아트페어안내, 전시(진행중/예정/지난)

export default function GaudiumGalleryV2() {
  const [lang, setLang] = useState("kr");
  const t = useMemo(() => (lang === "kr" ? KR : EN), [lang]);

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/75 border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl bg-indigo-600 text-white grid place-items-center font-bold">G</div>
            <p className="font-bold text-lg">갤러리 가우디움</p>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#about" className="hover:text-indigo-700">개요</a>
            <a href="#rental" className="hover:text-indigo-700">대관안내</a>
            <a href="#group" className="hover:text-indigo-700">그룹전안내</a>
            <a href="#artfair" className="hover:text-indigo-700">아트페어안내</a>
            <a href="#exhibitions" className="hover:text-indigo-700">전시</a>
          </nav>
          <button onClick={() => setLang(lang === "kr" ? "en" : "kr")} className="rounded-xl px-3 py-2 text-xs font-semibold ring-1 ring-neutral-300 hover:bg-neutral-100">
            {lang === "kr" ? "EN" : "KR"}
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-rose-50"/>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight">예술이 머무는 곳, <span className="text-indigo-700">갤러리 가우디움</span></h1>
            <p className="mt-5 text-base text-neutral-600 leading-relaxed">성수동 갤러리 · 즐거움이 가득한 공간</p>
          </div>
          <div className="aspect-[4/3] rounded-3xl shadow-xl ring-1 ring-neutral-200 overflow-hidden bg-white">
            {/* 히어로 이미지: public/images/hero.jpg 에 넣어두면 표시됩니다. */}
            <img src="/images/hero.jpg" alt="갤러리 가우디움 전경" className="w-full h-full object-cover"/>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-2xl font-bold mb-6">개요</h2>
        <div className="grid lg:grid-cols-4 gap-8">
          {/* CEO 인사말 */}
          <div className="rounded-2xl ring-1 ring-neutral-200 bg-white p-6 shadow-md hover:shadow-lg transition">
            <h3 className="font-semibold mb-2">CEO 인사말</h3>
            <p className="text-sm text-neutral-700 leading-relaxed">
              가우디움(Gaudium)은 라틴어로 ‘기쁨, 즐거움’을 뜻합니다. 누구나 예술을 통해 기쁨을 나누고 자신의 이야기를 자유롭게 표현할 수 있는 공간이 되기를 바라는 마음으로 시작했습니다. 갤러리 가우디움은 예술을 사랑하는 모든 분들께 열린 공간이 되겠습니다.
            </p>
          </div>
          {/* 연혁 */}
          <div className="rounded-2xl ring-1 ring-neutral-200 bg-white p-6 shadow-md hover:shadow-lg transition">
            <h3 className="font-semibold mb-2">연혁</h3>
            <ul className="text-sm text-neutral-700 list-disc pl-5 space-y-1">
              <li>2024.10.04 개관</li>
              <li>2024.10.04 개인전(구지희)</li>
              <li>2024.11 그룹전</li>
              <li>2025.01 초대전</li>
              <li>2025.03 초대전</li>
              <li>2025.04 초대전(이하)</li>
              <li>2025.05 그룹전</li>
              <li>2025.06 그룹전</li>
              <li>2025.07 제주국제아트페어</li>
              <li>2025.07 그룹전</li>
              <li>2025.08 그룹전</li>
            </ul>
            <p className="text-xs text-neutral-500 mt-3">* 일정은 사정에 따라 변동될 수 있습니다.</p>
          </div>
          {/* 찾아오시는 길 */}
          <div className="rounded-2xl ring-1 ring-neutral-200 bg-white p-6 shadow-md hover:shadow-lg transition lg:col-span-2">
            <h3 className="font-semibold mb-2">찾아오시는 길</h3>
            <p className="text-sm text-neutral-700">
              서울시 성동구 성수일로 77, 서울숲 IT밸리 207호<br/>
              (뚝섬역 도보 3분)
            </p>
            <div className="mt-3 aspect-[16/9] rounded-xl overflow-hidden ring-1 ring-neutral-200">
            <iframe
  src="https://maps.google.com/maps?hl=ko&q=서울특별시%20성동구%20성수일로%2077&z=16&output=embed&iwloc=near"
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  className="w-full h-[420px] rounded-2xl border-0"
/>
            </div>
            <div className="mt-3 text-sm text-neutral-700">
              <p className="font-medium">운영시간</p>
              <p>평일 12:00–18:30 · 토요일 12:00–17:00 · 일/월 휴무</p>
            </div>
          </div>
        </div>
      </section>

      {/* Rental */}
      <section id="rental" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-2xl font-bold mb-6">대관안내</h2>
        <p className="text-sm text-neutral-700 mb-6">대관 기준, 포함/옵션 서비스, 예약 절차를 안내드립니다. 정확한 요금은 일정/시즌에 따라 변동될 수 있습니다.</p>
        <div className="overflow-x-auto">
          <table className="min-w-[680px] w-full text-sm border-separate border-spacing-0">
            <thead>
              <tr className="bg-neutral-100 text-neutral-700">
                <th className="text-left px-4 py-3 rounded-l-lg">구분</th>
                <th className="text-left px-4 py-3">주중(1일)</th>
                <th className="text-left px-4 py-3">주말/공휴(1일)</th>
                <th className="text-left px-4 py-3 rounded-r-lg">비고</th>
              </tr>
            </thead>
            <tbody className="[&>tr:nth-child(even)]:bg-neutral-50">
              <tr>
                <td className="px-4 py-3 font-medium">A관(약 00㎡)</td>
                <td className="px-4 py-3">문의</td>
                <td className="px-4 py-3">문의</td>
                <td className="px-4 py-3">기본 조명 포함</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">B관(약 00㎡)</td>
                <td className="px-4 py-3">문의</td>
                <td className="px-4 py-3">문의</td>
                <td className="px-4 py-3">빔/가벽 옵션</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-6 flex gap-3">
          <a href="mailto:info@gaudium.gallery?subject=%5B%EB%8C%80%EA%B4%80%20%EB%AC%B8%EC%9D%98%5D" className="px-4 py-2 rounded-lg bg-neutral-900 text-white hover:bg-neutral-800">대관 문의하기</a>
          <a href="/files/rental-guide.pdf" className="px-4 py-2 rounded-lg ring-1 ring-neutral-300 hover:bg-neutral-100">대관 안내서(PDF)</a>
        </div>
      </section>

      {/* Group Exhibitions */}
      <section id="group" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-2xl font-bold mb-4">그룹전 안내</h2>
        <p className="text-sm text-neutral-700">2025년 그룹전 다수 예정 · 참여 작가 모집 중</p>
        <a href="mailto:info@gaudium.gallery?subject=%5B%EA%B7%B8%EB%A3%B9%EC%A0%84%20%EB%AC%B8%EC%9D%98%5D" className="mt-4 inline-block px-4 py-2 rounded-lg bg-neutral-900 text-white hover:bg-neutral-800">참여 문의하기</a>
      </section>

      {/* Art Fair */}
      <section id="artfair" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-2xl font-bold mb-4">아트페어 안내</h2>
        <p className="text-sm text-neutral-700">제주국제아트페어(2025.07) 참가 예정 외 일정 공지 예정</p>
      </section>

      {/* Exhibitions */}
      <section id="exhibitions" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-2xl font-bold mb-6">전시</h2>
        <Exhibitions />
      </section>

      {/* Footer */}
      <footer className="bg-neutral-950 text-neutral-200 mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid lg:grid-cols-3 gap-8">
          <div>
            <p className="font-bold">갤러리 가우디움</p>
            <p className="mt-2 text-sm text-neutral-400">예술이 머무는 곳, 갤러리 가우디움</p>
            <p className="mt-2 text-sm text-neutral-400">서울시 성동구 성수일로 77, 서울숲 IT밸리 207호</p>
            <p className="text-sm text-neutral-400">평일 12:00–18:30 · 토 12:00–17:00 · 일/월 휴무</p>
          </div>
          <div>
            <p className="font-semibold">연락처</p>
            <ul className="mt-2 text-sm text-neutral-400 space-y-1">
              <li>Email: info@gaudium.gallery</li>
              <li>Phone: 02-000-0000</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold">바로가기</p>
            <ul className="mt-2 text-sm text-neutral-400 space-y-1">
              <li><a href="#rental" className="hover:text-white">대관안내</a></li>
              <li><a href="#group" className="hover:text-white">그룹전안내</a></li>
              <li><a href="#artfair" className="hover:text-white">아트페어안내</a></li>
              <li><a href="#exhibitions" className="hover:text-white">전시</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-neutral-800">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 text-xs text-neutral-500">© {new Date().getFullYear()} Gaudium Gallery. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}

function Exhibitions() {
  const [tab, setTab] = useState("ongoing");
  const data = EXHIBITIONS[tab];
  return (
    <div>
      <div className="flex gap-2 mb-6">
        {[
          { key: "ongoing", label: "진행중 전시" },
          { key: "upcoming", label: "예정 전시" },
          { key: "past", label: "지난 전시" },
        ].map((ti) => (
          <button key={ti.key} onClick={() => setTab(ti.key)} className={`px-4 py-2 rounded-lg ${tab === ti.key ? "bg-indigo-700 text-white" : "ring-1 ring-neutral-300 hover:bg-neutral-50"}`}>
            {ti.label}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((ex, i) => (
          <div key={i} className="bg-white rounded-2xl ring-1 ring-neutral-200 p-5 shadow-sm hover:shadow-md transition">
            <div className="aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-neutral-100">
              <img src={ex.thumb} alt={ex.title} className="w-full h-full object-cover"/>
            </div>
            <h3 className="font-semibold">{ex.title}</h3>
            <p className="text-sm text-neutral-600">{ex.dates}{ex.artist ? ` · ${ex.artist}` : ""}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- 더미 데이터: public/images/ 에 썸네일 파일명을 맞춰 넣으면 즉시 표시됩니다.
const EXHIBITIONS = {
  ongoing: [
    { title: "빛과 공간", dates: "2025.09.10 – 2025.09.17", artist: "홍길동 외", thumb: "/images/exhibition-ongoing-1.jpg" },
  ],
  upcoming: [
    { title: "가을, 성수", dates: "2025.10.02 – 2025.10.09", artist: "김가을", thumb: "/images/exhibition-upcoming-1.jpg" },
  ],
  past: [
    { title: "오프닝 쇼", dates: "2024.12.15 – 2024.12.22", artist: "단체전", thumb: "/images/exhibition-past-1.jpg" },
  ],
};

// 간단한 KR/EN 사전 (향후 확장 가능)
const KR = {};
const EN = {};
