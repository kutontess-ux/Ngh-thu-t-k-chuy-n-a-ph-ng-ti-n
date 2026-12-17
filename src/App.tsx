import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CinemaNavRail } from './components/CinemaNavRail';
import { SceneCombInSoil, SceneMinhReturns } from './components/SceneAftermath';
import { SceneBunkerNotebook, SceneBunkerText } from './components/SceneBunkerLetter';
import { CH2_GALLERY_2_CARDS, SceneCh2Clothesline } from './components/SceneCh2Clothesline';
import {
  SceneCh2CombCloseup,
  SceneCh2CombDialogue,
  SceneCh2CombIntro,
  SceneCh2PostboxDialogueClosing,
  SceneCh2RockPostbox,
} from './components/SceneCh2CombAndPostbox';
import {
  SceneCh2AnPortrait,
  SceneCh2ArchivalPair,
  SceneCh2Hero,
  SceneCh2KheGiao,
  SceneCh2NotebookOpen,
  SceneCh2RouteMap,
} from './components/SceneCh2Intro';
import {
  SceneCh2MeetDialogue,
  SceneCh2NightRoad,
  SceneCh2PushAction,
  SceneCh2PushDialogue,
  SceneCh2TruckStuck,
} from './components/SceneCh2Meeting';
import {
  SceneCh2ConvoyDocsParallax,
  SceneCh2RoadDocsParallax,
} from './components/SceneCh2ParallaxDocs';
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
import { SCENE_INDEX_OFFSET, useCinemaNavigation } from './hooks/useCinemaNavigation';
import {
  SceneCh1Cover,
  SceneCh1Notebook,
  SceneCh1Sunlight,
  SceneCh1Table,
} from './components/SceneCh1Prologue';
import {
  SceneCh5Cover,
  SceneCh5Flower,
  SceneCh5OldMinh,
  SceneCh5Today,
  SceneCh5Tribute,
} from './components/SceneCh5Epilogue';

// Map story states (-5..50) to stacked DOM layers (1.3/1.4 share -2, Ch4 meal 33..35 share 33)
// Ch1 -5..-1 -> layers -5..-2, Ch5 46..50 -> layers 44..48
function getLayerForScene(sceneIndex: number): number {
  if (sceneIndex === -1) return -2; // 1.3 & 1.4 share notebook stage
  if (sceneIndex <= 32) return sceneIndex; // -5..-2 Ch1, 0..18 Ch2, 19..31 Ch3, 32 Ch4 opening
  if (sceneIndex <= 35) return 33; // 33, 34, 35 share Ch4 meal stage
  return sceneIndex - 2; // 36->34 .. 50->48
}

function CinemaExperience() {
  const ch2Doc1ScrollRef = useRef<HTMLDivElement | null>(null);
  const ch2Doc2ScrollRef = useRef<HTMLDivElement | null>(null);
  const ch2ClotheslineScrollRef = useRef<HTMLDivElement | null>(null);
  const ch3HeroScrollRef = useRef<HTMLDivElement | null>(null);
  const ch3DocScrollRef = useRef<HTMLDivElement | null>(null);
  const openingScrollRef = useRef<HTMLDivElement | null>(null);
  const memorialScrollRef = useRef<HTMLDivElement | null>(null);
  const ch5TodayScrollRef = useRef<HTMLDivElement | null>(null);

  const [isCh4LetterOpen, setIsCh4LetterOpen] = useState(false);
  const [ch3LettersState, setCh3LettersState] = useState<{
    isOpen: boolean;
    tab: Ch3LetterTab;
  }>({ isOpen: false, tab: 'an' });

  const scrollRefs = useMemo(
    () => ({
      [7 + SCENE_INDEX_OFFSET]: ch2Doc1ScrollRef,
      [12 + SCENE_INDEX_OFFSET]: ch2Doc2ScrollRef,
      [16 + SCENE_INDEX_OFFSET]: ch2ClotheslineScrollRef,
      [19 + SCENE_INDEX_OFFSET]: ch3HeroScrollRef,
      [21 + SCENE_INDEX_OFFSET]: ch3DocScrollRef,
      [32 + SCENE_INDEX_OFFSET]: openingScrollRef,
      [45 + SCENE_INDEX_OFFSET]: memorialScrollRef,
      [47 + SCENE_INDEX_OFFSET]: ch5TodayScrollRef,
    }),
    [],
  );

  const nav = useCinemaNavigation({
    isBlocked: isCh4LetterOpen || ch3LettersState.isOpen,
    scrollRefs,
  });
  // Story indices: Ch1 = -5..-1, Ch2..Ch4 = 0..45 (unchanged), Ch5 = 46..50
  const activeIndex = nav.activeIndex - SCENE_INDEX_OFFSET;
  const prevIndex = nav.prevIndex - SCENE_INDEX_OFFSET;
  const lastDirection = nav.lastDirection;
  const rawGoTo = nav.goTo;
  const goTo = useCallback(
    (storyIndex: number) => rawGoTo(storyIndex + SCENE_INDEX_OFFSET),
    [rawGoTo],
  );

  useBackgroundMusic(activeIndex);

  const [dipBlackActive, setDipBlackActive] = useState(false);
  const [heldLayer, setHeldLayer] = useState<number | null>(null);

  useEffect(() => {
    const isCh2ToCh3 = activeIndex === 19 && prevIndex === 18 && lastDirection === 'forward';
    const isCh3ToCh4 = activeIndex === 32 && prevIndex === 31 && lastDirection === 'forward';
    const isCh1ToCh2 = activeIndex === 0 && prevIndex === -1 && lastDirection === 'forward';
    const isCh4ToCh5 = activeIndex === 46 && prevIndex === 45 && lastDirection === 'forward';

    if (!isCh2ToCh3 && !isCh3ToCh4 && !isCh1ToCh2 && !isCh4ToCh5) {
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
    setHeldLayer(isCh2ToCh3 ? 18 : isCh3ToCh4 ? 31 : isCh1ToCh2 ? -2 : 43);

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
    goTo(38);
  }, [goTo]);

  const advanceToBombing = useCallback(() => {
    goTo(40);
  }, [goTo]);

  const advanceToSmoke = useCallback(() => {
    goTo(41);
  }, [goTo]);

  const advanceToBlack = useCallback(() => {
    goTo(42);
  }, [goTo]);

  const advanceToMinhReturns = useCallback(() => {
    goTo(43);
  }, [goTo]);

  const mealBeat: DialogueBeat = activeIndex <= 33 ? 1 : activeIndex === 34 ? 2 : 3;

  return (
    <>
      <CinemaNavRail activeIndex={activeIndex} onSelectScene={goTo} />

      <main
        className="cinema-viewport"
        aria-label="Những bức thư không dấu bưu điện — Chương 1 đến Chương 5"
      >
        {/* ==================== CHƯƠNG 1 (Indices -5..-1) ==================== */}
        <div
          className={layerClass(-5)}
          style={{ '--scene-dur': '1.4s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== -5}
        >
          <SceneCh1Cover isActive={activeIndex === -5} />
        </div>
        <div
          className={layerClass(-4)}
          style={{ '--scene-dur': '1.2s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== -4}
        >
          <SceneCh1Sunlight isActive={activeIndex === -4} />
        </div>
        <div
          className={layerClass(-3)}
          style={{ '--scene-dur': '1.2s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== -3}
        >
          <SceneCh1Table isActive={activeIndex === -3} />
        </div>
        <div
          className={layerClass(-2)}
          style={{ '--scene-dur': '1.2s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== -2}
        >
          <SceneCh1Notebook
            isActive={activeIndex === -2 || activeIndex === -1}
            isOpen={activeIndex === -1}
            onOpenLetter={() => goTo(-1)}
          />
        </div>

        {/* ==================== CHƯƠNG 2 (Indices 0..18) ==================== */}

        {/* Layer 0 (Index 0): 2.1 Clean Cover */}
        <div
          className={layerClass(0)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 0}
        >
          <SceneCh2Hero isActive={activeIndex === 0} />
        </div>

        {/* Layer 1 (Index 1): 2.2 Khe Giao Convoy (Sticky 595:378) */}
        <div
          className={layerClass(1)}
          style={{ '--scene-dur': '1.2s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 1}
        >
          <SceneCh2KheGiao isActive={activeIndex === 1} />
        </div>

        {/* Layer 2 (Index 2): 1.1 Interactive Route 15A Map */}
        <div
          className={layerClass(2)}
          style={{ '--scene-dur': '1.2s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 2}
        >
          <SceneCh2RouteMap isActive={activeIndex === 2} />
        </div>

        {/* Layer 3 (Index 3): 2.3 An Portrait & Mother (Sticky 595:381) */}
        <div
          className={layerClass(3)}
          style={{ '--scene-dur': '1.2s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 3}
        >
          <SceneCh2AnPortrait isActive={activeIndex === 3} />
        </div>

        {/* Layer 4 (Index 4): 2.3.1 Open Notebook Zoom (Sticky 595:381) */}
        <div
          className={layerClass(4)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 4}
        >
          <SceneCh2NotebookOpen isActive={activeIndex === 4} />
        </div>

        {/* Layer 5 (Index 5): 2.3.2 TNXP Historical Artifacts Pair */}
        <div
          className={layerClass(5)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 5}
        >
          <SceneCh2ArchivalPair />
        </div>

        {/* Layer 6 (Index 6): 2.4 Night Road Repair */}
        <div
          className={layerClass(6)}
          style={{ '--scene-dur': '1.2s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 6}
        >
          <SceneCh2NightRoad isActive={activeIndex === 6} />
        </div>

        {/* Layer 7 (Index 7): 2.4.1 Road & Bomb Crater Parallax Docs (Sticky 612:448) */}
        <div
          className={layerClass(7)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 7}
        >
          <SceneCh2RoadDocsParallax scrollRef={ch2Doc1ScrollRef} isActive={activeIndex === 7} />
        </div>

        {/* Layer 8 (Index 8): 2.5 Truck Slides In & Wheel Mud Zoom (Sticky 595:382) */}
        <div
          className={layerClass(8)}
          style={{ '--scene-dur': '1.2s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 8}
        >
          <SceneCh2TruckStuck isActive={activeIndex === 8} />
        </div>

        {/* Layer 9 (Index 9): 2.5.1 Callout Bubbles */}
        <div
          className={layerClass(9)}
          style={{ '--scene-dur': '0.7s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 9}
        >
          <SceneCh2PushDialogue isActive={activeIndex === 9} />
        </div>

        {/* Layer 10 (Index 10): 2.5.2 Illustrated Pushing + "MỘT - HAI - BA - DÔ!" (Sticky 595:383) */}
        <div
          className={layerClass(10)}
          style={{ '--scene-dur': '0.85s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 10}
        >
          <SceneCh2PushAction isActive={activeIndex === 10} />
        </div>

        {/* Layer 11 (Index 11): 2.5.3 Meeting Minh 3-Bubble Dialogue */}
        <div
          className={layerClass(11)}
          style={{ '--scene-dur': '0.7s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 11}
        >
          <SceneCh2MeetDialogue isActive={activeIndex === 11} />
        </div>

        {/* Layer 12 (Index 12): 2.5.4 Convoy Docs Parallax + Sticky Narrative (Sticky 612:436) */}
        <div
          className={layerClass(12)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 12}
        >
          <SceneCh2ConvoyDocsParallax scrollRef={ch2Doc2ScrollRef} isActive={activeIndex === 12} />
        </div>

        {/* Layer 13 (Index 13): 2.6 Aluminum Comb Intro (Sticky 595:384) */}
        <div
          className={layerClass(13)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 13}
        >
          <SceneCh2CombIntro isActive={activeIndex === 13} />
        </div>

        {/* Layer 14 (Index 14): 2.6.1 Aluminum Comb Close-Up (Sticky 595:384) */}
        <div
          className={layerClass(14)}
          style={{ '--scene-dur': '1.05s', '--scene-ease': 'ease-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 14}
        >
          <SceneCh2CombCloseup isActive={activeIndex === 14} />
        </div>

        {/* Layer 15 (Index 15): 2.6.2 Comb Dialogue & Pocket Outro */}
        <div
          className={layerClass(15)}
          style={{ '--scene-dur': '0.7s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 15}
        >
          <SceneCh2CombDialogue isActive={activeIndex === 15} />
        </div>

        {/* Layer 16 (Index 16): 2.6.3 Clothesline Archival Gallery (Sticky 595:380) */}
        <div
          className={layerClass(16)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 16}
        >
          <SceneCh2Clothesline
            scrollRef={ch2ClotheslineScrollRef}
            isActive={activeIndex === 16}
            headingId="heading-ch2-gallery-2"
            badgeText="TƯ LIỆU LỊCH SỬ · KỶ VẬT THANH NIÊN XUNG PHONG"
            headingText="Những kỷ vật gửi lại giữa chiến trường"
            cards={CH2_GALLERY_2_CARDS}
          />
        </div>

        {/* Layer 17 (Index 17): 2.7 Rock Postbox Intro (Sticky 595:385) */}
        <div
          className={layerClass(17)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 17}
        >
          <SceneCh2RockPostbox isActive={activeIndex === 17} />
        </div>

        {/* Layer 18 (Index 18): 2.7.1 Rock Postbox Dialogue & Closing Quote (Sticky 595:385) */}
        <div
          className={layerClass(18)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 18}
        >
          <SceneCh2PostboxDialogueClosing isActive={activeIndex === 18} />
        </div>

        {/* ==================== CHƯƠNG 3 (Indices 19..31) ==================== */}

        {/* Layer 19 (Index 19): CHƯƠNG 3 Cover — Flashlight + Hồi 4 Flying Letter Parallax */}
        <div
          className={layerClass(19)}
          style={
            {
              '--scene-dur': dipBlackActive ? '0s' : '1.2s',
              '--scene-ease': 'ease-in-out',
            } as React.CSSProperties
          }
          aria-hidden={visualLayer !== 19}
        >
          <SceneCh3Hero scrollRef={ch3HeroScrollRef} isActive={activeIndex === 19} />
        </div>

        {/* Layer 20 (Index 20): 3.1.1 Narrative 1 (Dissolve) */}
        <div
          className={layerClass(20)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 20}
        >
          <SceneCh3Narrative1 isActive={activeIndex === 20} />
        </div>

        {/* Layer 21 (Index 21): 3.1.2 Archival TNXP Cards (Sequential Scroll Parallax) */}
        <div
          className={layerClass(21)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 21}
        >
          <SceneCh3DocParallax scrollRef={ch3DocScrollRef} isActive={activeIndex === 21} />
        </div>

        {/* Layer 22 (Index 22): 3.2.1 Narrative 2 (Dissolve) */}
        <div
          className={layerClass(22)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 22}
        >
          <SceneCh3Narrative2 isActive={activeIndex === 22} />
        </div>

        {/* Layer 23 (Index 23): 3.2.2 Barracks Illustration (Scale In) */}
        <div
          className={layerClass(23)}
          style={{ '--scene-dur': '1.2s', '--scene-ease': 'ease-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 23}
        >
          <SceneCh3BarracksScaleIn isActive={activeIndex === 23} />
        </div>

        {/* Layer 24 (Index 24): 3.2.3 Comb Tease Dialogue (Dissolve) */}
        <div
          className={layerClass(24)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 24}
        >
          <SceneCh3CombTease isActive={activeIndex === 24} />
        </div>

        {/* Layer 25 (Index 25): 3.3 Historical Letter of Võ Thị Tần (Dissolve) */}
        <div
          className={layerClass(25)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 25}
        >
          <SceneCh3HistoricalLetter isActive={activeIndex === 25} />
        </div>

        {/* Layer 26 (Index 26): 3.4.1 An Writing in Bunker + Đọc thư (Dissolve) */}
        <div
          className={layerClass(26)}
          style={{ '--scene-dur': '1.3s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 26}
        >
          <SceneCh3BunkerWrite
            isActive={activeIndex === 26}
            isPaused={ch3LettersState.isOpen}
            onOpenLetters={openCh3Letters}
          />
        </div>

        {/* Layer 27 (Index 27): 3.4.2 Writing Detail + Đọc thư (Dissolve) */}
        <div
          className={layerClass(27)}
          style={{ '--scene-dur': '1.3s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 27}
        >
          <SceneCh3WritingDetail
            isActive={activeIndex === 27}
            isPaused={ch3LettersState.isOpen}
            onOpenLetters={openCh3Letters}
          />
        </div>

        {/* Layer 28 (Index 28): 3.5.1 Promise Quote + Letter & Hoa Mua (Dissolve) */}
        <div
          className={layerClass(28)}
          style={{ '--scene-dur': '1.3s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 28}
        >
          <SceneCh3Promise isActive={activeIndex === 28} />
        </div>

        {/* Layer 29 (Index 29): 3.5.2 Pressed Hoa Mua Narrative (Dissolve) */}
        <div
          className={layerClass(29)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 29}
        >
          <SceneCh3PressedFlower isActive={activeIndex === 29} />
        </div>

        {/* Layer 30 (Index 30): 3.6.1 Rainy Wait Narrative (Dissolve) */}
        <div
          className={layerClass(30)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 30}
        >
          <SceneCh3RainWait isActive={activeIndex === 30} />
        </div>

        {/* Layer 31 (Index 31): 3.6.2 Empty Rock Postbox in Rain (Dissolve) */}
        <div
          className={layerClass(31)}
          style={{ '--scene-dur': '1.4s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 31}
        >
          <SceneCh3EmptyPostbox isActive={activeIndex === 31} />
        </div>

        {/* ==================== CHƯƠNG 4 (Indices 32..45) ==================== */}

        {/* Layer 32 (Index 32): 4.0 Ngày 30/10/1968 — scrollable */}
        <div
          className={layerClass(32)}
          style={
            {
              '--scene-dur': dipBlackActive ? '0s' : '1.3s',
              '--scene-ease': 'ease-in-out',
            } as React.CSSProperties
          }
          aria-hidden={visualLayer !== 32}
        >
          <SceneOpening
            scrollRef={openingScrollRef}
            isActive={activeIndex === 32}
            isPaused={heldLayer !== null}
          />
        </div>

        {/* Layer 33 (Indices 33, 34, 35): 4.1.1 Bữa cơm — fixed stage with 3 in-place dialogue beats */}
        <div
          className={layerClass(33)}
          style={{ '--scene-dur': '1.1s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 33}
        >
          <SceneMealDialogue
            beat={mealBeat}
            isActive={activeIndex >= 33 && activeIndex <= 35}
          />
        </div>

        {/* Layer 34 (Index 36): 4.2.1 Bunker text */}
        <div
          className={layerClass(34)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 34}
        >
          <SceneBunkerText isActive={activeIndex === 36} />
        </div>

        {/* Layer 35 (Index 37): 4.2.1 Bunker notebook + Flashlight + Thư tay modal */}
        <div
          className={layerClass(35)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 35}
        >
          <SceneBunkerNotebook
            onAdvanceScene={advanceFromNotebook}
            onLetterOpenChange={setIsCh4LetterOpen}
          />
        </div>

        {/* Layer 36 (Index 38): 4.2.2 Rock postbox illustrated scene */}
        <div
          className={layerClass(36)}
          style={{ '--scene-dur': '2.2s', '--scene-ease': 'ease-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 36}
        >
          <SceneRockPostbox isActive={activeIndex === 38} />
        </div>

        {/* Layer 37 (Index 39): 4.3.1 -> 4.3.2 Ngày 31/10/1968 */}
        <div
          className={layerClass(37)}
          style={{ '--scene-dur': '1.4s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 37}
        >
          <SceneOct31Date isActive={activeIndex === 39} onComplete={advanceToBombing} />
        </div>

        {/* Layer 38 (Index 40): 4.3.3 Bombing video / scene */}
        <div
          className={layerClass(38)}
          style={{ '--scene-dur': '2s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 38}
        >
          <SceneOct31Bombing isActive={activeIndex === 40} onComplete={advanceToSmoke} />
        </div>

        {/* Layer 39 (Index 41): S08.5 Smoke engulfing rock postbox */}
        <div
          className={layerClass(39)}
          style={{ '--scene-dur': '1.6s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 39}
        >
          <SceneOct31Smoke isActive={activeIndex === 41} onComplete={advanceToBlack} />
        </div>

        {/* Layer 40 (Index 42): 4.3.4 Black dissolve (5s ease-out + 3s silence) */}
        <div
          className={layerClass(40)}
          style={{ '--scene-dur': '5s', '--scene-ease': 'ease-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 40}
        >
          <SceneOct31Black isActive={activeIndex === 42} onComplete={advanceToMinhReturns} />
        </div>

        {/* Layer 41 (Index 43): S10 Minh returns to old hoa mua tree — 2.2s dissolve */}
        <div
          className={layerClass(41)}
          style={{ '--scene-dur': '2.2s', '--scene-ease': 'ease-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 41}
        >
          <SceneMinhReturns isActive={activeIndex === 43} />
        </div>

        {/* Layer 42 (Index 44): S11 Silver comb in red soil */}
        <div
          className={layerClass(42)}
          style={{ '--scene-dur': '1.6s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 42}
        >
          <SceneCombInSoil isActive={activeIndex === 44} />
        </div>

        {/* Layer 43 (Index 45): 4.3.4 Memorial 13 martyrs & Bà Trần Thị Thông — scrollable */}
        <div
          className={layerClass(43)}
          style={{ '--scene-dur': '1.6s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 43}
        >
          <SceneMemorial scrollRef={memorialScrollRef} isActive={activeIndex === 45} />
        </div>

        {/* ==================== CHƯƠNG 5 (Indices 46..50) ==================== */}
        <div
          className={layerClass(44)}
          style={{ '--scene-dur': '1.6s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 44}
        >
          <SceneCh5Cover isActive={activeIndex === 46} />
        </div>
        <div
          className={layerClass(45)}
          style={{ '--scene-dur': '1.2s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 45}
        >
          <SceneCh5Today scrollRef={ch5TodayScrollRef} isActive={activeIndex === 47} />
        </div>
        <div
          className={layerClass(46)}
          style={{ '--scene-dur': '1.2s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 46}
        >
          <SceneCh5OldMinh isActive={activeIndex === 48} />
        </div>
        <div
          className={layerClass(47)}
          style={{ '--scene-dur': '1.6s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 47}
        >
          <SceneCh5Flower isActive={activeIndex === 49} />
        </div>
        <div
          className={layerClass(48)}
          style={{ '--scene-dur': '1.4s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 48}
        >
          <SceneCh5Tribute isActive={activeIndex === 50} />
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
