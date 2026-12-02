import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import { OnsenEngine } from './onsen/OnsenEngine';
import { FACILITY_COSTS, HudSnapshot, MAINTENANCE_COSTS } from './onsen/types';

type DockTab = 'facilities' | 'maintenance';

const INITIAL_HUD: HudSnapshot = {
  coins: 120,
  stars: 1.0,
  guestCount: 0,
  maxGuests: 6,
  yuzuLevel: 0,
  teaLevel: 0,
  chairLevel: 0,
  maxFacilityLevel: 3,
  staffLevel: 1,
  maxStaffLevel: 3,
  waterCleanliness: 96,
  tidiness: 94,
  upkeepCost: 18,
  upkeepSecondsLeft: 15,
  isChangingWater: false,
  isNight: false,
  yuzuFeverTimer: 0,
  yuzuCooldown: 0,
  isStackingBonus: false,
  maxStackHeight: 0,
  soundEnabled: true,
};

export default function App() {
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<OnsenEngine | null>(null);

  const [hud, setHud] = useState<HudSnapshot>(INITIAL_HUD);
  const [toast, setToast] = useState<string>('');
  const [toastVisible, setToastVisible] = useState(false);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<DockTab>('facilities');
  const [contextLost, setContextLost] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const mountEl = canvasMountRef.current;
    if (!mountEl) return;

    const engine = new OnsenEngine(mountEl, {
      onHudUpdate: (snapshot) => setHud(snapshot),
      onToast: (msg) => {
        setToast(msg);
        setToastVisible(true);
        if (toastTimerRef.current !== null) {
          window.clearTimeout(toastTimerRef.current);
        }
        toastTimerRef.current = window.setTimeout(() => {
          setToastVisible(false);
        }, 2400);
      },
      onContextLostChange: (lost) => setContextLost(lost),
    });

    engineRef.current = engine;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'h' || e.key === 'H') {
        setDockCollapsed((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  const renderFacilityButton = (
    key: 'yuzu' | 'tea' | 'chair',
    emoji: string,
    title: string,
    desc: string,
    level: number,
    bgClass: string,
    onClick: () => void,
  ) => {
    const isMax = level >= hud.maxFacilityLevel;
    const cost = isMax ? 0 : FACILITY_COSTS[key][level];
    const disabled = isMax || hud.coins < cost;

    return (
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        className={`relative flex min-w-[152px] flex-col items-center justify-center gap-0.5 rounded-[20px] border-[3px] border-[#5A3E2B] px-3.5 py-2 text-[#5A3E2B] shadow-[0_4px_0_#BFA58E] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[0_1px_0_#BFA58E] disabled:cursor-not-allowed disabled:opacity-70 disabled:grayscale-[0.35] disabled:hover:translate-y-0 ${bgClass}`}
      >
        <span className="absolute top-1.5 right-2 rounded-lg bg-[#5A3E2B] px-1.5 py-0.5 text-[10px] font-extrabold text-[#FFFDF5] tabular-nums">
          {isMax ? 'MAX' : `Lv.${level}`}
        </span>
        <span className="flex items-center gap-1 pr-6 text-[14px] font-extrabold whitespace-nowrap">
          <span>{emoji}</span>
          <span>{title}</span>
        </span>
        <span className="text-[11px] font-bold text-[#785842] whitespace-nowrap">{desc}</span>
        <span className="mt-0.5 rounded-xl border-2 border-[#5A3E2B] bg-[#FFFDF5] px-2.5 py-0.5 text-[12px] font-black text-[#D96B27] tabular-nums whitespace-nowrap">
          {isMax ? '已達最高級' : `💰 ${cost}`}
        </span>
      </button>
    );
  };

  const staffIsMax = hud.staffLevel >= hud.maxStaffLevel;
  const staffUpgradeCost = staffIsMax ? 0 : MAINTENANCE_COSTS.staffUpgrade[hud.staffLevel];
  const waterLow = hud.waterCleanliness < 45;
  const tidinessLow = hud.tidiness < 45;

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#FFF4E4]">
      {/* Dedicated WebGL Mount Container */}
      <div ref={canvasMountRef} className="fixed inset-0 z-0 h-full w-full" />

      {/* Context Lost Fallback */}
      {contextLost && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-[#FFF4E4]/95 p-6">
          <div className="rounded-3xl border-[3px] border-[#5A3E2B] bg-[#FFFDF5] px-8 py-6 text-center shadow-[0_6px_0_#CBB59D]">
            <p className="text-lg font-black text-[#5A3E2B]">3D 畫面暫時中斷</p>
            <p className="mt-1 text-sm font-bold text-[#785842]">
              正在重新連線暖呼呼溫泉的 WebGL 繪圖環境…
            </p>
          </div>
        </div>
      )}

      {/* Top HUD Overlay */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-10 flex flex-col gap-2 p-3.5 sm:px-5">
        <div className="flex flex-wrap items-start justify-between gap-2.5">
          {/* Left: Title & Clean Stats Bar */}
          <div className="pointer-events-auto flex flex-wrap items-center gap-2.5">
            <div className="hidden items-center gap-1.5 rounded-[24px] border-[3px] border-[#5A3E2B] bg-gradient-to-br from-[#FFE4EC] to-[#FFF7D6] px-4 py-1.5 text-[15px] font-black tracking-wide text-[#5A3E2B] shadow-[0_4px_0_#CBB59D] xl:flex whitespace-nowrap">
              <span aria-hidden="true">♨️</span>
              <span>角落小夥伴：暖呼呼溫泉</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-[24px] border-[3px] border-[#5A3E2B] bg-[#FFFDF5] px-4 py-1.5 text-[13px] font-extrabold text-[#5A3E2B] shadow-[0_4px_0_#CBB59D] sm:text-[14px]">
              <span className="flex items-center gap-1 whitespace-nowrap">
                <span className="text-[#785842]">金幣</span>
                <span className="text-[15px] font-black text-[#D96B27] tabular-nums">
                  {hud.coins}
                </span>
              </span>
              <span className="text-[#CBB59D]" aria-hidden="true">
                ·
              </span>
              <span className="flex items-center gap-1 whitespace-nowrap">
                <span className="text-[#785842]">星級</span>
                <span className="text-[15px] font-black text-[#D96B27] tabular-nums">
                  {hud.stars.toFixed(1)}
                </span>
              </span>
              <span className="text-[#CBB59D]" aria-hidden="true">
                ·
              </span>
              <span className="flex items-center gap-1 whitespace-nowrap">
                <span className="text-[#785842]">客人</span>
                <span className="text-[15px] font-black text-[#D96B27] tabular-nums">
                  {hud.guestCount}/{hud.maxGuests}
                </span>
              </span>
              <span className="text-[#CBB59D]" aria-hidden="true">
                ·
              </span>
              <span className="flex items-center gap-1 whitespace-nowrap">
                <span className="text-[#785842]">水質</span>
                <span
                  className={`text-[15px] font-black tabular-nums ${
                    waterLow ? 'text-[#C92A2A]' : 'text-[#1864AB]'
                  }`}
                >
                  {hud.waterCleanliness}%
                </span>
              </span>
              <span className="text-[#CBB59D]" aria-hidden="true">
                ·
              </span>
              <span className="flex items-center gap-1 whitespace-nowrap">
                <span className="text-[#785842]">整潔</span>
                <span
                  className={`text-[15px] font-black tabular-nums ${
                    tidinessLow ? 'text-[#C92A2A]' : 'text-[#2B8A3E]'
                  }`}
                >
                  {hud.tidiness}%
                </span>
              </span>
              <span className="hidden text-[#CBB59D] sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="hidden items-center gap-1 whitespace-nowrap sm:flex">
                <span className="text-[#785842]">維護費</span>
                <span className="text-[14px] font-black text-[#9C4221] tabular-nums">
                  -{hud.upkeepCost} / {hud.upkeepSecondsLeft}s
                </span>
              </span>
            </div>
          </div>

          {/* Right: Day/Night & Audio Toggles */}
          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => engineRef.current?.toggleNight()}
              className={`flex cursor-pointer items-center gap-1.5 rounded-[24px] border-[3px] px-4 py-1.5 text-[14px] font-extrabold transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0.5 whitespace-nowrap ${
                hud.isNight
                  ? 'border-[#182342] bg-[#283C6E] text-[#FFEAA7] shadow-[0_4px_0_#141E38]'
                  : 'border-[#5A3E2B] bg-[#FFF3D1] text-[#5A3E2B] shadow-[0_4px_0_#CBB59D]'
              }`}
            >
              {hud.isNight ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              <span>{hud.isNight ? '切換白天暖陽' : '切換夜間點燈'}</span>
            </button>

            <button
              type="button"
              onClick={() => engineRef.current?.toggleSound()}
              aria-label={hud.soundEnabled ? '關閉音效' : '開啟音效'}
              title={hud.soundEnabled ? '關閉音效' : '開啟音效'}
              className="flex cursor-pointer items-center justify-center rounded-[24px] border-[3px] border-[#5A3E2B] bg-[#FFF3D1] p-2 text-[#5A3E2B] shadow-[0_4px_0_#CBB59D] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0.5"
            >
              {hud.soundEnabled ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4 text-[#9B7A62]" />
              )}
            </button>
          </div>
        </div>

        {/* Active Mechanic & Maintenance Warning Banners */}
        {(hud.isStackingBonus || hud.yuzuFeverTimer > 0 || waterLow || tidinessLow) && (
          <div className="pointer-events-none mt-1 flex flex-col items-center gap-1.5">
            {hud.isStackingBonus && (
              <div className="flex items-center gap-2 rounded-[20px] border-[3px] border-[#5A3E2B] bg-[#FFF1D0] px-4 py-1 text-[13px] font-black text-[#B85214] shadow-[0_3px_0_#CBB59D] tabular-nums">
                <span aria-hidden="true">🍡</span>
                <span>
                  角落疊疊樂 ({hud.maxStackHeight}層) 發動中！金幣產出速度 2 倍速！
                </span>
              </div>
            )}
            {hud.yuzuFeverTimer > 0 && (
              <div className="flex items-center gap-2 rounded-[20px] border-[3px] border-[#5A3E2B] bg-[#FFF9C4] px-4 py-1 text-[13px] font-black text-[#A66500] shadow-[0_3px_0_#CBB59D] tabular-nums">
                <span aria-hidden="true">🍊</span>
                <span>
                  暖呼呼柚子溫泉祭典！愛心噴發加速 ({Math.ceil(hud.yuzuFeverTimer)}s)
                </span>
              </div>
            )}
            {(waterLow || tidinessLow) && (
              <div className="flex items-center gap-2 rounded-[20px] border-[3px] border-[#5A3E2B] bg-[#FFE3E3] px-4 py-1 text-[13px] font-black text-[#A61E1E] shadow-[0_3px_0_#CBB59D]">
                <span aria-hidden="true">⚠️</span>
                <span>
                  {waterLow && tidinessLow
                    ? '溫泉水混濁且庭園落葉較多，小費收益暫時下降，請整理與換水！'
                    : waterLow
                      ? '溫泉水質偏低，請更換溫泉水以維持星級與小費！'
                      : '庭園落葉較多，整理打掃後可提升評價！'}
                </span>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Toast Notification */}
      <div
        className={`pointer-events-none fixed top-20 left-1/2 z-20 -translate-x-1/2 rounded-[20px] border-[3px] border-[#5A3E2B] bg-[#FFFDF5] px-4 py-1.5 text-[13px] font-black text-[#5A3E2B] shadow-[0_4px_0_#CBB59D] transition-all duration-200 whitespace-nowrap ${
          toastVisible ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'
        }`}
      >
        {toast}
      </div>

      {/* Camera Hint */}
      {!dockCollapsed && (
        <div className="pointer-events-none fixed bottom-36 left-4 z-10 hidden rounded-2xl border-2 border-[#5A3E2B] bg-[#FFFDF5]/95 px-3 py-1 text-[12px] font-bold text-[#6E503B] shadow-[0_2px_0_#CBB59D] lg:block">
          拖曳旋轉 360° · 滾輪縮放 · 右鍵平移 · H 鍵收合面板
        </div>
      )}

      {/* Collapsible Unified Bottom Control Dock */}
      <div
        className={`pointer-events-none fixed inset-x-0 bottom-0 z-10 flex flex-col items-center px-3 pb-3.5 transition-transform duration-300 ease-out ${
          dockCollapsed ? 'translate-y-[calc(100%-42px)]' : 'translate-y-0'
        }`}
      >
        {/* Dock Tab Bar + Collapse Button */}
        <div className="pointer-events-auto mb-1.5 flex items-center gap-1.5">
          <div className="flex items-center gap-1 rounded-full border-2 border-[#5A3E2B] bg-[#FFFDF5] p-0.5 shadow-[0_3px_0_#CBB59D]">
            <button
              type="button"
              onClick={() => {
                setActiveTab('facilities');
                if (dockCollapsed) setDockCollapsed(false);
              }}
              className={`cursor-pointer rounded-full px-3.5 py-1 text-[12px] font-extrabold transition-colors whitespace-nowrap ${
                activeTab === 'facilities'
                  ? 'bg-[#FFE0EA] text-[#5A3E2B]'
                  : 'text-[#785842] hover:text-[#5A3E2B]'
              }`}
            >
              🏯 設施與祭典
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('maintenance');
                if (dockCollapsed) setDockCollapsed(false);
              }}
              className={`cursor-pointer rounded-full px-3.5 py-1 text-[12px] font-extrabold transition-colors whitespace-nowrap ${
                activeTab === 'maintenance'
                  ? 'bg-[#D6F4FF] text-[#1864AB]'
                  : 'text-[#785842] hover:text-[#5A3E2B]'
              }`}
            >
              🧹 維護與管理
            </button>
          </div>

          <button
            type="button"
            onClick={() => setDockCollapsed((prev) => !prev)}
            className="flex cursor-pointer items-center gap-1 rounded-full border-2 border-[#5A3E2B] bg-[#FFFDF5] px-3 py-1 text-[12px] font-extrabold text-[#5A3E2B] shadow-[0_3px_0_#CBB59D] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap"
          >
            {dockCollapsed ? (
              <>
                <ChevronUp className="h-3.5 w-3.5" />
                <span>展開</span>
              </>
            ) : (
              <>
                <ChevronDown className="h-3.5 w-3.5" />
                <span>收合</span>
              </>
            )}
          </button>
        </div>

        <div className="pointer-events-auto flex max-w-[96vw] flex-wrap items-stretch justify-center gap-2.5 rounded-[28px] border-[3.5px] border-[#5A3E2B] bg-[#FFFDF5]/96 px-3.5 py-2.5 shadow-[0_6px_0_#CBB59D,0_10px_24px_rgba(90,62,43,0.2)]">
          {activeTab === 'facilities' ? (
            <>
              {renderFacilityButton(
                'yuzu',
                '🍊',
                '加蓋柚子溫泉',
                '泡湯金幣收益 +50%',
                hud.yuzuLevel,
                'bg-[#FFF2B2]',
                () => engineRef.current?.buildYuzu(),
              )}

              {renderFacilityButton(
                'tea',
                '🍡',
                '抹茶糰子茶攤',
                '自動增加額外小費',
                hud.teaLevel,
                'bg-[#DCF4CE]',
                () => engineRef.current?.buildTea(),
              )}

              {renderFacilityButton(
                'chair',
                '💆',
                '擺放按摩椅',
                '休憩加碼與評價提升',
                hud.chairLevel,
                'bg-[#FFE0EA]',
                () => engineRef.current?.buildChair(),
              )}

              <button
                type="button"
                onClick={() => engineRef.current?.triggerYuzuFever()}
                disabled={hud.yuzuCooldown > 0}
                className="flex min-w-[158px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[20px] border-[3px] border-[#5A3E2B] bg-gradient-to-br from-[#FFD36E] to-[#FFB76B] px-4 py-2 text-[#5A3E2B] shadow-[0_4px_0_#BFA58E] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[0_1px_0_#BFA58E] disabled:cursor-not-allowed disabled:opacity-70 disabled:grayscale-[0.35] disabled:hover:translate-y-0"
              >
                <span className="flex items-center gap-1 text-[14px] font-extrabold whitespace-nowrap">
                  <span aria-hidden="true">✨</span>
                  <span>投放溫泉柚子</span>
                </span>
                <span className="text-[11px] font-bold text-[#785842] whitespace-nowrap">
                  愛心噴發與泡湯加速
                </span>
                <span className="mt-0.5 rounded-xl border-2 border-[#5A3E2B] bg-[#FFFDF5] px-2.5 py-0.5 text-[12px] font-black text-[#D96B27] tabular-nums whitespace-nowrap">
                  {hud.yuzuCooldown > 0
                    ? `冷卻中 ${Math.ceil(hud.yuzuCooldown)}s`
                    : '免費發動！'}
                </span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => engineRef.current?.changeWater()}
                disabled={hud.isChangingWater || hud.coins < MAINTENANCE_COSTS.changeWater}
                className="flex min-w-[158px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[20px] border-[3px] border-[#5A3E2B] bg-[#D6F4FF] px-3.5 py-2 text-[#5A3E2B] shadow-[0_4px_0_#BFA58E] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[0_1px_0_#BFA58E] disabled:cursor-not-allowed disabled:opacity-70 disabled:grayscale-[0.35] disabled:hover:translate-y-0"
              >
                <span className="flex items-center gap-1 text-[14px] font-extrabold whitespace-nowrap">
                  <span aria-hidden="true">💧</span>
                  <span>更換溫泉水</span>
                </span>
                <span className="text-[11px] font-bold text-[#3D5A73] whitespace-nowrap">
                  排水注入新泉（目前 {hud.waterCleanliness}%）
                </span>
                <span className="mt-0.5 rounded-xl border-2 border-[#5A3E2B] bg-[#FFFDF5] px-2.5 py-0.5 text-[12px] font-black text-[#1864AB] tabular-nums whitespace-nowrap">
                  {hud.isChangingWater ? '換水中…' : `💰 ${MAINTENANCE_COSTS.changeWater}`}
                </span>
              </button>

              <button
                type="button"
                onClick={() => engineRef.current?.tidyCourtyard()}
                disabled={hud.coins < MAINTENANCE_COSTS.tidyCourtyard}
                className="flex min-w-[158px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[20px] border-[3px] border-[#5A3E2B] bg-[#DCF4CE] px-3.5 py-2 text-[#5A3E2B] shadow-[0_4px_0_#BFA58E] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[0_1px_0_#BFA58E] disabled:cursor-not-allowed disabled:opacity-70 disabled:grayscale-[0.35] disabled:hover:translate-y-0"
              >
                <span className="flex items-center gap-1 text-[14px] font-extrabold whitespace-nowrap">
                  <span aria-hidden="true">🧹</span>
                  <span>整理庭園打掃</span>
                </span>
                <span className="text-[11px] font-bold text-[#3D6437] whitespace-nowrap">
                  清掃落葉與擦拭榻榻米（{hud.tidiness}%）
                </span>
                <span className="mt-0.5 rounded-xl border-2 border-[#5A3E2B] bg-[#FFFDF5] px-2.5 py-0.5 text-[12px] font-black text-[#2B8A3E] tabular-nums whitespace-nowrap">
                  💰 {MAINTENANCE_COSTS.tidyCourtyard}
                </span>
              </button>

              <button
                type="button"
                onClick={() => engineRef.current?.upgradeStaff()}
                disabled={staffIsMax || hud.coins < staffUpgradeCost}
                className="relative flex min-w-[162px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[20px] border-[3px] border-[#5A3E2B] bg-[#FFE8CC] px-3.5 py-2 text-[#5A3E2B] shadow-[0_4px_0_#BFA58E] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[0_1px_0_#BFA58E] disabled:cursor-not-allowed disabled:opacity-70 disabled:grayscale-[0.35] disabled:hover:translate-y-0"
              >
                <span className="absolute top-1.5 right-2 rounded-lg bg-[#5A3E2B] px-1.5 py-0.5 text-[10px] font-extrabold text-[#FFFDF5] tabular-nums">
                  {staffIsMax ? 'MAX' : `Lv.${hud.staffLevel}`}
                </span>
                <span className="flex items-center gap-1 pr-6 text-[14px] font-extrabold whitespace-nowrap">
                  <span aria-hidden="true">🧑‍🔧</span>
                  <span>培訓管理員</span>
                </span>
                <span className="text-[11px] font-bold text-[#785842] whitespace-nowrap">
                  提升自動清掃與換水效率
                </span>
                <span className="mt-0.5 rounded-xl border-2 border-[#5A3E2B] bg-[#FFFDF5] px-2.5 py-0.5 text-[12px] font-black text-[#D96B27] tabular-nums whitespace-nowrap">
                  {staffIsMax ? '已達最高級' : `💰 ${staffUpgradeCost}`}
                </span>
              </button>

              <div className="flex min-w-[175px] flex-col justify-center gap-0.5 rounded-[20px] border-[3px] border-[#5A3E2B] bg-[#FFF8EB] px-3.5 py-2 text-[#5A3E2B]">
                <span className="text-[12px] font-black text-[#5A3E2B] whitespace-nowrap">
                  📋 定期維護管理費（每 15 秒）
                </span>
                <span className="text-[11px] font-bold text-[#785842] tabular-nums whitespace-nowrap">
                  水電柴火 10 · 設施 {(hud.yuzuLevel + hud.teaLevel + hud.chairLevel) * 5} · 薪資 {hud.staffLevel * 8}
                </span>
                <span className="text-[12px] font-black text-[#9C4221] tabular-nums whitespace-nowrap">
                  本期扣款 -{hud.upkeepCost} 💰（倒數 {hud.upkeepSecondsLeft}s）
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
