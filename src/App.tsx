import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CinemaNavRail } from './components/CinemaNavRail';
import { SceneCombInSoil, SceneMinhReturns } from './components/SceneAftermath';
import { SceneBunkerNotebook, SceneBunkerText } from './components/SceneBunkerLetter';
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

// Map 27 navigation states (0..26) to 25 stacked DOM layers (14..16 share the meal stage)
function getLayerForScene(sceneIndex: number): number {
  if (sceneIndex <= 13) return sceneIndex; // 0..12 Ch3, 13 Ch4 opening
  if (sceneIndex <= 16) return 14; // 14, 15, 16 share Ch4 meal stage
  return sceneIndex - 2; // 17->15 .. 26->24
}

function CinemaExperience() {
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
      0: ch3HeroScrollRef,
      2: ch3DocScrollRef,
      13: openingScrollRef,
      26: memorialScrollRef,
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
    const isSequentialCh3ToCh4 =
      activeIndex === 13 && prevIndex === 12 && lastDirection === 'forward';
    if (!isSequentialCh3ToCh4) {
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
    setHeldLayer(12);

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
    goTo(19);
  }, [goTo]);

  const advanceToBombing = useCallback(() => {
    goTo(21);
  }, [goTo]);

  const advanceToSmoke = useCallback(() => {
    goTo(22);
  }, [goTo]);

  const advanceToBlack = useCallback(() => {
    goTo(23);
  }, [goTo]);

  const advanceToMinhReturns = useCallback(() => {
    goTo(24);
  }, [goTo]);

  const mealBeat: DialogueBeat = activeIndex <= 14 ? 1 : activeIndex === 15 ? 2 : 3;

  return (
    <>
      <CinemaNavRail activeIndex={activeIndex} onSelectScene={goTo} />

      <main
        className="cinema-viewport"
        aria-label="Những bức thư không dấu bưu điện — Chương 3 và Chương 4"
      >
        {/* ==================== CHƯƠNG 3 (Indices 0..12) ==================== */}

        {/* Layer 0 (Index 0): CHƯƠNG 3 Cover — Flashlight + Hồi 4 Flying Letter Parallax */}
        <div
          className={layerClass(0)}
          style={{ '--scene-dur': '1.2s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 0}
        >
          <SceneCh3Hero scrollRef={ch3HeroScrollRef} isActive={activeIndex === 0} />
        </div>

        {/* Layer 1 (Index 1): 3.1.1 Narrative 1 (Dissolve) */}
        <div
          className={layerClass(1)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 1}
        >
          <SceneCh3Narrative1 isActive={activeIndex === 1} />
        </div>

        {/* Layer 2 (Index 2): 3.1.2 Archival TNXP Cards (Sequential Scroll Parallax) */}
        <div
          className={layerClass(2)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 2}
        >
          <SceneCh3DocParallax scrollRef={ch3DocScrollRef} isActive={activeIndex === 2} />
        </div>

        {/* Layer 3 (Index 3): 3.2.1 Narrative 2 (Dissolve) */}
        <div
          className={layerClass(3)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 3}
        >
          <SceneCh3Narrative2 isActive={activeIndex === 3} />
        </div>

        {/* Layer 4 (Index 4): 3.2.2 Barracks Illustration (Scale In) */}
        <div
          className={layerClass(4)}
          style={{ '--scene-dur': '1.2s', '--scene-ease': 'ease-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 4}
        >
          <SceneCh3BarracksScaleIn isActive={activeIndex === 4} />
        </div>

        {/* Layer 5 (Index 5): 3.2.3 Comb Tease Dialogue (Dissolve) */}
        <div
          className={layerClass(5)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 5}
        >
          <SceneCh3CombTease isActive={activeIndex === 5} />
        </div>

        {/* Layer 6 (Index 6): 3.3 Historical Letter of Võ Thị Tần (Dissolve) */}
        <div
          className={layerClass(6)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 6}
        >
          <SceneCh3HistoricalLetter isActive={activeIndex === 6} />
        </div>

        {/* Layer 7 (Index 7): 3.4.1 An Writing in Bunker + Đọc thư (Dissolve) */}
        <div
          className={layerClass(7)}
          style={{ '--scene-dur': '1.3s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 7}
        >
          <SceneCh3BunkerWrite
            isActive={activeIndex === 7}
            isPaused={ch3LettersState.isOpen}
            onOpenLetters={openCh3Letters}
          />
        </div>

        {/* Layer 8 (Index 8): 3.4.2 Writing Detail + Đọc thư (Dissolve) */}
        <div
          className={layerClass(8)}
          style={{ '--scene-dur': '1.3s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 8}
        >
          <SceneCh3WritingDetail
            isActive={activeIndex === 8}
            isPaused={ch3LettersState.isOpen}
            onOpenLetters={openCh3Letters}
          />
        </div>

        {/* Layer 9 (Index 9): 3.5.1 Promise Quote + Letter & Hoa Mua (Dissolve) */}
        <div
          className={layerClass(9)}
          style={{ '--scene-dur': '1.3s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 9}
        >
          <SceneCh3Promise isActive={activeIndex === 9} />
        </div>

        {/* Layer 10 (Index 10): 3.5.2 Pressed Hoa Mua Narrative (Dissolve) */}
        <div
          className={layerClass(10)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 10}
        >
          <SceneCh3PressedFlower isActive={activeIndex === 10} />
        </div>

        {/* Layer 11 (Index 11): 3.6.1 Rainy Wait Narrative (Dissolve) */}
        <div
          className={layerClass(11)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 11}
        >
          <SceneCh3RainWait isActive={activeIndex === 11} />
        </div>

        {/* Layer 12 (Index 12): 3.6.2 Empty Rock Postbox in Rain (Dissolve) */}
        <div
          className={layerClass(12)}
          style={{ '--scene-dur': '1.4s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 12}
        >
          <SceneCh3EmptyPostbox isActive={activeIndex === 12} />
        </div>

        {/* ==================== CHƯƠNG 4 (Indices 13..26) ==================== */}

        {/* Layer 13 (Index 13): 4.0 Ngày 30/10/1968 — scrollable */}
        <div
          className={layerClass(13)}
          style={
            {
              '--scene-dur': dipBlackActive ? '0s' : '1.3s',
              '--scene-ease': 'ease-in-out',
            } as React.CSSProperties
          }
          aria-hidden={visualLayer !== 13}
        >
          <SceneOpening
            scrollRef={openingScrollRef}
            isActive={activeIndex === 13}
            isPaused={heldLayer !== null}
          />
        </div>

        {/* Layer 14 (Indices 14, 15, 16): 4.1.1 Bữa cơm — fixed stage with 3 in-place dialogue beats */}
        <div
          className={layerClass(14)}
          style={{ '--scene-dur': '1.1s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 14}
        >
          <SceneMealDialogue
            beat={mealBeat}
            isActive={activeIndex >= 14 && activeIndex <= 16}
          />
        </div>

        {/* Layer 15 (Index 17): 4.2.1 Bunker text */}
        <div
          className={layerClass(15)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 15}
        >
          <SceneBunkerText isActive={activeIndex === 17} />
        </div>

        {/* Layer 16 (Index 18): 4.2.1 Bunker notebook + Flashlight + Thư tay modal */}
        <div
          className={layerClass(16)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 16}
        >
          <SceneBunkerNotebook
            onAdvanceScene={advanceFromNotebook}
            onLetterOpenChange={setIsCh4LetterOpen}
          />
        </div>

        {/* Layer 17 (Index 19): 4.2.2 Rock postbox illustrated scene */}
        <div
          className={layerClass(17)}
          style={{ '--scene-dur': '2.2s', '--scene-ease': 'ease-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 17}
        >
          <SceneRockPostbox isActive={activeIndex === 19} />
        </div>

        {/* Layer 18 (Index 20): 4.3.1 -> 4.3.2 Ngày 31/10/1968 */}
        <div
          className={layerClass(18)}
          style={{ '--scene-dur': '1.4s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 18}
        >
          <SceneOct31Date isActive={activeIndex === 20} onComplete={advanceToBombing} />
        </div>

        {/* Layer 19 (Index 21): 4.3.3 Bombing video / scene */}
        <div
          className={layerClass(19)}
          style={{ '--scene-dur': '2s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 19}
        >
          <SceneOct31Bombing isActive={activeIndex === 21} onComplete={advanceToSmoke} />
        </div>

        {/* Layer 20 (Index 22): S08.5 Smoke engulfing rock postbox */}
        <div
          className={layerClass(20)}
          style={{ '--scene-dur': '1.6s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 20}
        >
          <SceneOct31Smoke isActive={activeIndex === 22} onComplete={advanceToBlack} />
        </div>

        {/* Layer 21 (Index 23): 4.3.4 Black dissolve (5s ease-out + 3s silence) */}
        <div
          className={layerClass(21)}
          style={{ '--scene-dur': '5s', '--scene-ease': 'ease-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 21}
        >
          <SceneOct31Black isActive={activeIndex === 23} onComplete={advanceToMinhReturns} />
        </div>

        {/* Layer 22 (Index 24): S10 Minh returns to old hoa mua tree — 2.2s dissolve */}
        <div
          className={layerClass(22)}
          style={{ '--scene-dur': '2.2s', '--scene-ease': 'ease-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 22}
        >
          <SceneMinhReturns isActive={activeIndex === 24} />
        </div>

        {/* Layer 23 (Index 25): S11 Silver comb in red soil */}
        <div
          className={layerClass(23)}
          style={{ '--scene-dur': '1.6s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 23}
        >
          <SceneCombInSoil isActive={activeIndex === 25} />
        </div>

        {/* Layer 24 (Index 26): 4.3.4 Memorial 13 martyrs & Bà Trần Thị Thông — scrollable */}
        <div
          className={layerClass(24)}
          style={{ '--scene-dur': '1.6s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 24}
        >
          <SceneMemorial scrollRef={memorialScrollRef} isActive={activeIndex === 26} />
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
