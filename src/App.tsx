import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CinemaNavRail } from './components/CinemaNavRail';
import { SceneCombInSoil, SceneMinhReturns } from './components/SceneAftermath';
import { SceneBunkerNotebook, SceneBunkerText } from './components/SceneBunkerLetter';
import {
  SceneCh1Notebook,
  SceneCh1Opening,
  SceneCh1Table,
} from './components/SceneCh1Prologue';
import { SceneCover } from './components/SceneCover';
import {
  CH2_GALLERY_1_CARDS,
  CH2_GALLERY_2_CARDS,
  SceneCh2Clothesline,
} from './components/SceneCh2Clothesline';
import {
  SceneCh2ClosingSplit,
  SceneCh2CombExchange,
  SceneCh2PostboxMeet,
} from './components/SceneCh2CombAndPostbox';
import {
  SceneCh2AnArtifacts,
  SceneCh2AnProfile,
  SceneCh2Opening,
  SceneCh2RouteMap,
} from './components/SceneCh2Intro';
import {
  SceneCh2MeetCharacters,
  SceneCh2TruckComic,
} from './components/SceneCh2Meeting';
import {
  SceneCh2MinhKeptWord,
  SceneCh2NightRoadDocs,
} from './components/SceneCh2ParallaxDocs';
import {
  SceneCh3ArtifactsCarousel,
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
import {
  SceneCh5Flower,
  SceneCh5OldMinh,
  SceneCh5Opening,
  SceneCh5Tribute,
} from './components/SceneCh5Epilogue';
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
import { AudioSettingsProvider, useAudioSettings } from './context/AudioSettingsContext';
import { useAutoScroll } from './hooks/useAutoScroll';
import { useBackgroundMusic } from './hooks/useBackgroundMusic';
import {
  CHAPTER_1_START_INDEX,
  COVER_SCENE_INDEX,
  SCENE_INDEX_OFFSET,
  useCinemaNavigation,
} from './hooks/useCinemaNavigation';

// Map story states (-4..44) to stacked DOM layers (1.3/1.4 share -2, Ch4 meal 28..30 share 28)
// Ch1 -4..-1 -> layers -4..-2, Ch2 0..12 -> layers 0..12, Ch3 13..26 -> layers 13..26,
// Ch4 27..40 -> layers 27..38, Ch5 41..44 -> layers 39..42
function getLayerForScene(sceneIndex: number): number {
  if (sceneIndex === -1) return -2; // 1.3 & 1.4 share notebook stage
  if (sceneIndex <= 27) return sceneIndex; // -4..-2 Ch1, 0..12 Ch2, 13..26 Ch3, 27 Ch4 opening
  if (sceneIndex <= 30) return 28; // 28, 29, 30 share Ch4 meal stage
  return sceneIndex - 2; // 31->29 .. 44->42
}

function CinemaExperience() {
  const ch1OpeningScrollRef = useRef<HTMLDivElement | null>(null);
  const ch1NotebookScrollRef = useRef<HTMLDivElement | null>(null);
  const ch2OpeningScrollRef = useRef<HTMLDivElement | null>(null);
  const ch2MapScrollRef = useRef<HTMLDivElement | null>(null);
  const ch2Gallery1ScrollRef = useRef<HTMLDivElement | null>(null);
  const ch2AnProfileScrollRef = useRef<HTMLDivElement | null>(null);
  const ch2AnArtifactsScrollRef = useRef<HTMLDivElement | null>(null);
  const ch2NightRoadScrollRef = useRef<HTMLDivElement | null>(null);
  const ch2TruckComicScrollRef = useRef<HTMLDivElement | null>(null);
  const ch2MeetCharsScrollRef = useRef<HTMLDivElement | null>(null);
  const ch2MinhWordScrollRef = useRef<HTMLDivElement | null>(null);
  const ch2CombScrollRef = useRef<HTMLDivElement | null>(null);
  const ch2Gallery2ScrollRef = useRef<HTMLDivElement | null>(null);
  const ch2PostboxMeetScrollRef = useRef<HTMLDivElement | null>(null);
  const ch2ClosingScrollRef = useRef<HTMLDivElement | null>(null);
  const ch3HeroScrollRef = useRef<HTMLDivElement | null>(null);
  const ch3DocScrollRef = useRef<HTMLDivElement | null>(null);
  const ch3ArtifactsScrollRef = useRef<HTMLDivElement | null>(null);
  const ch3CombTeaseScrollRef = useRef<HTMLDivElement | null>(null);
  const ch3PromiseScrollRef = useRef<HTMLDivElement | null>(null);
  const openingScrollRef = useRef<HTMLDivElement | null>(null);
  const memorialScrollRef = useRef<HTMLDivElement | null>(null);
  const ch5OpeningScrollRef = useRef<HTMLDivElement | null>(null);

  const [isCh4LetterOpen, setIsCh4LetterOpen] = useState(false);
  const [isAutoScroll, setIsAutoScroll] = useState(false);
  const [ch3LettersState, setCh3LettersState] = useState<{
    isOpen: boolean;
    tab: Ch3LetterTab;
  }>({ isOpen: false, tab: 'an' });
  const { isAutoplayBlocked, isMuted, clearAutoplayBlocked } = useAudioSettings();

  const scrollRefs = useMemo(
    () => ({
      [-4 + SCENE_INDEX_OFFSET]: ch1OpeningScrollRef,
      [-2 + SCENE_INDEX_OFFSET]: ch1NotebookScrollRef,
      [-1 + SCENE_INDEX_OFFSET]: ch1NotebookScrollRef,
      [0 + SCENE_INDEX_OFFSET]: ch2OpeningScrollRef,
      [1 + SCENE_INDEX_OFFSET]: ch2MapScrollRef,
      [2 + SCENE_INDEX_OFFSET]: ch2Gallery1ScrollRef,
      [3 + SCENE_INDEX_OFFSET]: ch2AnProfileScrollRef,
      [4 + SCENE_INDEX_OFFSET]: ch2AnArtifactsScrollRef,
      [5 + SCENE_INDEX_OFFSET]: ch2NightRoadScrollRef,
      [6 + SCENE_INDEX_OFFSET]: ch2TruckComicScrollRef,
      [7 + SCENE_INDEX_OFFSET]: ch2MeetCharsScrollRef,
      [8 + SCENE_INDEX_OFFSET]: ch2MinhWordScrollRef,
      [9 + SCENE_INDEX_OFFSET]: ch2CombScrollRef,
      [10 + SCENE_INDEX_OFFSET]: ch2Gallery2ScrollRef,
      [11 + SCENE_INDEX_OFFSET]: ch2PostboxMeetScrollRef,
      [12 + SCENE_INDEX_OFFSET]: ch2ClosingScrollRef,
      [13 + SCENE_INDEX_OFFSET]: ch3HeroScrollRef,
      [15 + SCENE_INDEX_OFFSET]: ch3DocScrollRef,
      [17 + SCENE_INDEX_OFFSET]: ch3ArtifactsScrollRef,
      [19 + SCENE_INDEX_OFFSET]: ch3CombTeaseScrollRef,
      [23 + SCENE_INDEX_OFFSET]: ch3PromiseScrollRef,
      [27 + SCENE_INDEX_OFFSET]: openingScrollRef,
      [40 + SCENE_INDEX_OFFSET]: memorialScrollRef,
      [41 + SCENE_INDEX_OFFSET]: ch5OpeningScrollRef,
    }),
    [],
  );

  const nav = useCinemaNavigation({
    isBlocked: isCh4LetterOpen || ch3LettersState.isOpen,
    scrollRefs,
  });
  // Story indices: Ch1 = -4..-1, Ch2..Ch4 = 0..39, Ch5 = 40..43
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

  const stopAutoScroll = useCallback(() => {
    setIsAutoScroll(false);
  }, []);

  const toggleAutoScroll = useCallback(() => {
    if (isAutoScroll) {
      setIsAutoScroll(false);
      return;
    }
    if (isAutoplayBlocked && !isMuted) {
      clearAutoplayBlocked();
    }
    if (activeIndex === COVER_SCENE_INDEX || activeIndex >= 44) {
      goTo(CHAPTER_1_START_INDEX);
    }
    setIsAutoScroll(true);
  }, [activeIndex, clearAutoplayBlocked, goTo, isAutoScroll, isAutoplayBlocked, isMuted]);

  useAutoScroll({
    isEnabled: isAutoScroll,
    onStop: stopAutoScroll,
    storyIndex: activeIndex,
    globalIndex: nav.activeIndex,
    isPaused: isCh4LetterOpen || ch3LettersState.isOpen || dipBlackActive,
    scrollRefs,
    goNext: nav.goNext,
  });

  useEffect(() => {
    const isCh1ToCh2 = activeIndex === 0 && prevIndex === -1 && lastDirection === 'forward';
    const isCh2ToCh3 = activeIndex === 13 && prevIndex === 12 && lastDirection === 'forward';
    const isCh3ToCh4 = activeIndex === 27 && prevIndex === 26 && lastDirection === 'forward';
    const isCh4ToCh5 = activeIndex === 41 && prevIndex === 40 && lastDirection === 'forward';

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
    setHeldLayer(isCh2ToCh3 ? 12 : isCh3ToCh4 ? 26 : isCh1ToCh2 ? -2 : 38);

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
    goTo(33);
  }, [goTo]);

  const advanceToBombing = useCallback(() => {
    goTo(35);
  }, [goTo]);

  const advanceToSmoke = useCallback(() => {
    goTo(36);
  }, [goTo]);

  const advanceToBlack = useCallback(() => {
    goTo(37);
  }, [goTo]);

  const advanceToMinhReturns = useCallback(() => {
    goTo(38);
  }, [goTo]);

  const mealBeat: DialogueBeat = activeIndex <= 28 ? 1 : activeIndex === 29 ? 2 : 3;

  return (
    <>
      <CinemaNavRail
        activeIndex={activeIndex}
        onSelectScene={goTo}
        isAutoScroll={isAutoScroll}
        onToggleAutoScroll={toggleAutoScroll}
      />

      <main
        className="cinema-viewport"
        aria-label="Những bức thư không dấu bưu điện — Trang bìa đến Chương 5"
      >
        {/* ==================== TRANG BÌA (Index -5) ==================== */}
        <div
          className={`${layerClass(COVER_SCENE_INDEX)} cinema-layer--cover`}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== COVER_SCENE_INDEX}
        >
          <SceneCover
            isActive={activeIndex === COVER_SCENE_INDEX}
            onEnterStory={() => goTo(CHAPTER_1_START_INDEX)}
          />
        </div>

        {/* ==================== CHƯƠNG 1 (Indices -4..-1) ==================== */}
        <div
          className={layerClass(-4)}
          style={{ '--scene-dur': '1.35s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== -4}
        >
          <SceneCh1Opening scrollRef={ch1OpeningScrollRef} isActive={activeIndex === -4} />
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
            scrollRef={ch1NotebookScrollRef}
            isActive={activeIndex === -2 || activeIndex === -1}
            isOpen={activeIndex === -1}
            onOpenLetter={() => goTo(-1)}
          />
        </div>

        {/* ==================== CHƯƠNG 2 (Indices 0..12) ==================== */}

        {/* Layer 0 (Index 0): 2.0 -> 2.0.1 Opening Title & Narrative Parallax */}
        <div
          className={layerClass(0)}
          style={
            {
              '--scene-dur': dipBlackActive ? '0s' : '1.2s',
              '--scene-ease': 'ease-in-out',
            } as React.CSSProperties
          }
          aria-hidden={visualLayer !== 0}
        >
          <SceneCh2Opening scrollRef={ch2OpeningScrollRef} isActive={activeIndex === 0} />
        </div>

        {/* Layer 1 (Index 1): 2.1 -> 2.1.4 Hybrid Interactive Route 15A Map */}
        <div
          className={layerClass(1)}
          style={{ '--scene-dur': '1.2s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 1}
        >
          <SceneCh2RouteMap scrollRef={ch2MapScrollRef} isActive={activeIndex === 1} />
        </div>

        {/* Layer 2 (Index 2): 2.2 -> 2.2.3 Clothesline Gallery 1 (Route 15A Docs) */}
        <div
          className={layerClass(2)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 2}
        >
          <SceneCh2Clothesline
            scrollRef={ch2Gallery1ScrollRef}
            isActive={activeIndex === 2}
            headingId="heading-ch2-gallery-1"
            badgeText="TƯ LIỆU LỊCH SỬ · TUYẾN LỬA 1968"
            narrativeText="Truông Bồn – một trọng điểm giao thông trên tuyến đường 15A. Những thanh niên xung phong tham gia bảo đảm giao thông và khắc phục đường bị đánh phá."
            cards={CH2_GALLERY_1_CARDS}
          />
        </div>

        {/* Layer 3 (Index 3): 2.3 AN - 20 tuổi Character Dossier */}
        <div
          className={layerClass(3)}
          style={{ '--scene-dur': '1.2s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 3}
        >
          <SceneCh2AnProfile scrollRef={ch2AnProfileScrollRef} isActive={activeIndex === 3} />
        </div>

        {/* Layer 4 (Index 4): 2.3.1 TNXP Artifacts Opposing Parallax */}
        <div
          className={layerClass(4)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 4}
        >
          <SceneCh2AnArtifacts scrollRef={ch2AnArtifactsScrollRef} isActive={activeIndex === 4} />
        </div>

        {/* Layer 5 (Index 5): 2.4 Night Road Editorial + Counter-Parallax Polaroids */}
        <div
          className={layerClass(5)}
          style={{ '--scene-dur': '1.2s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 5}
        >
          <SceneCh2NightRoadDocs scrollRef={ch2NightRoadScrollRef} isActive={activeIndex === 5} />
        </div>

        {/* Layer 6 (Index 6): 2.5 -> 2.5.4 5-Beat Truck Stuck & Callout Comic */}
        <div
          className={layerClass(6)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 6}
        >
          <SceneCh2TruckComic scrollRef={ch2TruckComicScrollRef} isActive={activeIndex === 6} />
        </div>

        {/* Layer 7 (Index 7): 2.6. -> 2.6.1 Meet Minh & An (Side-Inward Parallax) */}
        <div
          className={layerClass(7)}
          style={{ '--scene-dur': '1.1s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 7}
        >
          <SceneCh2MeetCharacters scrollRef={ch2MeetCharsScrollRef} isActive={activeIndex === 7} />
        </div>

        {/* Layer 8 (Index 8): 2.7 Minh Kept Word + Convoy Polaroids */}
        <div
          className={layerClass(8)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 8}
        >
          <SceneCh2MinhKeptWord scrollRef={ch2MinhWordScrollRef} isActive={activeIndex === 8} />
        </div>

        {/* Layer 9 (Index 9): 2.8 -> 2.8.1 Aluminum Comb Exchange */}
        <div
          className={layerClass(9)}
          style={{ '--scene-dur': '1.1s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 9}
        >
          <SceneCh2CombExchange scrollRef={ch2CombScrollRef} isActive={activeIndex === 9} />
        </div>

        {/* Layer 10 (Index 10): 2.9 -> 2.9.3 Clothesline Gallery 2 (TNXP Keepsakes) */}
        <div
          className={layerClass(10)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 10}
        >
          <SceneCh2Clothesline
            scrollRef={ch2Gallery2ScrollRef}
            isActive={activeIndex === 10}
            headingId="heading-ch2-gallery-2"
            badgeText="TƯ LIỆU LỊCH SỬ · KỶ VẬT ĐỒNG LỘC & TRUÔNG BỒN"
            narrativeText="Một câu chuyện có thật ở Đồng Lộc gắn với những tín vật tình yêu của nữ TNXP Võ Thị Tần và Nguyễn Đức Hồng."
            cards={CH2_GALLERY_2_CARDS}
          />
        </div>

        {/* Layer 11 (Index 11): 2.10 -> 2.10.1 Rock Postbox Meet (3 Sequential Bubbles) */}
        <div
          className={layerClass(11)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 11}
        >
          <SceneCh2PostboxMeet scrollRef={ch2PostboxMeetScrollRef} isActive={activeIndex === 11} />
        </div>

        {/* Layer 12 (Index 12): 2.11 Two-Sided Inward Closing */}
        <div
          className={layerClass(12)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 12}
        >
          <SceneCh2ClosingSplit scrollRef={ch2ClosingScrollRef} isActive={activeIndex === 12} />
        </div>

        {/* ==================== CHƯƠNG 3 (Indices 13..25) ==================== */}

        {/* Layer 13 (Index 13): CHƯƠNG 3 Cover — Flashlight + Hồi 4 Flying Letter Parallax */}
        <div
          className={layerClass(13)}
          style={
            {
              '--scene-dur': dipBlackActive ? '0s' : '1.2s',
              '--scene-ease': 'ease-in-out',
            } as React.CSSProperties
          }
          aria-hidden={visualLayer !== 13}
        >
          <SceneCh3Hero scrollRef={ch3HeroScrollRef} isActive={activeIndex === 13} />
        </div>

        {/* Layer 14 (Index 14): 3.1.1 Narrative 1 (Dissolve) */}
        <div
          className={layerClass(14)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 14}
        >
          <SceneCh3Narrative1 isActive={activeIndex === 14} />
        </div>

        {/* Layer 15 (Index 15): 3.1.2 Archival TNXP Cards (Sequential Scroll Parallax) */}
        <div
          className={layerClass(15)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 15}
        >
          <SceneCh3DocParallax scrollRef={ch3DocScrollRef} isActive={activeIndex === 15} />
        </div>

        {/* Layer 16 (Index 16): 3.2.1 Narrative 2 (Dissolve) */}
        <div
          className={layerClass(16)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 16}
        >
          <SceneCh3Narrative2 isActive={activeIndex === 16} />
        </div>

        {/* Layer 17 (Index 17): 3.2.2 Horizontal Artifacts Carousel */}
        <div
          className={layerClass(17)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 17}
        >
          <SceneCh3ArtifactsCarousel
            scrollRef={ch3ArtifactsScrollRef}
            isActive={activeIndex === 17}
          />
        </div>

        {/* Layer 18 (Index 18): 3.2.2 -> 3.2.3 Barracks Illustration (Scale In) */}
        <div
          className={layerClass(18)}
          style={{ '--scene-dur': '1.2s', '--scene-ease': 'ease-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 18}
        >
          <SceneCh3BarracksScaleIn isActive={activeIndex === 18} />
        </div>

        {/* Layer 19 (Index 19): 3.2.3 Comb Tease Dialogue (Dissolve) */}
        <div
          className={layerClass(19)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 19}
        >
          <SceneCh3CombTease scrollRef={ch3CombTeaseScrollRef} isActive={activeIndex === 19} />
        </div>

        {/* Layer 20 (Index 20): 3.3 Historical Letter of Võ Thị Tần (Dissolve) */}
        <div
          className={layerClass(20)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 20}
        >
          <SceneCh3HistoricalLetter isActive={activeIndex === 20} />
        </div>

        {/* Layer 21 (Index 21): 3.4.1 An Writing in Bunker + Đọc thư (Dissolve) */}
        <div
          className={layerClass(21)}
          style={{ '--scene-dur': '1.3s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 21}
        >
          <SceneCh3BunkerWrite
            isActive={activeIndex === 21}
            isPaused={ch3LettersState.isOpen}
            onOpenLetters={openCh3Letters}
          />
        </div>

        {/* Layer 22 (Index 22): 3.4.2 Writing Detail + Đọc thư (Dissolve) */}
        <div
          className={layerClass(22)}
          style={{ '--scene-dur': '1.3s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 22}
        >
          <SceneCh3WritingDetail
            isActive={activeIndex === 22}
            isPaused={ch3LettersState.isOpen}
            onOpenLetters={openCh3Letters}
          />
        </div>

        {/* Layer 23 (Index 23): 3.5.1 Promise Quote + Letter & Hoa Mua (Dissolve) */}
        <div
          className={layerClass(23)}
          style={{ '--scene-dur': '1.3s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 23}
        >
          <SceneCh3Promise scrollRef={ch3PromiseScrollRef} isActive={activeIndex === 23} />
        </div>

        {/* Layer 24 (Index 24): 3.5.2 Pressed Hoa Mua Narrative (Dissolve) */}
        <div
          className={layerClass(24)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 24}
        >
          <SceneCh3PressedFlower isActive={activeIndex === 24} />
        </div>

        {/* Layer 25 (Index 25): 3.6.1 Rainy Wait Narrative (Dissolve) */}
        <div
          className={layerClass(25)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 25}
        >
          <SceneCh3RainWait isActive={activeIndex === 25} />
        </div>

        {/* Layer 26 (Index 26): 3.6.2 Empty Rock Postbox in Rain (Dissolve) */}
        <div
          className={layerClass(26)}
          style={{ '--scene-dur': '1.4s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 26}
        >
          <SceneCh3EmptyPostbox isActive={activeIndex === 26} />
        </div>

        {/* ==================== CHƯƠNG 4 (Indices 27..40) ==================== */}

        {/* Layer 27 (Index 27): 4.0 Ngày 30/10/1968 — scrollable */}
        <div
          className={layerClass(27)}
          style={
            {
              '--scene-dur': dipBlackActive ? '0s' : '1.3s',
              '--scene-ease': 'ease-in-out',
            } as React.CSSProperties
          }
          aria-hidden={visualLayer !== 27}
        >
          <SceneOpening
            scrollRef={openingScrollRef}
            isActive={activeIndex === 27}
            isPaused={heldLayer !== null}
          />
        </div>

        {/* Layer 28 (Indices 28, 29, 30): 4.1.1 Bữa cơm — fixed stage with 3 in-place dialogue beats */}
        <div
          className={layerClass(28)}
          style={{ '--scene-dur': '1.1s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 28}
        >
          <SceneMealDialogue
            beat={mealBeat}
            isActive={activeIndex >= 28 && activeIndex <= 30}
          />
        </div>

        {/* Layer 29 (Index 31): 4.2.1 Bunker text */}
        <div
          className={layerClass(29)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 29}
        >
          <SceneBunkerText isActive={activeIndex === 31} />
        </div>

        {/* Layer 30 (Index 32): 4.2.1 Bunker notebook + Flashlight + Thư tay modal */}
        <div
          className={layerClass(30)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 30}
        >
          <SceneBunkerNotebook
            onAdvanceScene={advanceFromNotebook}
            onLetterOpenChange={setIsCh4LetterOpen}
          />
        </div>

        {/* Layer 31 (Index 33): 4.2.2 Rock postbox illustrated scene */}
        <div
          className={layerClass(31)}
          style={{ '--scene-dur': '2.2s', '--scene-ease': 'ease-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 31}
        >
          <SceneRockPostbox isActive={activeIndex === 33} />
        </div>

        {/* Layer 32 (Index 34): 4.3.1 -> 4.3.2 Ngày 31/10/1968 */}
        <div
          className={layerClass(32)}
          style={{ '--scene-dur': '1.4s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 32}
        >
          <SceneOct31Date isActive={activeIndex === 34} onComplete={advanceToBombing} />
        </div>

        {/* Layer 33 (Index 35): 4.3.3 Bombing video / scene */}
        <div
          className={layerClass(33)}
          style={{ '--scene-dur': '2s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 33}
        >
          <SceneOct31Bombing isActive={activeIndex === 35} onComplete={advanceToSmoke} />
        </div>

        {/* Layer 34 (Index 36): S08.5 Smoke engulfing rock postbox */}
        <div
          className={layerClass(34)}
          style={{ '--scene-dur': '1.6s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 34}
        >
          <SceneOct31Smoke isActive={activeIndex === 36} onComplete={advanceToBlack} />
        </div>

        {/* Layer 35 (Index 37): 4.3.4 Black dissolve (5s ease-out + 3s silence) */}
        <div
          className={layerClass(35)}
          style={{ '--scene-dur': '5s', '--scene-ease': 'ease-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 35}
        >
          <SceneOct31Black isActive={activeIndex === 37} onComplete={advanceToMinhReturns} />
        </div>

        {/* Layer 36 (Index 38): S10 Minh returns to old hoa mua tree — 2.2s dissolve */}
        <div
          className={layerClass(36)}
          style={{ '--scene-dur': '2.2s', '--scene-ease': 'ease-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 36}
        >
          <SceneMinhReturns isActive={activeIndex === 38} />
        </div>

        {/* Layer 37 (Index 39): S11 Silver comb in red soil */}
        <div
          className={layerClass(37)}
          style={{ '--scene-dur': '1.6s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 37}
        >
          <SceneCombInSoil isActive={activeIndex === 39} />
        </div>

        {/* Layer 38 (Index 40): 4.3.4 Memorial 13 martyrs & Bà Trần Thị Thông — scrollable */}
        <div
          className={layerClass(38)}
          style={{ '--scene-dur': '1.6s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 38}
        >
          <SceneMemorial scrollRef={memorialScrollRef} isActive={activeIndex === 40} />
        </div>

        {/* ==================== CHƯƠNG 5 (Indices 41..44) ==================== */}
        <div
          className={layerClass(39)}
          style={{ '--scene-dur': '1.5s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 39}
        >
          <SceneCh5Opening scrollRef={ch5OpeningScrollRef} isActive={activeIndex === 41} />
        </div>
        <div
          className={layerClass(40)}
          style={{ '--scene-dur': '1.2s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 40}
        >
          <SceneCh5OldMinh isActive={activeIndex === 42} />
        </div>
        <div
          className={layerClass(41)}
          style={{ '--scene-dur': '1.6s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 41}
        >
          <SceneCh5Flower isActive={activeIndex === 43} />
        </div>
        <div
          className={layerClass(42)}
          style={{ '--scene-dur': '1.4s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={visualLayer !== 42}
        >
          <SceneCh5Tribute isActive={activeIndex === 44} />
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
