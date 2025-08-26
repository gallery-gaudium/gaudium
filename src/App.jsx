import React, { useMemo, useState } from "react";

// 갤러리 가우디움 홈페이지 2차 시안 (메뉴 구조 리팩토링 버전)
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
            <div className="h-9 w-9 rounded-2xl bg-indigo-700 text-white grid place-items-center font-bold">G</div>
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
            <p className="mt-5 text-base text-neutral-600 leading-relaxed">성수동 뚝섬역 도보 3분 · 대관 전문 갤러리</p>
          </div>
          <div className="aspect-[4/3] rounded-3xl bg-white shadow-xl ring-1 ring-neutral-200"/>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl font-bold mb-6">개요</h2>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="rounded-2xl ring-1 ring-neutral-200 bg-white p-6 shadow-sm">
            <h3 className="font-semibold mb-2">CEO 인사말</h3>
            <p className="text-sm text-neutral-700">예술가와 관람객이 함께 기쁨을 누리는 갤러리로 성장하겠습니다.</p>
          </div>
          <div className="rounded-2xl ring-1 ring-neutral-200 bg-white p-6 shadow-sm">
            <h3 className="font-semibold mb-2">연혁</h3>
            <ul className="text-sm text-neutral-700 list-disc pl-5 space-y-1">
              <li>2025 그룹전 5회 개최 예정</li>
              <li>2024 갤러리 가우디움 설립</li>
            </ul>
          </div>
          <div className="rounded-2xl ring-1 ring-neutral-200 bg-white p-6 shadow-sm">
            <h3 className="font-semibold mb-2">찾아오시는 길</h3>
            <p className="text-sm text-neutral-700">서울 성수동 · 뚝섬역 도보 3분</p>
          </div>
        </div>
      </section>

      {/* Rental */}
      <section id="rental" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl font-bold mb-6">대관안내</h2>
        <p className="text-sm text-neutral-700">주중/주말 대관 요금, 포함 서비스, 옵션 서비스 등을 안내합니다.</p>
      </section>

      {/* Group Exhibitions */}
      <section id="group" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl font-bold mb-6">그룹전 안내</h2>
        <p className="text-sm text-neutral-700">2025년 그룹전 5회 예정 · 참여 작가 모집 중</p>
      </section>

      {/* Art Fair */}
      <section id="artfair" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl font-bold mb-6">아트페어 안내</h2>
        <p className="text-sm text-neutral-700">국내외 아트페어 참가 소식과 부스 안내</p>
      </section>

      {/* Exhibitions */}
      <section id="exhibitions" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl font-bold mb-6">전시</h2>
        <div className="flex gap-4 mb-6">
          <button className="px-4 py-2 rounded-lg bg-indigo-700 text-white">진행중 전시</button>
          <button className="px-4 py-2 rounded-lg ring-1 ring-neutral-300">예정 전시</button>
          <button className="px-4 py-2 rounded-lg ring-1 ring-neutral-300">지난 전시</button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl ring-1 ring-neutral-200 p-5 shadow-sm">
            <h3 className="font-semibold">전시 타이틀 예시</h3>
            <p className="text-sm text-neutral-600">2025.09.10 – 2025.09.17</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-950 text-neutral-200 mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid lg:grid-cols-3 gap-8">
          <div>
            <p className="font-bold">갤러리 가우디움</p>
            <p className="mt-2 text-sm text-neutral-400">예술가와 관람객이 함께 기쁨을 나누는 성수동 갤러리</p>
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

const KR = {};
const EN = {};
