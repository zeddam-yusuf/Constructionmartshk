import React, { useState, useEffect } from 'react';
import architectImg from '../src/assets/images/architect.jpg';
import consultantImg from '../src/assets/images/consultant.jpg';
import rmcImg from '../src/assets/images/rmc_symbol_1790965385502.jpg';
import mepImg from '../src/assets/images/mep_symbol_1791044860644.jpg';

interface Props {
  onComplete: () => void;
  durationSeconds?: number;
}

export const ConstructionRoadmapSplash: React.FC<Props> = ({ 
  onComplete, 
  durationSeconds = 5 
}) => {
  const [secondsLeft, setSecondsLeft] = useState(durationSeconds);
  const [tryDirectImage, setTryDirectImage] = useState(true);

  useEffect(() => {
    const countdown = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(countdown);
          onComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(countdown);
  }, [onComplete]);

  const progressPercent = ((durationSeconds - secondsLeft) / durationSeconds) * 100;

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-between select-none animate-in fade-in duration-300 overflow-hidden px-3 py-2 sm:py-3">
      {/* Top minimal skip control */}
      <div className="w-full max-w-lg flex items-center justify-end shrink-0 px-2">
        <button
          type="button"
          onClick={onComplete}
          className="text-xs font-semibold text-gray-500 hover:text-black bg-gray-100 hover:bg-gray-200 px-3.5 py-1.5 rounded-full transition-all cursor-pointer shadow-xs"
        >
          Skip · {secondsLeft}s
        </button>
      </div>

      {/* Main Roadmap Poster Graphic */}
      <div className="flex-1 flex items-center justify-center w-full max-h-[87vh] my-auto overflow-hidden">
        {tryDirectImage && (
          <img
            src="/roadmap .jpeg"
            alt="Construction Mart - SHK Roadmap"
            className="hidden"
            referrerPolicy="no-referrer"
            onError={() => setTryDirectImage(false)}
          />
        )}

        {/* 1:1 Vector Replica of the Inserted Graphic */}
        <div className="w-full max-w-[430px] aspect-[9/16] max-h-[85vh] bg-white relative flex flex-col justify-between items-center shadow-2xl rounded-2xl border border-gray-150 overflow-hidden p-3.5 sm:p-4">
          {/* Top Title */}
          <div className="text-center pt-1 z-10">
            <h1 className="text-2xl sm:text-[28px] font-black text-[#0B2554] tracking-tight leading-none">
              Construction Mart - SHK
            </h1>
          </div>

          {/* Serpentine Asphalt Road SVG */}
          <svg 
            className="absolute inset-0 w-full h-full pointer-events-none" 
            viewBox="0 0 400 710" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Soft Green Landscape Background */}
            <path d="M 400 710 L 0 710 L 0 0 L 400 0 Z" fill="#FFFFFF" />

            {/* Grass Buffer along Road */}
            <path 
              d="M 420 675 C 270 665, 175 565, 115 480 C 55 390, 80 290, 190 270 C 310 250, 360 170, 240 100 C 180 65, 80 60, -20 60" 
              stroke="#688F4E" 
              strokeWidth="78" 
              strokeLinecap="round" 
            />
            {/* Decorative roadside shrubs */}
            <circle cx="340" cy="650" r="14" fill="#4E7036" opacity="0.9" />
            <circle cx="315" cy="660" r="11" fill="#5F8542" opacity="0.8" />
            <circle cx="205" cy="575" r="12" fill="#4E7036" opacity="0.8" />
            <circle cx="95" cy="510" r="15" fill="#5F8542" opacity="0.9" />
            <circle cx="65" cy="425" r="16" fill="#4E7036" opacity="0.9" />
            <circle cx="50" cy="330" r="13" fill="#5F8542" opacity="0.8" />
            <circle cx="150" cy="245" r="14" fill="#4E7036" opacity="0.8" />
            <circle cx="230" cy="230" r="13" fill="#5F8542" opacity="0.8" />
            <circle cx="325" cy="180" r="15" fill="#4E7036" opacity="0.9" />
            <circle cx="280" cy="90" r="12" fill="#5F8542" opacity="0.8" />
            <circle cx="170" cy="50" r="14" fill="#4E7036" opacity="0.8" />
            <circle cx="90" cy="45" r="12" fill="#5F8542" opacity="0.8" />

            {/* Light Concrete Curb */}
            <path 
              d="M 420 675 C 270 665, 175 565, 115 480 C 55 390, 80 290, 190 270 C 310 250, 360 170, 240 100 C 180 65, 80 60, -20 60" 
              stroke="#E2E8F0" 
              strokeWidth="56" 
              strokeLinecap="round" 
            />

            {/* Asphalt Road Surface */}
            <path 
              d="M 420 675 C 270 665, 175 565, 115 480 C 55 390, 80 290, 190 270 C 310 250, 360 170, 240 100 C 180 65, 80 60, -20 60" 
              stroke="#4A525B" 
              strokeWidth="48" 
              strokeLinecap="round" 
            />

            {/* Road White Center Dashed Markings */}
            <path 
              d="M 420 675 C 270 665, 175 565, 115 480 C 55 390, 80 290, 190 270 C 310 250, 360 170, 240 100 C 180 65, 80 60, -20 60" 
              stroke="#FFFFFF" 
              strokeWidth="2.5" 
              strokeDasharray="9 9" 
              strokeLinecap="round" 
              opacity="0.85"
            />
          </svg>

          {/* 9 Numbered Milestone Circles along the Road */}
          <div className="relative w-full h-full">
            {/* 1. Builder Vision - Project Soch (Bottom Right) */}
            <div className="absolute right-[3%] bottom-[6%] flex flex-col items-center z-10">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-[3px] border-[#C9AB6B] overflow-hidden bg-slate-900 shadow-lg flex items-center justify-center">
                <div className="w-full h-full bg-gradient-to-tr from-slate-900 via-blue-950 to-indigo-700 flex flex-col items-center justify-center p-1 text-center">
                  <span className="text-xl">🏙️</span>
                  <span className="text-[7px] text-blue-200 font-extrabold uppercase">3D Vision</span>
                </div>
              </div>
              <div className="mt-1 bg-white px-2 py-0.5 rounded-lg shadow-md border border-gray-200 text-[9px] sm:text-[10px] font-bold text-gray-900 text-center leading-tight whitespace-nowrap">
                1. Builder Vision -<br />Project Soch
              </div>
            </div>

            {/* 2. Consultant - Design & Calculation (Bottom Center) */}
            <div className="absolute left-[36%] bottom-[16%] flex flex-col items-center z-10">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-[3px] border-[#C9AB6B] overflow-hidden bg-white shadow-lg">
                <img src={consultantImg} alt="Consultant" className="w-full h-full object-cover" />
              </div>
              <div className="mt-1 bg-white px-2 py-0.5 rounded-lg shadow-md border border-gray-200 text-[9px] sm:text-[10px] font-bold text-gray-900 text-center leading-tight whitespace-nowrap">
                2. Consultant -<br />Design & Calculation
              </div>
            </div>

            {/* 3. Architect - Drawing & Plan (Lower Left) */}
            <div className="absolute left-[3%] bottom-[29%] flex flex-col items-center z-10">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-[3px] border-[#C9AB6B] overflow-hidden bg-white shadow-lg">
                <img src={architectImg} alt="Architect" className="w-full h-full object-cover" />
              </div>
              <div className="mt-1 bg-white px-2 py-0.5 rounded-lg shadow-md border border-gray-200 text-[9px] sm:text-[10px] font-bold text-gray-900 text-center leading-tight whitespace-nowrap">
                3. Architect -<br />Drawing & Plan
              </div>
            </div>

            {/* 4. Engineer & Labour Team (Center Left) */}
            <div className="absolute left-[24%] bottom-[43%] flex flex-col items-center z-10">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-[3px] border-[#C9AB6B] overflow-hidden bg-amber-500 shadow-lg flex items-center justify-center">
                <div className="w-full h-full bg-gradient-to-tr from-amber-600 to-yellow-400 flex flex-col items-center justify-center text-white">
                  <span className="text-xl">👷‍♂️</span>
                  <span className="text-[7px] font-black uppercase text-amber-950">Site Crew</span>
                </div>
              </div>
              <div className="mt-1 bg-white px-2 py-0.5 rounded-lg shadow-md border border-gray-200 text-[9px] sm:text-[10px] font-bold text-gray-900 text-center leading-tight whitespace-nowrap">
                4. Engineer & Labour<br />Team
              </div>
            </div>

            {/* 5. RMC - Concrete Labur - Ceclorem (Center) */}
            <div className="absolute left-[48%] bottom-[49%] flex flex-col items-center z-10">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-[3px] border-[#C9AB6B] overflow-hidden bg-white shadow-lg">
                <img src={rmcImg} alt="RMC" className="w-full h-full object-cover" />
              </div>
              <div className="mt-1 bg-white px-2 py-0.5 rounded-lg shadow-md border border-gray-200 text-[9px] sm:text-[10px] font-bold text-gray-900 text-center leading-tight whitespace-nowrap">
                5. RMC - Concrete<br />Labur - Ceclorem
              </div>
            </div>

            {/* 6. MEP Services (Center Right) */}
            <div className="absolute right-[3%] bottom-[59%] flex flex-col items-center z-10">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-[3px] border-[#C9AB6B] overflow-hidden bg-white shadow-lg">
                <img src={mepImg} alt="MEP Services" className="w-full h-full object-cover" />
              </div>
              <div className="mt-1 bg-white px-2 py-0.5 rounded-lg shadow-md border border-gray-200 text-[9px] sm:text-[10px] font-bold text-gray-900 text-center leading-tight whitespace-nowrap">
                6. MEP Services
              </div>
            </div>

            {/* 7. Structure Work in Progress (Upper Right) */}
            <div className="absolute right-[21%] bottom-[69%] flex flex-col items-center z-10">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-[3px] border-[#C9AB6B] overflow-hidden bg-slate-800 shadow-lg flex items-center justify-center">
                <div className="w-full h-full bg-gradient-to-tr from-slate-800 via-stone-700 to-amber-600 flex flex-col items-center justify-center text-white">
                  <span className="text-xl">🏗️</span>
                  <span className="text-[7px] font-black uppercase text-amber-200">Tower Crane</span>
                </div>
              </div>
              <div className="mt-1 bg-white px-2 py-0.5 rounded-lg shadow-md border border-gray-200 text-[9px] sm:text-[10px] font-bold text-gray-900 text-center leading-tight whitespace-nowrap">
                7. Structure Work<br />in Progress
              </div>
            </div>

            {/* 8. Interiors - Modular Kitchen (Upper Left-Center) */}
            <div className="absolute left-[24%] bottom-[77%] flex flex-col items-center z-10">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-[3px] border-[#C9AB6B] overflow-hidden bg-neutral-900 shadow-lg flex items-center justify-center">
                <div className="w-full h-full bg-gradient-to-tr from-neutral-900 via-stone-800 to-amber-700 flex flex-col items-center justify-center text-white">
                  <span className="text-xl">✨</span>
                  <span className="text-[7px] font-black uppercase text-amber-200">Kitchen</span>
                </div>
              </div>
              <div className="mt-1 bg-white px-2 py-0.5 rounded-lg shadow-md border border-gray-200 text-[9px] sm:text-[10px] font-bold text-gray-900 text-center leading-tight whitespace-nowrap">
                8. Interiors -<br />Modular Kitchen
              </div>
            </div>

            {/* 9. Dream Complete - Smart City (Top Left) */}
            <div className="absolute left-[2%] bottom-[84%] flex flex-col items-center z-10">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-[3px] border-[#C9AB6B] overflow-hidden bg-sky-900 shadow-lg flex items-center justify-center">
                <div className="w-full h-full bg-gradient-to-tr from-sky-900 via-blue-800 to-emerald-600 flex flex-col items-center justify-center text-white">
                  <span className="text-xl">🏢</span>
                  <span className="text-[7px] font-black uppercase text-sky-200">Smart City</span>
                </div>
              </div>
              <div className="mt-1 bg-white px-2 py-0.5 rounded-lg shadow-md border border-gray-200 text-[9px] sm:text-[10px] font-bold text-gray-900 text-center leading-tight whitespace-nowrap">
                9. Dream Complete -<br />Smart City
              </div>
            </div>
          </div>

          {/* Bottom Footer Tagline */}
          <div className="text-center pb-1 z-10">
            <p className="text-xs sm:text-sm font-bold text-gray-700">
              From Foundation to Finishing - All in One
            </p>
          </div>
        </div>
      </div>

      {/* Bottom minimal progress bar */}
      <div className="w-full max-w-xs flex flex-col items-center gap-1.5 pb-2 shrink-0">
        <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#D97236] transition-all duration-1000 ease-linear rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <span className="text-[11px] font-medium text-gray-400 tabular-nums">
          Entering Marketplace in {secondsLeft}s
        </span>
      </div>
    </div>
  );
};

export default ConstructionRoadmapSplash;
