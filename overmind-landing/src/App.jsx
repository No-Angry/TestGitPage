import React, { useState, useEffect } from "react";
import {
  Hexagon,
  Layers,
  Compass,
  BookOpen,
  Download,
  ChevronRight,
  ChevronLeft,
  MessageSquare,
  Heart,
  Cpu,
  TrendingUp,
  Plus,
  Search,
  Award,
  Activity,
  Shield,
  Zap,
  ExternalLink,
  Users,
  Eye,
  Info,
  X,
} from "lucide-react";

// Google Fonts Injection to assure correct typography rendering
const injectFonts = () => {
  if (
    typeof window !== "undefined" &&
    !document.getElementById("overmind-fonts")
  ) {
    const link = document.createElement("link");
    link.id = "overmind-fonts";
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=Exo:wght@400;600&family=Inter:wght@300;400;600;700&family=Orbitron:wght@500;700;900&family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap";
    document.head.appendChild(link);
  }
};

export default function App() {
  useEffect(() => {
    injectFonts();
  }, []);

  // Page active tab/state simulation
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [hoveredCard, setHoveredCard] = useState(null);

  // Custom Simulator State (Core Interactive Feature)
  const [selectedNodes, setSelectedNodes] = useState(["data"]);
  const [simulatedPower, setSimulatedPower] = useState(120);
  const [simulationResult, setSimulationResult] = useState({
    title: "데이터 수집 개시",
    desc: "의사결정의 기초가 되는 전술 데이터를 축적하고 있습니다.",
    synergy: "기본 효율 +25%",
  });

  // Modal State for viewing details
  const [modalContent, setModalContent] = useState(null);

  // Simulation node database
  const nodes = {
    data: {
      id: "data",
      name: "데이터 축적",
      cost: 1,
      power: 120,
      label: "DATA ACCUMULATION",
      desc: "전투 중 발생하는 모든 카드의 수치 변화를 기록하고 다음 턴의 시너지로 치환합니다.",
      synergy: "기본 효율 +25%",
      color: "#3A86FF",
    },
    logic: {
      id: "logic",
      name: "논리 레이어",
      cost: 2,
      power: 280,
      label: "LOGICAL LAYER",
      desc: "의사결정 속도를 정교화하여, 패에서 노는 자원을 최소화하고 연쇄적인 발동 체인을 형성합니다.",
      synergy: "연쇄 발동률 +40%",
      color: "#2EC4B6",
    },
    expansion: {
      id: "expansion",
      name: "전술적 확장",
      cost: 3,
      power: 450,
      label: "TACTICAL EXPANSION",
      desc: "아군의 전장을 육각형 서브 링크로 확장해 한정된 카드 슬롯 이상의 지적 영향력을 선사합니다.",
      synergy: "덱 최대 용량 임시 확장",
      color: "#4A4E69",
    },
    overmind: {
      id: "overmind",
      name: "오버마인드 각성",
      cost: 5,
      power: 890,
      label: "OVERMIND AWAKENING",
      desc: "플레이어의 이해도가 극에 달했을 때 실시간 전술 분석 장치를 통해 상대 패를 완벽히 에측합니다.",
      synergy: "동기화 속도 200% 증폭",
      color: "#3A86FF",
    },
  };

  const handleNodeToggle = (nodeId) => {
    let updatedNodes = [...selectedNodes];
    if (updatedNodes.includes(nodeId)) {
      if (updatedNodes.length > 1) {
        // keep at least one
        updatedNodes = updatedNodes.filter((id) => id !== nodeId);
      }
    } else {
      updatedNodes.push(nodeId);
    }
    setSelectedNodes(updatedNodes);

    // Calculate simulated strategic power
    const totalPower = updatedNodes.reduce(
      (acc, id) => acc + nodes[id].power,
      0,
    );
    setSimulatedPower(totalPower);

    // Dynamic output generation based on selected nodes combinations
    if (updatedNodes.includes("overmind") && updatedNodes.includes("logic")) {
      setSimulationResult({
        title: "신경망 예측 지배",
        desc: "고도화된 논리 연산과 전뇌 각성이 결합되어 완벽에 가까운 수싸움 승리가 예측됩니다.",
        synergy: "궁극적 시너지: 상대 예측 불가 상태 돌입 (위력 증가율 +150%)",
      });
    } else if (
      updatedNodes.includes("expansion") &&
      updatedNodes.includes("data")
    ) {
      setSimulationResult({
        title: "빅데이터 전장 지배",
        desc: "광범위하게 수집된 전술 데이터와 전술적 영토 확장을 바탕으로 안정적인 소모전을 이끕니다.",
        synergy: "중기 시너지: 방어 장벽 추가 공급 및 메탈 코어 재생 촉진",
      });
    } else {
      // General fallback output
      const lastSelected = nodes[updatedNodes[updatedNodes.length - 1]];
      setSimulationResult({
        title: lastSelected.name,
        desc: lastSelected.desc,
        synergy: `연계 시너지: ${lastSelected.synergy}`,
      });
    }
  };

  // Community posts data
  const communityPosts = [
    {
      id: 1,
      tag: "덱 빌드",
      title: "새로운 누적/축적 메타 빌드 공유합니다",
      author: "DeckMaster",
      upvotes: "1.2K",
      comments: 23,
      avatar:
        "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&q=80&w=100",
      detail:
        "이 빌드는 초반 라운드에 자원을 축적하고 중반 이후 오버마인드 각성 스킬을 연계하여 상대방의 예측 경로를 봉쇄하는 초고난도 심리전 중심 빌드입니다.",
    },
    {
      id: 2,
      tag: "전략 토론",
      title: "이번 시즌 핵심 키워드 완벽 입체 분석",
      author: "StrategyLab",
      upvotes: "982",
      comments: 18,
      avatar:
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100",
      detail:
        '시즌 2: 심연의 질서에 추가된 "분할 원" 시스템과 고도화된 자원 환원 기믹에 대한 데이터 기반 수리 분석 리포트입니다.',
    },
    {
      id: 3,
      tag: "공략",
      title: "초심자를 위한 단계별 시스템 완벽 가이드",
      author: "Overmind Guide",
      upvotes: "1.5K",
      comments: 27,
      avatar:
        "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=100",
      detail:
        "게임을 처음 접하는 유저들이 쉽게 간과할 수 있는 카드 뒷면 노드 구조와 메탈 재질 보조 리소스를 활용한 자원 세이빙 기법입니다.",
    },
  ];

  // News items
  const newsItems = [
    {
      date: "2026.05.18",
      category: "공지",
      title: "5/23(목) 정기 점검 및 서버 최적화 패치 안내",
    },
    {
      date: "2026.05.16",
      category: "이벤트",
      title: "전략 연구소 오픈 기념 시너지 수집 챌린지 시작",
    },
    {
      date: "2026.05.14",
      category: "업데이트",
      title: "밸런스 업데이트: 일부 오버테크 계열 카드의 발동 주기 조정",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0B132B] text-slate-100 font-sans selection:bg-[#3A86FF] selection:text-white overflow-x-hidden relative">
      {/* Premium HUD Scanline overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,24,47,0)_97%,_rgba(58,134,255,0.04)_97%)] bg-[size:100%_4px] z-50 opacity-60"></div>

      {/* Background Ambience Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-[#1C2541] to-transparent rounded-full filter blur-[120px] opacity-40 pointer-events-none"></div>
      <div className="absolute top-[800px] right-10 w-[600px] h-[600px] bg-gradient-to-br from-[#3A86FF]/10 to-[#2EC4B6]/5 rounded-full filter blur-[150px] opacity-30 pointer-events-none"></div>
      <div className="absolute bottom-40 left-10 w-[500px] h-[500px] bg-gradient-to-br from-[#1C2541] to-transparent rounded-full filter blur-[130px] opacity-35 pointer-events-none"></div>

      {/* -------------------- HEADER -------------------- */}
      <header className="sticky top-0 z-40 backdrop-blur-md border-b border-slate-900 bg-[#0B132B]/85 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo & Brand Emblem */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative flex items-center justify-center w-9 h-9">
              {/* Overmind Double Hex Emblem */}
              <Hexagon
                className="absolute w-8 h-8 text-[#3A86FF] group-hover:scale-110 transition-transform duration-300"
                strokeWidth={1.5}
              />
              <Hexagon
                className="absolute w-5 h-5 text-[#2EC4B6] group-hover:rotate-45 transition-transform duration-500"
                strokeWidth={2}
              />
              <div className="absolute w-1.5 h-1.5 bg-white rounded-full"></div>
            </div>
            <div>
              <span
                className="font-extrabold text-xl tracking-[0.15em] text-white font-serif uppercase"
                style={{ fontFamily: "Cinzel, sans-serif" }}
              >
                Overmind
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-slate-300">
            {["게임 소개", "카드 정보", "전략 연구소", "커뮤니티", "소식"].map(
              (nav, i) => (
                <a
                  key={i}
                  href={`#${["intro", "cards", "simulator", "community", "news"][i]}`}
                  className="relative py-2 hover:text-[#3A86FF] transition-colors duration-200 group font-sans"
                >
                  {nav}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#3A86FF] transition-all duration-300 group-hover:w-full"></span>
                </a>
              ),
            )}
          </nav>

          {/* Action CTA Button */}
          <div className="flex items-center gap-4">
            <a
              href="#download"
              className="hidden lg:flex items-center gap-2 px-5 py-2.5 rounded-sm border border-[#3A86FF]/50 hover:border-[#3A86FF] bg-[#1C2541]/40 hover:bg-[#3A86FF]/10 text-xs font-semibold text-white tracking-widest uppercase transition-all duration-300 group"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              START GAME
              <ChevronRight className="w-4 h-4 text-[#3A86FF] group-hover:translate-x-1 transition-transform" />
            </a>

            {/* Mobile hamburger menu */}
            <button
              className="md:hidden p-2 text-slate-400 hover:text-white"
              aria-label="메뉴 열기"
            >
              <div className="w-6 h-0.5 bg-white mb-1.5"></div>
              <div className="w-6 h-0.5 bg-white mb-1.5"></div>
              <div className="w-4 h-0.5 bg-white"></div>
            </button>
          </div>
        </div>
      </header>

      {/* -------------------- HERO SECTION -------------------- */}
      <section
        id="intro"
        className="relative min-h-[calc(100vh-80px)] flex items-center justify-center px-6 overflow-hidden py-12"
      >
        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Hero Left Content */}
          <div className="lg:col-span-6 space-y-8 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1C2541] border border-slate-800 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#2EC4B6] animate-pulse"></span>
              <span
                className="text-[10px] tracking-widest text-[#2EC4B6] font-bold uppercase font-mono"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                SYSTEM STATUS: SYNCHRONIZED
              </span>
            </div>

            <div className="space-y-4">
              <h1
                className="text-4xl sm:text-6xl font-normal leading-[1.2] text-white font-serif"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                이해가 곧 <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3A86FF] via-[#2EC4B6] to-[#3A86FF] font-extrabold font-serif italic tracking-wide">
                  전력(POWER)
                </span>
                이다
              </h1>
              <p className="text-slate-400 text-lg max-w-lg leading-relaxed font-light">
                깊이 있는 전략과 선택이 당신의 실시간 성장을 만든다. 무지성
                수집형 카드 게임에서 벗어난, 극대화된 하드코어 뇌지컬 배틀의
                신기원.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="#simulator"
                className="px-8 py-4 bg-gradient-to-r from-[#3A86FF] to-[#1C2541] hover:from-[#3A86FF] hover:to-[#3A86FF] rounded-none text-sm font-semibold tracking-widest text-white shadow-lg shadow-[#3A86FF]/20 hover:shadow-[#3A86FF]/30 transition-all duration-300 text-center flex items-center justify-center gap-2 group"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                LAUNCH SIMULATOR
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#cards"
                className="px-8 py-4 bg-transparent border border-slate-800 hover:border-slate-600 rounded-none text-sm font-medium tracking-wide text-slate-300 hover:text-white transition-all duration-200 text-center"
              >
                게임 소개 보기
              </a>
            </div>

            {/* Micro Stats Counter */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-900 max-w-md">
              <div>
                <div
                  className="text-2xl font-bold text-white tracking-wider"
                  style={{ fontFamily: "Orbitron, sans-serif" }}
                >
                  01 / 03
                </div>
                <div className="text-[10px] text-slate-500 tracking-wider uppercase">
                  CURRENT PHASE
                </div>
              </div>
              <div>
                <div
                  className="text-2xl font-bold text-[#2EC4B6]"
                  style={{ fontFamily: "Orbitron, sans-serif" }}
                >
                  99.2%
                </div>
                <div className="text-[10px] text-slate-500 tracking-wider uppercase">
                  STRATEGIC ACCURACY
                </div>
              </div>
              <div>
                <div
                  className="text-2xl font-bold text-[#3A86FF]"
                  style={{ fontFamily: "Orbitron, sans-serif" }}
                >
                  2.4M+
                </div>
                <div className="text-[10px] text-slate-500 tracking-wider uppercase">
                  BUILD MATCHES
                </div>
              </div>
            </div>
          </div>

          {/* Hero Right Visual (Highly detailed interactive HUD Frame) */}
          <div className="lg:col-span-6 flex justify-center relative">
            <div className="relative w-full max-w-md aspect-[4/5] bg-[#1C2541]/20 border border-slate-800 p-6 rounded-sm backdrop-blur-sm overflow-hidden group">
              {/* Outer HUD Corners */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#3A86FF] pointer-events-none"></div>
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-slate-800 pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-slate-800 pointer-events-none"></div>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#2EC4B6] pointer-events-none"></div>

              {/* Grid backdrop */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#3A86FF_1px,transparent_1px)] [background-size:16px_16px]"></div>

              {/* Center Spinning Circular HUD Core */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-dashed border-[#3A86FF]/30 rounded-full animate-[spin_40s_linear_infinite] pointer-events-none flex items-center justify-center">
                <div className="w-48 h-48 border border-slate-800 rounded-full flex items-center justify-center">
                  <div className="w-32 h-32 border border-dotted border-[#2EC4B6]/40 rounded-full animate-[spin_20s_linear_infinite_reverse]"></div>
                </div>
              </div>

              {/* Core Hero Card Illustration (Futuristic Trading Card design) */}
              <div className="relative z-10 w-full h-full flex flex-col justify-between border border-[#3A86FF]/10 bg-[#0B132B]/85 p-6 rounded-sm shadow-2xl shadow-black/80">
                {/* Card Top Details */}
                <div className="flex items-center justify-between">
                  <span
                    className="text-[10px] tracking-widest text-[#2EC4B6] font-extrabold uppercase"
                    style={{ fontFamily: "Orbitron, sans-serif" }}
                  >
                    OVERMIND CORE
                  </span>
                  <Hexagon className="w-5 h-5 text-[#3A86FF] fill-[#3A86FF]/10" />
                </div>

                {/* Main Graphic Illustration Area */}
                <div className="my-auto py-6 flex flex-col items-center justify-center relative">
                  {/* Glowing core graphic */}
                  <div className="relative w-40 h-40 flex items-center justify-center">
                    {/* Pulsing light rings */}
                    <div className="absolute inset-0 bg-[#3A86FF]/5 rounded-full filter blur-xl animate-pulse"></div>
                    <div className="absolute w-32 h-32 border border-[#3A86FF]/20 rounded-full"></div>

                    {/* Hexagon Graphic Element */}
                    <svg
                      className="w-24 h-24 text-[#3A86FF]"
                      viewBox="0 0 100 100"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                    >
                      <polygon
                        points="50,3 93,28 93,78 50,103 7,78 7,28"
                        className="animate-[pulse_3s_ease-in-out_infinite]"
                        fill="rgba(58,134,255,0.05)"
                      />
                      <line
                        x1="50"
                        y1="3"
                        x2="50"
                        y2="103"
                        strokeDasharray="3 3"
                        opacity="0.5"
                      />
                      <line
                        x1="7"
                        y1="28"
                        x2="93"
                        y2="78"
                        strokeDasharray="3 3"
                        opacity="0.5"
                      />
                      <line
                        x1="7"
                        y1="78"
                        x2="93"
                        y2="28"
                        strokeDasharray="3 3"
                        opacity="0.5"
                      />
                      <circle
                        cx="50"
                        cy="53"
                        r="12"
                        fill="#0B132B"
                        stroke="#2EC4B6"
                        strokeWidth="2"
                      />
                    </svg>

                    {/* HUD labels floating around the node */}
                    <div className="absolute top-1 left-2 font-mono text-[9px] text-[#3A86FF] flex items-center gap-1.5 bg-[#0B132B] px-1 py-0.5 border border-[#3A86FF]/30">
                      <span className="w-1.5 h-1.5 bg-[#3A86FF] rounded-full inline-block"></span>
                      UNDERSTAND
                    </div>

                    <div className="absolute bottom-4 right-1 font-mono text-[9px] text-[#2EC4B6] flex items-center gap-1.5 bg-[#0B132B] px-1 py-0.5 border border-[#2EC4B6]/30">
                      <span className="w-1.5 h-1.5 bg-[#2EC4B6] rounded-full inline-block"></span>
                      GROW
                    </div>
                  </div>
                </div>

                {/* Card Footer Info */}
                <div className="space-y-3 pt-4 border-t border-slate-900">
                  <div className="flex justify-between items-end">
                    <div>
                      <h4
                        className="text-xs font-semibold tracking-wider text-slate-400 font-mono"
                        style={{ fontFamily: "Orbitron, sans-serif" }}
                      >
                        SYS_MODEL // APEX_02
                      </h4>
                      <p className="text-sm font-semibold text-white">
                        시냅스 증폭 엔진
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-slate-500 block uppercase">
                        SYNAPTIC LINK
                      </span>
                      <span
                        className="text-[#3A86FF] font-bold"
                        style={{ fontFamily: "Orbitron, sans-serif" }}
                      >
                        +89.5%
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Aesthetic Grid Details on frame border */}
              <div className="absolute top-6 right-6 font-mono text-[8px] text-slate-600">
                LATENCY // 1.2MS
              </div>
              <div className="absolute bottom-6 left-6 font-mono text-[8px] text-slate-600">
                0B132B_SYSTEM_SECURE
              </div>
            </div>
          </div>
        </div>

        {/* Hero Slider Dot Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 z-20">
          {[0, 1, 2].map((slide) => (
            <button
              key={slide}
              onClick={() => setActiveHeroSlide(slide)}
              className={`h-1 transition-all duration-500 ${activeHeroSlide === slide ? "w-12 bg-[#3A86FF]" : "w-4 bg-slate-700"}`}
              aria-label={`슬라이드 ${slide + 1}`}
            ></button>
          ))}
        </div>
      </section>

      {/* -------------------- BRAND PHILOSOPHY (01, 02, 03) -------------------- */}
      <section
        id="cards"
        className="py-24 border-t border-slate-950 bg-[#0B132B]/60 relative"
      >
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center space-y-4 mb-16">
            <h2
              className="text-xs uppercase tracking-[0.25em] text-[#3A86FF] font-bold"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              Core Philosophy
            </h2>
            <p
              className="text-3xl sm:text-4xl text-white font-serif"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              이해가 성장이 되는 3단계 전술 과정
            </p>
            <div className="w-12 h-1 bg-[#2EC4B6] mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div
              onMouseEnter={() => setHoveredCard(1)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`p-8 bg-[#1C2541]/30 border transition-all duration-500 relative flex flex-col justify-between min-h-[350px] cursor-pointer group ${hoveredCard === 1 ? "border-[#3A86FF] -translate-y-2" : "border-slate-900"}`}
            >
              {/* Frame corner highlights */}
              <div
                className={`absolute top-0 left-0 w-4 h-4 border-t border-l pointer-events-none transition-colors duration-300 ${hoveredCard === 1 ? "border-[#3A86FF]" : "border-transparent"}`}
              ></div>
              <div
                className={`absolute bottom-0 right-0 w-4 h-4 border-b border-r pointer-events-none transition-colors duration-300 ${hoveredCard === 1 ? "border-[#2EC4B6]" : "border-transparent"}`}
              ></div>

              <div>
                <span
                  className="text-5xl font-extrabold text-slate-800 block mb-6 font-mono tracking-tighter"
                  style={{ fontFamily: "Orbitron, sans-serif" }}
                >
                  01
                </span>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  이해하고
                  <Cpu
                    className={`w-4 h-4 transition-colors duration-300 ${hoveredCard === 1 ? "text-[#3A86FF]" : "text-slate-500"}`}
                  />
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed font-light">
                  단순히 카드를 사용하는 것을 넘어 카드 배면에 각인된 심층
                  시냅스 노드를 활성화합니다. 깊이 파고들수록 승리의 알고리즘이
                  해독되기 시작합니다.
                </p>
              </div>

              <div className="pt-8 border-t border-slate-900/60 mt-8 flex items-center justify-between text-xs font-mono text-[#3A86FF] font-semibold tracking-wider">
                <span>SYNAPSE DECODING</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Step 2 */}
            <div
              onMouseEnter={() => setHoveredCard(2)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`p-8 bg-[#1C2541]/30 border transition-all duration-500 relative flex flex-col justify-between min-h-[350px] cursor-pointer group ${hoveredCard === 2 ? "border-[#2EC4B6]" : "border-slate-900"}`}
            >
              <div
                className={`absolute top-0 left-0 w-4 h-4 border-t border-l pointer-events-none transition-colors duration-300 ${hoveredCard === 2 ? "border-[#2EC4B6]" : "border-transparent"}`}
              ></div>
              <div
                className={`absolute bottom-0 right-0 w-4 h-4 border-b border-r pointer-events-none transition-colors duration-300 ${hoveredCard === 2 ? "border-[#3A86FF]" : "border-transparent"}`}
              ></div>

              <div>
                <span
                  className="text-5xl font-extrabold text-slate-800 block mb-6 font-mono tracking-tighter"
                  style={{ fontFamily: "Orbitron, sans-serif" }}
                >
                  02
                </span>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  선택하고
                  <Compass
                    className={`w-4 h-4 transition-colors duration-300 ${hoveredCard === 2 ? "text-[#2EC4B6]" : "text-slate-500"}`}
                  />
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed font-light">
                  체인 리액션 시스템과 자원 환원 기믹 속에서 찰나의 전술을
                  선택합니다. 모든 지적인 의사결정은 다음 성장 페이즈의 직접적
                  자원이 됩니다.
                </p>
              </div>

              <div className="pt-8 border-t border-slate-900/60 mt-8 flex items-center justify-between text-xs font-mono text-[#2EC4B6] font-semibold tracking-wider">
                <span>TACTICAL CHOICE</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Step 3 */}
            <div
              onMouseEnter={() => setHoveredCard(3)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`p-8 bg-[#1C2541]/30 border transition-all duration-500 relative flex flex-col justify-between min-h-[350px] cursor-pointer group ${hoveredCard === 3 ? "border-[#3A86FF]" : "border-slate-900"}`}
            >
              <div
                className={`absolute top-0 left-0 w-4 h-4 border-t border-l pointer-events-none transition-colors duration-300 ${hoveredCard === 3 ? "border-[#3A86FF]" : "border-transparent"}`}
              ></div>
              <div
                className={`absolute bottom-0 right-0 w-4 h-4 border-b border-r pointer-events-none transition-colors duration-300 ${hoveredCard === 3 ? "border-[#2EC4B6]" : "border-transparent"}`}
              ></div>

              <div>
                <span
                  className="text-5xl font-extrabold text-slate-800 block mb-6 font-mono tracking-tighter"
                  style={{ fontFamily: "Orbitron, sans-serif" }}
                >
                  03
                </span>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  성장한다
                  <TrendingUp
                    className={`w-4 h-4 transition-colors duration-300 ${hoveredCard === 3 ? "text-[#3A86FF]" : "text-slate-500"}`}
                  />
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed font-light">
                  당신의 전술적 축적도가 임계치를 초과하면 절대적 상태인
                  오버마인드 시스템이 폭발하여 필드를 완전히 재구성하고 정밀한
                  압승을 일궈냅니다.
                </p>
              </div>

              <div className="pt-8 border-t border-slate-900/60 mt-8 flex items-center justify-between text-xs font-mono text-[#3A86FF] font-semibold tracking-wider">
                <span>SYNCHRONIZED ASCENT</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------- INTERACTIVE STRATEGY LAB (SIMULATOR) -------------------- */}
      <section
        id="simulator"
        className="py-24 border-t border-slate-950 bg-gradient-to-b from-[#0B132B] to-[#1C2541]/50 relative"
      >
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content / Controller */}
            <div className="lg:col-span-5 space-y-6">
              <span
                className="text-xs font-semibold text-[#2EC4B6] tracking-widest uppercase font-mono"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                // DECISION HUB SIMULATOR
              </span>
              <h2
                className="text-3xl sm:text-4xl text-white font-serif leading-[1.3]"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                당신의 전략이 창출하는 <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3A86FF] to-[#2EC4B6] font-extrabold italic">
                  실시간 전술 위력
                </span>
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed font-light">
                노드를 탭하여 전술 동기화 매트릭스를 구성하십시오. 선택한
                의사결정 레이어들의 기하학적 누적이 시너지를 연쇄시키고
                오버마인드 전력을 폭발적으로 끌어올립니다.
              </p>

              {/* Node selection checklist */}
              <div className="space-y-3 pt-4">
                {Object.values(nodes).map((node) => {
                  const isSelected = selectedNodes.includes(node.id);
                  return (
                    <button
                      key={node.id}
                      onClick={() => handleNodeToggle(node.id)}
                      className={`w-full flex items-center justify-between p-4 border transition-all duration-300 text-left rounded-sm group relative ${isSelected ? "bg-[#1C2541]/80 border-[#3A86FF] text-white shadow-md shadow-[#3A86FF]/5" : "bg-[#1C2541]/10 border-slate-900 text-slate-400 hover:border-slate-800"}`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 flex items-center justify-center rounded-sm border transition-colors ${isSelected ? "border-[#2EC4B6] bg-[#2EC4B6]/10" : "border-slate-700"}`}
                        >
                          {isSelected && (
                            <div className="w-2.5 h-2.5 bg-[#2EC4B6] rounded-sm"></div>
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-semibold">{node.name}</p>
                          <p
                            className="text-[9px] text-slate-500 font-mono tracking-wider"
                            style={{ fontFamily: "Orbitron, sans-serif" }}
                          >
                            {node.label}
                          </p>
                        </div>
                      </div>
                      <span
                        className="text-xs font-semibold font-mono text-[#3A86FF]"
                        style={{ fontFamily: "Orbitron, sans-serif" }}
                      >
                        +{node.power} Pwr
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Screen / Graphical HUD Feedback */}
            <div className="lg:col-span-7">
              <div className="w-full bg-[#0B132B] border border-slate-800 rounded-sm p-6 sm:p-8 relative overflow-hidden shadow-2xl">
                {/* Tech Layout Grid and Lines */}
                <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                <div className="absolute top-4 left-4 text-[8px] font-mono text-slate-600">
                  SYS_V_4.2.16_STRATEGY_LAB
                </div>
                <div className="absolute top-4 right-4 text-[8px] font-mono text-[#3A86FF] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-[#3A86FF] rounded-full inline-block animate-ping"></span>
                  LIVE SIMULATION
                </div>

                {/* Dashboard layout */}
                <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-6 items-stretch">
                  {/* Hexagon Matrix Map (Left 7 Columns) */}
                  <div className="sm:col-span-7 flex flex-col items-center justify-center min-h-[300px] border border-slate-900/50 p-4 bg-[#1C2541]/10 rounded-sm">
                    <span
                      className="text-[9px] text-slate-500 tracking-wider font-mono mb-4 block uppercase"
                      style={{ fontFamily: "Orbitron, sans-serif" }}
                    >
                      SYNAPSE GEOMETRIC GRAPH
                    </span>

                    {/* Interactive Node Graph Visualization (SVG Canvas) */}
                    <div className="relative w-full aspect-square max-w-[240px]">
                      {/* Connections (SVG Lines) */}
                      <svg
                        className="absolute inset-0 w-full h-full pointer-events-none"
                        viewBox="0 0 100 100"
                      >
                        {selectedNodes.includes("data") &&
                          selectedNodes.includes("logic") && (
                            <line
                              x1="25"
                              y1="35"
                              x2="75"
                              y2="35"
                              stroke="#3A86FF"
                              strokeWidth="1.5"
                              strokeDasharray="3 2"
                              className="animate-[pulse_1.5s_infinite]"
                            />
                          )}
                        {selectedNodes.includes("logic") &&
                          selectedNodes.includes("expansion") && (
                            <line
                              x1="75"
                              y1="35"
                              x2="50"
                              y2="78"
                              stroke="#2EC4B6"
                              strokeWidth="1.5"
                              strokeDasharray="3 2"
                              className="animate-[pulse_1.5s_infinite]"
                            />
                          )}
                        {selectedNodes.includes("expansion") &&
                          selectedNodes.includes("overmind") && (
                            <line
                              x1="50"
                              y1="78"
                              x2="25"
                              y2="35"
                              stroke="#4A4E69"
                              strokeWidth="1.5"
                            />
                          )}
                        {selectedNodes.includes("data") &&
                          selectedNodes.includes("overmind") && (
                            <line
                              x1="25"
                              y1="35"
                              x2="50"
                              y2="50"
                              stroke="#3A86FF"
                              strokeWidth="1.5"
                            />
                          )}
                        {selectedNodes.includes("overmind") &&
                          selectedNodes.includes("logic") && (
                            <line
                              x1="50"
                              y1="50"
                              x2="75"
                              y2="35"
                              stroke="#2EC4B6"
                              strokeWidth="2"
                              className="animate-pulse"
                            />
                          )}
                      </svg>

                      {/* Node Points */}
                      {/* Node 1: Data (Left-Top) */}
                      <button
                        onClick={() => handleNodeToggle("data")}
                        className={`absolute top-[15%] left-[10%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group transition-transform hover:scale-110`}
                      >
                        <div
                          className={`w-10 h-10 flex items-center justify-center transition-all ${selectedNodes.includes("data") ? "text-[#3A86FF] drop-shadow-[0_0_8px_rgba(58,134,255,0.4)]" : "text-slate-700"}`}
                        >
                          <Hexagon
                            className="w-8 h-8 absolute"
                            fill={
                              selectedNodes.includes("data")
                                ? "rgba(58,134,255,0.1)"
                                : "transparent"
                            }
                          />
                          <span className="text-[10px] font-bold font-mono">
                            D
                          </span>
                        </div>
                        <span className="text-[8px] text-slate-500 font-mono tracking-wider mt-1">
                          DATA
                        </span>
                      </button>

                      {/* Node 2: Logic (Right-Top) */}
                      <button
                        onClick={() => handleNodeToggle("logic")}
                        className={`absolute top-[15%] right-[10%] translate-x-1/2 -translate-y-1/2 flex flex-col items-center group transition-transform hover:scale-110`}
                      >
                        <div
                          className={`w-10 h-10 flex items-center justify-center transition-all ${selectedNodes.includes("logic") ? "text-[#2EC4B6] drop-shadow-[0_0_8px_rgba(46,196,182,0.4)]" : "text-slate-700"}`}
                        >
                          <Hexagon
                            className="w-8 h-8 absolute"
                            fill={
                              selectedNodes.includes("logic")
                                ? "rgba(46,196,182,0.1)"
                                : "transparent"
                            }
                          />
                          <span className="text-[10px] font-bold font-mono">
                            L
                          </span>
                        </div>
                        <span className="text-[8px] text-slate-500 font-mono tracking-wider mt-1">
                          LOGIC
                        </span>
                      </button>

                      {/* Node 3: Expansion (Bottom-Center) */}
                      <button
                        onClick={() => handleNodeToggle("expansion")}
                        className={`absolute bottom-[5%] left-1/2 -translate-x-1/2 translate-y-1/2 flex flex-col items-center group transition-transform hover:scale-110`}
                      >
                        <div
                          className={`w-10 h-10 flex items-center justify-center transition-all ${selectedNodes.includes("expansion") ? "text-[#4A4E69] drop-shadow-[0_0_8px_rgba(74,78,105,0.4)]" : "text-slate-700"}`}
                        >
                          <Hexagon
                            className="w-8 h-8 absolute"
                            fill={
                              selectedNodes.includes("expansion")
                                ? "rgba(74,78,105,0.1)"
                                : "transparent"
                            }
                          />
                          <span className="text-[10px] font-bold font-mono">
                            E
                          </span>
                        </div>
                        <span className="text-[8px] text-slate-500 font-mono tracking-wider mt-1">
                          EXP
                        </span>
                      </button>

                      {/* Node 4: Overmind (Center Core) */}
                      <button
                        onClick={() => handleNodeToggle("overmind")}
                        className={`absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group transition-transform hover:scale-110`}
                      >
                        <div
                          className={`w-12 h-12 flex items-center justify-center transition-all ${selectedNodes.includes("overmind") ? "text-[#3A86FF] drop-shadow-[0_0_12px_rgba(58,134,255,0.6)]" : "text-slate-700"}`}
                        >
                          <Hexagon
                            className="w-10 h-10 absolute animate-spin"
                            style={{ animationDuration: "12s" }}
                          />
                          <Hexagon className="w-7 h-7 absolute" />
                          <span className="text-[10px] font-bold font-mono">
                            O
                          </span>
                        </div>
                        <span className="text-[8px] text-[#3A86FF] font-mono tracking-wider mt-1 font-semibold">
                          CORE
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Simulator Metrics (Right 5 Columns) */}
                  <div className="sm:col-span-5 flex flex-col justify-between py-2 space-y-6">
                    {/* Synchrony Power Bar Gauge */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-baseline">
                        <span className="text-[10px] text-slate-400 tracking-wider font-semibold">
                          동기화 파워
                        </span>
                        <span
                          className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#3A86FF] to-[#2EC4B6] font-mono"
                          style={{ fontFamily: "Orbitron, sans-serif" }}
                        >
                          {simulatedPower} MW
                        </span>
                      </div>

                      {/* Bar indicator with dynamic width calculated */}
                      <div className="w-full h-2 bg-slate-900 border border-slate-800 rounded-none overflow-hidden p-0.5">
                        <div
                          className="h-full bg-gradient-to-r from-[#3A86FF] to-[#2EC4B6] transition-all duration-500"
                          style={{
                            width: `${Math.min((simulatedPower / 1740) * 100, 100)}%`,
                          }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-[8px] font-mono text-slate-600">
                        <span>MIN: 120MW</span>
                        <span>MAX EST: 1740MW</span>
                      </div>
                    </div>

                    {/* Realtime strategic forecasting text */}
                    <div className="p-4 bg-[#1C2541]/40 border border-[#3A86FF]/20 rounded-sm space-y-2">
                      <h4 className="text-xs font-semibold text-white flex items-center gap-1.5">
                        <Activity className="w-3.5 h-3.5 text-[#2EC4B6]" />
                        {simulationResult.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                        {simulationResult.desc}
                      </p>
                      <div className="pt-2 border-t border-[#3A86FF]/10 text-[9px] font-mono text-[#2EC4B6] font-bold">
                        {simulationResult.synergy}
                      </div>
                    </div>

                    {/* Active Nodes Summary Chips */}
                    <div className="space-y-1.5">
                      <span className="text-[8px] text-slate-500 tracking-widest font-mono uppercase">
                        ACTIVE PIPELINES
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {selectedNodes.map((nodeId) => (
                          <span
                            key={nodeId}
                            className="px-2 py-0.5 bg-[#0B132B] border border-[#3A86FF]/30 text-[9px] text-[#3A86FF] font-mono rounded-none"
                          >
                            #{nodes[nodeId].name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------- NEWS & RESEARCH (LATEST NEWS / STRATEGY STATION) -------------------- */}
      <section
        id="news"
        className="py-24 border-t border-slate-950 bg-[#0B132B] relative"
      >
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            {/* Left: Latest News (7 Columns) */}
            <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-end mb-8 border-b border-slate-900 pb-4">
                  <h3 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-[#3A86FF] inline-block"></span>
                    최신 소식
                  </h3>
                  <button className="text-xs text-[#3A86FF] hover:underline flex items-center gap-1 font-semibold">
                    더보기
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>

                {/* News Highlight Main Banner Card */}
                <div className="relative overflow-hidden border border-slate-800 bg-[#1C2541]/10 rounded-sm group cursor-pointer mb-8">
                  <div className="absolute top-4 left-4 z-20 px-2 py-0.5 bg-[#3A86FF] text-[10px] font-bold uppercase tracking-wider font-mono">
                    UPDATE
                  </div>

                  {/* Banner Image simulation with clean abstract visual */}
                  <div className="w-full h-48 bg-gradient-to-r from-[#0B132B] to-[#1C2541] flex items-center justify-center border-b border-slate-900 relative">
                    <div className="absolute inset-0 bg-[#3A86FF]/5 group-hover:bg-transparent transition-colors duration-300"></div>
                    <svg
                      className="w-16 h-16 text-[#3A86FF]/20 group-hover:scale-110 transition-transform duration-500"
                      viewBox="0 0 100 100"
                      fill="none"
                      stroke="currentColor"
                    >
                      <polygon
                        points="50,15 90,35 90,75 50,95 10,75 10,35"
                        strokeWidth="1"
                      />
                      <circle cx="50" cy="55" r="15" />
                    </svg>
                  </div>

                  <div className="p-6 space-y-2">
                    <span className="text-[10px] text-slate-500 font-mono">
                      2026.05.20
                    </span>
                    <h4 className="text-lg font-bold text-white group-hover:text-[#3A86FF] transition-colors duration-200">
                      시즌 2: 심연의 질서 대규모 론칭
                    </h4>
                    <p className="text-slate-400 text-xs leading-relaxed font-light">
                      심연의 질서 시즌에서는 한 차원 진보한 서브 리소스를
                      축적하여 턴이 바뀔 때 한 번에 분출하는 새로운 아키타입
                      카드가 대거 수집됩니다.
                    </p>
                  </div>
                </div>

                {/* Small News List Items */}
                <div className="space-y-4">
                  {newsItems.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 border border-slate-900 bg-[#1C2541]/10 hover:border-slate-800 transition-colors duration-200 cursor-pointer rounded-sm"
                      onClick={() =>
                        setModalContent({
                          title: item.title,
                          category: item.category,
                          date: item.date,
                          body: "상세 공지 정보 및 전술 패치 노트 전문은 개발사 공식 로그를 확인해 주시기 바랍니다. 이 패치는 지배적인 체인 콤보의 비직관적인 밸런스를 바로잡는 목적을 지닙니다.",
                        })
                      }
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-[10px] text-slate-500 font-mono">
                          {item.date}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 bg-slate-800 text-slate-400 font-semibold">
                          {item.category}
                        </span>
                        <span className="text-sm text-slate-300 hover:text-white transition-colors">
                          {item.title}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-600" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Strategy Research Station (5 Columns) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div className="w-full h-full border border-slate-900 bg-[#1C2541]/15 p-8 rounded-sm relative overflow-hidden flex flex-col justify-between min-h-[450px]">
                {/* Visual Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#3A86FF]/10 to-transparent rounded-bl-full pointer-events-none"></div>

                <div>
                  <span
                    className="text-xs font-semibold text-[#3A86FF] tracking-widest font-mono uppercase block mb-2"
                    style={{ fontFamily: "Orbitron, sans-serif" }}
                  >
                    // RESEARCH LAB
                  </span>
                  <h3
                    className="text-2xl font-serif text-white mb-4"
                    style={{ fontFamily: "Playfair Display, serif" }}
                  >
                    전략 연구소
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed font-light mb-6">
                    글로벌 전술 연대 및 빌드마스터들이 실시간으로 축적하는 덱
                    데이터를 연구하고 탐구하는 공간입니다. 서로의 전략적 통찰을
                    결합하여 무결점 시너지를 구현하십시오.
                  </p>
                </div>

                {/* Exquisite Static Vector Hexagon Centerpiece representing logic */}
                <div className="my-auto py-4 flex justify-center relative">
                  <div className="relative w-36 h-36 flex items-center justify-center">
                    <div className="absolute inset-0 bg-[#3A86FF]/5 rounded-full filter blur-xl animate-pulse"></div>
                    <Hexagon className="w-32 h-32 text-[#3A86FF]/20 absolute animate-[spin_60s_linear_infinite]" />
                    <Hexagon className="w-24 h-24 text-[#2EC4B6]/30 absolute animate-[spin_35s_linear_infinite_reverse]" />
                    <Hexagon
                      className="w-16 h-16 text-[#3A86FF] absolute"
                      strokeWidth={1.5}
                    />
                    <div className="absolute text-center">
                      <span
                        className="text-[10px] font-bold font-mono tracking-widest text-[#2EC4B6]"
                        style={{ fontFamily: "Orbitron, sans-serif" }}
                      >
                        LAB STATUS
                      </span>
                      <span className="text-xs text-white block font-semibold mt-0.5">
                        SYNAPSE ACTIVE
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <a
                    href="#simulator"
                    className="w-full py-3 border border-[#3A86FF] hover:bg-[#3A86FF] hover:text-white text-xs font-semibold text-center tracking-widest text-[#3A86FF] transition-all duration-300 block uppercase"
                    style={{ fontFamily: "Orbitron, sans-serif" }}
                  >
                    GO TO LAB
                  </a>
                  <p className="text-[10px] text-slate-500 text-center font-mono uppercase">
                    AUTHORITY REQUIRED // STRATEGIST ONLY
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------- COMMUNITY HIGHLIGHTS -------------------- */}
      <section
        id="community"
        className="py-24 border-t border-slate-950 bg-[#0B132B]/75 relative"
      >
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12">
            <div className="space-y-2">
              <span
                className="text-xs font-semibold text-[#2EC4B6] tracking-widest font-mono uppercase block"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                // TACTICAL FEEDS
              </span>
              <h2
                className="text-3xl text-white font-serif"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                커뮤니티 하이라이트
              </h2>
            </div>

            <div className="flex gap-2 mt-4 sm:mt-0">
              <button className="p-2 border border-slate-900 hover:border-slate-700 bg-[#1C2541]/20 hover:bg-[#1C2541]/40 text-slate-400 hover:text-white transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button className="p-2 border border-slate-900 hover:border-slate-700 bg-[#1C2541]/20 hover:bg-[#1C2541]/40 text-slate-400 hover:text-white transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {communityPosts.map((post) => (
              <div
                key={post.id}
                onClick={() =>
                  setModalContent({
                    title: post.title,
                    category: post.tag,
                    date: `작성자: ${post.author}`,
                    body: post.detail,
                  })
                }
                className="bg-[#1C2541]/10 border border-slate-900 hover:border-slate-800 rounded-sm p-6 space-y-6 cursor-pointer hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] px-2.5 py-0.5 border border-slate-800 text-slate-400 font-semibold tracking-wider bg-[#1C2541]/30">
                      {post.tag}
                    </span>
                    <span className="text-xs font-mono text-slate-600">
                      POST #{post.id}03
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-white hover:text-[#3A86FF] transition-colors leading-snug">
                    {post.title}
                  </h4>
                </div>

                <div className="pt-6 border-t border-slate-950/40 flex items-center justify-between">
                  {/* User Profile info */}
                  <div className="flex items-center gap-2.5">
                    <img
                      src={post.avatar}
                      alt={post.author}
                      className="w-6 h-6 rounded-full border border-[#3A86FF]/30 object-cover"
                    />
                    <span className="text-xs font-medium text-slate-400">
                      {post.author}
                    </span>
                  </div>

                  {/* Likes / Upvotes indicator */}
                  <div className="flex items-center gap-3 font-mono text-xs text-slate-500">
                    <span className="flex items-center gap-1 hover:text-[#3A86FF] transition-colors">
                      <Heart className="w-3.5 h-3.5" />
                      {post.upvotes}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageSquare className="w-3.5 h-3.5" />
                      {post.comments}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------- DOWNLOAD & CTA -------------------- */}
      <section
        id="download"
        className="py-24 border-t border-slate-950 bg-gradient-to-b from-[#0B132B] via-[#1C2541]/40 to-[#0B132B] relative overflow-hidden"
      >
        {/* Glow behind the CTA */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#3A86FF]/10 rounded-full filter blur-[120px] pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-6 text-center space-y-8 relative z-10">
          <div className="relative inline-block px-4 py-1.5 border border-[#3A86FF]/40 bg-[#0B132B] rounded-none">
            <span
              className="text-[10px] tracking-widest text-[#3A86FF] font-bold font-mono"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              SECURE LAUNCH PROMPT
            </span>
          </div>

          <h2
            className="text-3xl sm:text-5xl font-serif text-white leading-tight"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            지금, 당신의 전략을 <br />
            실제 전력으로 바꾸십시오
          </h2>

          <p className="text-slate-400 text-sm max-w-lg mx-auto leading-relaxed font-light">
            Overmind의 시냅스 전용 클라이언트를 다운로드하고, 고도로 지능화된
            하드코어 심리전의 영토에 귀하의 영역을 구축하십시오.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              className="w-full sm:w-auto px-8 py-4 bg-[#3A86FF] hover:bg-[#3A86FF]/90 text-sm font-semibold tracking-widest text-white shadow-lg shadow-[#3A86FF]/10 hover:shadow-[#3A86FF]/20 transition-all duration-200 flex items-center justify-center gap-2 group"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              <Download className="w-4 h-4" />
              DOWNLOAD CLIENT
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-transparent border border-slate-800 hover:border-slate-700 text-sm font-medium tracking-wide text-slate-300 hover:text-white transition-all duration-200">
              커뮤니티 전술 포럼 가기
            </button>
          </div>

          <p className="text-[9px] text-slate-500 font-mono uppercase tracking-widest">
            WINDOWS x64 // MACOS ARM // IOS // ANDROID COMPATIBLE
          </p>
        </div>
      </section>

      {/* -------------------- FOOTER -------------------- */}
      <footer className="bg-[#0B132B] border-t border-slate-950 py-16 text-slate-500 text-xs font-sans relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Logo & Bio Column */}
          <div className="md:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center w-8 h-8">
                <Hexagon
                  className="absolute w-7 h-7 text-[#3A86FF]"
                  strokeWidth={1.5}
                />
                <div className="absolute w-1 h-1 bg-white rounded-full"></div>
              </div>
              <span
                className="font-extrabold text-lg tracking-wider text-white font-serif uppercase"
                style={{ fontFamily: "Cinzel, sans-serif" }}
              >
                Overmind
              </span>
            </div>

            <p className="text-slate-500 text-xs leading-relaxed font-light">
              이해와 선택이 곧 성장이 되는 하드코어 전략 전장. 뇌지컬과 축적형
              빌드를 아우르는 지능형 카드 게임 브랜드, 오버마인드.
            </p>

            {/* Social handles links */}
            <div className="flex items-center gap-4 pt-2">
              {["Discord", "YouTube", "X (Twitter)", "Instagram"].map(
                (sns, idx) => (
                  <a
                    key={idx}
                    href={`#${sns}`}
                    className="hover:text-[#3A86FF] transition-colors duration-200 font-semibold tracking-wider text-[10px] uppercase font-mono"
                  >
                    {sns}
                  </a>
                ),
              )}
            </div>
          </div>

          {/* Quick links sitemap */}
          <div className="md:col-span-2 space-y-4">
            <h5
              className="text-xs font-bold text-white tracking-widest uppercase font-mono"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              GAME OVERVIEW
            </h5>
            <ul className="space-y-2 font-light">
              {[
                "게임 개요",
                "시냅스 시스템",
                "코어 키워드",
                "카드 아카이브",
              ].map((lnk, idx) => (
                <li key={idx}>
                  <a
                    href={`#${idx}`}
                    className="hover:text-[#3A86FF] transition-colors"
                  >
                    {lnk}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h5
              className="text-xs font-bold text-white tracking-widest uppercase font-mono"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              STRATEGY LAB
            </h5>
            <ul className="space-y-2 font-light">
              {[
                "데이터 시뮬레이터",
                "글로벌 빌드마스터",
                "시너지 분석 가이드",
                "연대 연구 보고서",
              ].map((lnk, idx) => (
                <li key={idx}>
                  <a
                    href={`#${idx}`}
                    className="hover:text-[#3A86FF] transition-colors"
                  >
                    {lnk}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h5
              className="text-xs font-bold text-white tracking-widest uppercase font-mono"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              COMMUNITY
            </h5>
            <ul className="space-y-2 font-light">
              {[
                "자유 토론장",
                "공략 및 전술 팁",
                "최강 빌드 인증",
                "이벤트 안내",
              ].map((lnk, idx) => (
                <li key={idx}>
                  <a
                    href={`#${idx}`}
                    className="hover:text-[#3A86FF] transition-colors"
                  >
                    {lnk}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h5
              className="text-xs font-bold text-white tracking-widest uppercase font-mono"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              SUPPORT
            </h5>
            <ul className="space-y-2 font-light">
              {[
                "공지사항",
                "자주 묻는 질문(FAQ)",
                "보안 규정 및 헌장",
                "고객지원 문의하기",
              ].map((lnk, idx) => (
                <li key={idx}>
                  <a
                    href={`#${idx}`}
                    className="hover:text-[#3A86FF] transition-colors"
                  >
                    {lnk}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Corporate Legal stuff */}
        <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-slate-950 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px]">
          <p>© 2026 Studio Overmind. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#terms" className="hover:text-[#3A86FF] transition-colors">
              이용약관
            </a>
            <a
              href="#privacy"
              className="hover:text-[#3A86FF] transition-colors"
            >
              개인정보처리방침
            </a>
          </div>
        </div>
      </footer>

      {/* -------------------- DETAIL MODAL SIMULATOR -------------------- */}
      {modalContent && (
        <div className="fixed inset-0 z-50 bg-[#0B132B]/90 backdrop-blur-md flex items-center justify-center p-6 transition-all duration-300 animate-fadeIn">
          <div className="bg-[#1C2541]/90 border border-[#3A86FF]/40 max-w-lg w-full p-6 sm:p-8 rounded-sm relative shadow-2xl">
            <button
              onClick={() => setModalContent(null)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="text-[10px] px-2 py-0.5 bg-[#3A86FF] text-white font-mono uppercase tracking-wider font-semibold block w-max mb-4">
              {modalContent.category}
            </span>

            <h4 className="text-xl font-bold text-white mb-2 leading-snug">
              {modalContent.title}
            </h4>
            <p className="text-xs text-slate-500 font-mono mb-6">
              {modalContent.date}
            </p>

            <div className="space-y-4 text-slate-300 text-sm leading-relaxed font-light border-t border-slate-900/60 pt-6">
              <p>{modalContent.body}</p>
              <p className="text-xs text-slate-400">
                자세한 정보와 다양한 게이머들의 의견을 확인하려면 오버마인드
                클라이언트 전술 분석 모듈을 이용하시기 바랍니다.
              </p>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button
                onClick={() => setModalContent(null)}
                className="px-5 py-2.5 bg-transparent border border-slate-800 hover:border-slate-600 text-xs font-semibold tracking-wider text-slate-300"
              >
                닫기
              </button>
              <button
                onClick={() => {
                  setModalContent(null);
                  window.location.hash = "#simulator";
                }}
                className="px-5 py-2.5 bg-[#3A86FF] text-xs font-semibold tracking-wider text-white"
              >
                연구소 이동
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
