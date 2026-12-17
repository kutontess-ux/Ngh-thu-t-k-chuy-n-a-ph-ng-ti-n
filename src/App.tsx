import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CinemaNavRail } from './components/CinemaNavRail';
import { SceneCombInSoil, SceneMinhReturns } from './components/SceneAftermath';
import { SceneBunkerNotebook, SceneBunkerText } from './components/SceneBunkerLetter';
import {
  CH2_GALLERY_1_CARDS,
  CH2_GALLERY_2_CARDS,
  SceneCh2Clothesline,
} from './components/SceneCh2Clothesline';
import {
  SceneCh2Closing,
  SceneCh2CombGift,
  SceneCh2RockPostbox,
} from './components/SceneCh2CombAndPostbox';
import {
  SceneCh2AnPortrait,
  SceneCh2ArchivalPair,
  SceneCh2Hero,
} from './components/SceneCh2Intro';
import {
  SceneCh2MeetMinh,
  SceneCh2NightRoad,
  SceneCh2PushTruck,
  SceneCh2TruckStuck,
} from './components/SceneCh2Meeting';
import {
  SceneCh3BarracksScaleIn,
  SceneCh3CombTease,
  SceneCh3DocParallax,
  SceneCh3HistoricalLetter,
  SceneCh3Narrative1,
  SceneCh3Narrative2,
} from './components/SceneCh3DailyLife';
import { SceneCh3Hero } from './components/SceneCh3Hero';
import {
  Ch3LetterTab,
  Ch3LettersModal,
  SceneCh3BunkerWrite,
  SceneCh3WritingDetail,
} from './components/SceneCh3Letters';
import {
  SceneCh3EmptyPostbox,
  SceneCh3PressedFlower,
  SceneCh3Promise,
  SceneCh3RainWait,
} from './components/SceneCh3Longing';
import { DialogueBeat, SceneMealDialogue } from './components/SceneMealDialogue';
import { SceneMemorial } from './components/SceneMemorial';
import {
  SceneOct31Black,
  SceneOct31Bombing,
  SceneOct31Date,
  SceneOct31Smoke,
} from './components/SceneOct31Sequence';
import { SceneOpening } from './components/SceneOpening';
import { SceneRockPostbox } from './components/SceneRockPostbox';
import { AudioSettingsProvider } from './context/AudioSettingsContext';
import { useBackgroundMusic } from './hooks/useBackgroundMusic';
import { useCinemaNavigation } from './hooks/useCinemaNavigation';

// Map 39 navigation states (0..38) to 37 stacked DOM layers (26..28 share the meal stage)
function getLayerForScene(sceneIndex: number): number {
  if (sceneIndex <= 25) return sceneIndex; // 0..11 Ch2, 12..24 Ch3, 25 Ch4 opening
  if (sceneIndex <= 28) return 26; // 26, 27, 28 share Ch4 meal stage
  return sceneIndex - 2; // 29->27 .. 38->36
}

function CinemaExperience() {
  const ch2Clothesline1ScrollRef = useRef<HTMLDivElement | null>(null);
  const ch2Clothesline2ScrollRef = useRef<HTMLDivElement | null>(null);
  const ch3HeroScrollRef = useRef<HTMLDivElement | null>(null);
  const ch3DocScrollRef = useRef<HTMLDivElement | null>(null);
  const openingScrollRef = useRef<HTMLDivElement | null>(null);
  const memorialScrollRef = useRef<HTMLDivElement | null>(null);

  const [isCh4LetterOpen, setIsCh4LetterOpen] = useState(false);
  const [ch3LettersState, setCh3LettersState] = useState<{
    isOpen: boolean;
    tab: Ch3LetterTab;
  }>({ isOpen: false, tab: 'an' });

  const scrollRefs = useMemo(
    () => ({
      1: ch2Clothesline1ScrollRef,
      9: ch2Clothesline2ScrollRef,
      12: ch3HeroScrollRef,
      14: ch3DocScrollRef,
      25: openingScrollRef,
      38: memorialScrollRef,
    }),
    [],
  );

  const { activeIndex, prevIndex, lastDirection, goTo } = useCinemaNavigation({
    isBlocked: isCh4LetterOpen || ch3LettersState.isOpen,
    scrollRefs,
  });

  useBackgroundMusic(activeIndex);

  const [dipBlackActive, setDipBlackActive] = useState(false);
  const [heldLayer, setHeldLayer] = useState<number | null>(null);

  useEffect(() => {
    const isCh2ToCh3 = activeIndex === 12 && prevIndex === 11 && lastDirection === 'forward';
    const isCh3ToCh4 = activeIndex === 25 && prevIndex === 24 && lastDirection === 'forward';

    if (!isCh2ToCh3 && !isCh3ToCh4) {
      setHeldLayer(null);
      setDipBlackActive(false);
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setHeldLayer(null);
      setDipBlackActive(false);
      return;
    }

    setDipBlackActive(true);
    setHeldLayer(isCh2ToCh3 ? 11 : 24);

    const swapTimer = window.setTimeout(() => {
      setHeldLayer(null);
    }, 1050);

    const endTimer = window.setTimeout(() => {
      setDipBlackActive(false);
    }, 2250);

    return () => {
      window.clearTimeout(swapTimer);
      window.clearTimeout(endTimer);
    };
  }, [activeIndex, prevIndex, lastDirection]);

  const activeLayer = getLayerForScene(activeIndex);
  const prevLayer = getLayerForScene(prevIndex);
  const visualLayer = heldLayer ?? activeLayer;

  const layerClass = (layerIdx: number) => {
    if (layerIdx === visualLayer) return 'cinema-layer is-active';
    if (layerIdx === prevLayer && prevLayer !== visualLayer) return 'cinema-layer is-prev';
    return 'cinema-layer';
  };

  const openCh3Letters = useCallback((tab: Ch3LetterTab) => {
    setCh3LettersState({ isOpen: true, tab });
  }, []);

  const closeCh3Letters = useCallback(() => {
    setCh3LettersState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const advanceFromNotebook = useCallback(() => {
    goTo(31);
  }, [goTo]);

  const advanceToBombing = useCallback(() => {
    goTo(33);
  }, [goTo]);

  const advanceToSmoke = useCallback(() => {
    goTo(34);
  }, [goTo]);

  const advanceToBlack = useCallback(() => {
    goTo(35);
  }, [goTo]);

  const advanceToMinhReturns = useCallback(() => {
    goTo(36);
  }, [goTo]);

  const mealBeat: DialogueBeat = activeIndex <= 26 ? 1 : activeIndex === 27 ? 2 : 3;

  return (
    <>
      <CinemaNavRail activeIndex={activeIndex} onSelectScene={goTo} />

      <main
        className="cinema-viewport"
        aria-label="Những bức thư không dấu bưu điện — Chương 2, Chương 3 và Chương 4"
      >
        {/* ==================== CHƯƠNG 2 (Indices 0..11) ==================== */}

        {/* Layer 0 (Index 0): 2.0 Đường 15A (Mountains drift, smoke, truck approach) */}
        <div
          className={layerClass(0)}
          style={{ '--scene-dur': '1.2s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 0}
        >
          <SceneCh2Hero isActive={activeIndex === 0} />
        </div>

        {/* Layer 1 (Index 1): 2.0.2 Clothesline Archival Gallery 1 (Right-to-Left scroll) */}
        <div
          className={layerClass(1)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 1}
        >
          <SceneCh2Clothesline
            scrollRef={ch2Clothesline1ScrollRef}
            isActive={activeIndex === 1}
            headingId="heading-ch2-gallery-1"
            badgeText="TƯ LIỆU LỊCH SỬ · TUYẾN LỬA 1968"
            headingText="Con đường chiến lược 15A qua Truông Bồn"
            cards={CH2_GALLERY_1_CARDS}
          />
        </div>

        {/* Layer 2 (Index 2): 2.1 An Portrait & Mother's Notebook */}
        <div
          className={layerClass(2)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 2}
        >
          <SceneCh2AnPortrait isActive={activeIndex === 2} />
        </div>

        {/* Layer 3 (Index 3): 2.1.2 TNXP Historical Artifacts Pair */}
        <div
          className={layerClass(3)}
          style={{ '--scene-dur': '1.2s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 3}
        >
          <SceneCh2ArchivalPair />
        </div>

        {/* Layer 4 (Index 4): 2.2.1 Night Road Repair */}
        <div
          className={layerClass(4)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 4}
        >
          <SceneCh2NightRoad isActive={activeIndex === 4} />
        </div>

        {/* Layer 5 (Index 5): 2.2.2 Truck Slides In & Wheel Mud Zoom */}
        <div
          className={layerClass(5)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 5}
        >
          <SceneCh2TruckStuck isActive={activeIndex === 5} />
        </div>

        {/* Layer 6 (Index 6): 2.3 Pushing the Truck ("MỘT - HAI - BA - DÔ!") */}
        <div
          className={layerClass(6)}
          style={{ '--scene-dur': '0.65s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 6}
        >
          <SceneCh2PushTruck isActive={activeIndex === 6} />
        </div>

        {/* Layer 7 (Index 7): 2.4 Meeting Minh & Subsequent Trips */}
        <div
          className={layerClass(7)}
          style={{ '--scene-dur': '0.65s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 7}
        >
          <SceneCh2MeetMinh isActive={activeIndex === 7} />
        </div>

        {/* Layer 8 (Index 8): 2.5 Aluminum Comb Gift */}
        <div
          className={layerClass(8)}
          style={{ '--scene-dur': '0.65s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 8}
        >
          <SceneCh2CombGift isActive={activeIndex === 8} />
        </div>

        {/* Layer 9 (Index 9): 2.5.2 Clothesline Archival Gallery 2 (TNXP Keepsakes) */}
        <div
          className={layerClass(9)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 9}
        >
          <SceneCh2Clothesline
            scrollRef={ch2Clothesline2ScrollRef}
            isActive={activeIndex === 9}
            headingId="heading-ch2-gallery-2"
            badgeText="TƯ LIỆU LỊCH SỬ · KỶ VẬT THANH NIÊN XUNG PHONG"
            headingText="Những kỷ vật gửi lại giữa chiến trường"
            cards={CH2_GALLERY_2_CARDS}
          />
        </div>

        {/* Layer 10 (Index 10): 2.6 Rock Postbox & "BƯU ĐIỆN RIÊNG" */}
        <div
          className={layerClass(10)}
          style={{ '--scene-dur': '0.65s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 10}
        >
          <SceneCh2RockPostbox isActive={activeIndex === 10} />
        </div>

        {/* Layer 11 (Index 11): 2.7 Chapter 2 Closing Quote */}
        <div
          className={layerClass(11)}
          style={{ '--scene-dur': '1.3s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 11}
        >
          <SceneCh2Closing isActive={activeIndex === 11} />
        </div>

        {/* ==================== CHƯƠNG 3 (Indices 12..24) ==================== */}

        {/* Layer 12 (Index 12): CHƯƠNG 3 Cover — Flashlight + Hồi 4 Flying Letter Parallax */}
        <div
          className={layerClass(12)}
          style={
            {
              '--scene-dur': dipBlackActive ? '0s' : '1.2s',
              '--scene-ease': 'ease-in-out',
            } as React.CSSProperties
          }
          aria-hidden={visualLayer !== 12}
        >
          <SceneCh3Hero scrollRef={ch3HeroScrollRef} isActive={activeIndex === 12} />
        </div>

        {/* Layer 13 (Index 13): 3.1.1 Narrative 1 (Dissolve) */}
        <div
          className={layerClass(13)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 13}
        >
          <SceneCh3Narrative1 isActive={activeIndex === 13} />
        </div>

        {/* Layer 14 (Index 14): 3.1.2 Archival TNXP Cards (Sequential Scroll Parallax) */}
        <div
          className={layerClass(14)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 14}
        >
          <SceneCh3DocParallax scrollRef={ch3DocScrollRef} isActive={activeIndex === 14} />
        </div>

        {/* Layer 15 (Index 15): 3.2.1 Narrative 2 (Dissolve) */}
        <div
          className={layerClass(15)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 15}
        >
          <SceneCh3Narrative2 isActive={activeIndex === 15} />
        </div>

        {/* Layer 16 (Index 16): 3.2.2 Barracks Illustration (Scale In) */}
        <div
          className={layerClass(16)}
          style={{ '--scene-dur': '1.2s', '--scene-ease': 'ease-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 16}
        >
          <SceneCh3BarracksScaleIn isActive={activeIndex === 16} />
        </div>

        {/* Layer 17 (Index 17): 3.2.3 Comb Tease Dialogue (Dissolve) */}
        <div
          className={layerClass(17)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 17}
        >
          <SceneCh3CombTease isActive={activeIndex === 17} />
        </div>

        {/* Layer 18 (Index 18): 3.3 Historical Letter of Võ Thị Tần (Dissolve) */}
        <div
          className={layerClass(18)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 18}
        >
          <SceneCh3HistoricalLetter isActive={activeIndex === 18} />
        </div>

        {/* Layer 19 (Index 19): 3.4.1 An Writing in Bunker + Đọc thư (Dissolve) */}
        <div
          className={layerClass(19)}
          style={{ '--scene-dur': '1.3s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 19}
        >
          <SceneCh3BunkerWrite
            isActive={activeIndex === 19}
            isPaused={ch3LettersState.isOpen}
            onOpenLetters={openCh3Letters}
          />
        </div>

        {/* Layer 20 (Index 20): 3.4.2 Writing Detail + Đọc thư (Dissolve) */}
        <div
          className={layerClass(20)}
          style={{ '--scene-dur': '1.3s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 20}
        >
          <SceneCh3WritingDetail
            isActive={activeIndex === 20}
            isPaused={ch3LettersState.isOpen}
            onOpenLetters={openCh3Letters}
          />
        </div>

        {/* Layer 21 (Index 21): 3.5.1 Promise Quote + Letter & Hoa Mua (Dissolve) */}
        <div
          className={layerClass(21)}
          style={{ '--scene-dur': '1.3s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 21}
        >
          <SceneCh3Promise isActive={activeIndex === 21} />
        </div>

        {/* Layer 22 (Index 22): 3.5.2 Pressed Hoa Mua Narrative (Dissolve) */}
        <div
          className={layerClass(22)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 22}
        >
          <SceneCh3PressedFlower isActive={activeIndex === 22} />
        </div>

        {/* Layer 23 (Index 23): 3.6.1 Rainy Wait Narrative (Dissolve) */}
        <div
          className={layerClass(23)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 23}
        >
          <SceneCh3RainWait isActive={activeIndex === 23} />
        </div>

        {/* Layer 24 (Index 24): 3.6.2 Empty Rock Postbox in Rain (Dissolve) */}
        <div
          className={layerClass(24)}
          style={{ '--scene-dur': '1.4s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 24}
        >
          <SceneCh3EmptyPostbox isActive={activeIndex === 24} />
        </div>

        {/* ==================== CHƯƠNG 4 (Indices 25..38) ==================== */}

        {/* Layer 25 (Index 25): 4.0 Ngày 30/10/1968 — scrollable */}
        <div
          className={layerClass(25)}
          style={
            {
              '--scene-dur': dipBlackActive ? '0s' : '1.3s',
              '--scene-ease': 'ease-in-out',
            } as React.CSSProperties
          }
          aria-hidden={visualLayer !== 25}
        >
          <SceneOpening
            scrollRef={openingScrollRef}
            isActive={activeIndex === 25}
            isPaused={heldLayer !== null}
          />
        </div>

        {/* Layer 26 (Indices 26, 27, 28): 4.1.1 Bữa cơm — fixed stage with 3 in-place dialogue beats */}
        <div
          className={layerClass(26)}
          style={{ '--scene-dur': '1.1s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 26}
        >
          <SceneMealDialogue
            beat={mealBeat}
            isActive={activeIndex >= 26 && activeIndex <= 28}
          />
        </div>

        {/* Layer 27 (Index 29): 4.2.1 Bunker text */}
        <div
          className={layerClass(27)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 27}
        >
          <SceneBunkerText isActive={activeIndex === 29} />
        </div>

        {/* Layer 28 (Index 30): 4.2.1 Bunker notebook + Flashlight + Thư tay modal */}
        <div
          className={layerClass(28)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 28}
        >
          <SceneBunkerNotebook
            onAdvanceScene={advanceFromNotebook}
            onLetterOpenChange={setIsCh4LetterOpen}
          />
        </div>

        {/* Layer 29 (Index 31): 4.2.2 Rock postbox illustrated scene */}
        <div
          className={layerClass(29)}
          style={{ '--scene-dur': '2.2s', '--scene-ease': 'ease-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 29}
        >
          <SceneRockPostbox isActive={activeIndex === 31} />
        </div>

        {/* Layer 30 (Index 32): 4.3.1 -> 4.3.2 Ngày 31/10/1968 */}
        <div
          className={layerClass(30)}
          style={{ '--scene-dur': '1.4s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 30}
        >
          <SceneOct31Date isActive={activeIndex === 32} onComplete={advanceToBombing} />
        </div>

        {/* Layer 31 (Index 33): 4.3.3 Bombing video / scene */}
        <div
          className={layerClass(31)}
          style={{ '--scene-dur': '2s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 31}
        >
          <SceneOct31Bombing isActive={activeIndex === 33} onComplete={advanceToSmoke} />
        </div>

        {/* Layer 32 (Index 34): S08.5 Smoke engulfing rock postbox */}
        <div
          className={layerClass(32)}
          style={{ '--scene-dur': '1.6s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 32}
        >
          <SceneOct31Smoke isActive={activeIndex === 34} onComplete={advanceToBlack} />
        </div>

        {/* Layer 33 (Index 35): 4.3.4 Black dissolve (5s ease-out + 3s silence) */}
        <div
          className={layerClass(33)}
          style={{ '--scene-dur': '5s', '--scene-ease': 'ease-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 33}
        >
          <SceneOct31Black isActive={activeIndex === 35} onComplete={advanceToMinhReturns} />
        </div>

        {/* Layer 34 (Index 36): S10 Minh returns to old hoa mua tree — 2.2s dissolve */}
        <div
          className={layerClass(34)}
          style={{ '--scene-dur': '2.2s', '--scene-ease': 'ease-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 34}
        >
          <SceneMinhReturns isActive={activeIndex === 36} />
        </div>

        {/* Layer 35 (Index 37): S11 Silver comb in red soil */}
        <div
          className={layerClass(35)}
          style={{ '--scene-dur': '1.6s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 35}
        >
          <SceneCombInSoil isActive={activeIndex === 37} />
        </div>

        {/* Layer 36 (Index 38): 4.3.4 Memorial 13 martyrs & Bà Trần Thị Thông — scrollable */}
        <div
          className={layerClass(36)}
          style={{ '--scene-dur': '1.6s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 36}
        >
          <SceneMemorial scrollRef={memorialScrollRef} isActive={activeIndex === 38} />
        </div>
        <div
          className={`chapter-dip-curtain ${dipBlackActive ? 'is-active' : ''}`}
          aria-hidden="true"
        />
      </main>

      <Ch3LettersModal
        isOpen={ch3LettersState.isOpen}
        activeTab={ch3LettersState.tab}
        onClose={closeCh3Letters}
      />
    </>
  );
}

export function App() {
  return (
    <AudioSettingsProvider>
      <CinemaExperience />
    </AudioSettingsProvider>
  );
}

export default App;
