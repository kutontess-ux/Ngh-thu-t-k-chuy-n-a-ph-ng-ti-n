import { useCallback, useRef, useState } from 'react';
import { CinemaNavRail } from './components/CinemaNavRail';
import { SceneCombInSoil, SceneMinhReturns } from './components/SceneAftermath';
import { SceneBunkerNotebook, SceneBunkerText } from './components/SceneBunkerLetter';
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
import { useCinemaNavigation } from './hooks/useCinemaNavigation';

// Map 14 navigation states (0..13) to 12 stacked DOM layers (1..3 share the meal stage)
function getLayerForScene(sceneIndex: number): number {
  if (sceneIndex <= 0) return 0; // opening
  if (sceneIndex <= 3) return 1; // meal-1, meal-2, meal-3
  return sceneIndex - 2; // 4->2, 5->3, 6->4, 7->5, 8->6, 9->7, 10->8, 11->9, 12->10, 13->11
}

export function App() {
  const openingScrollRef = useRef<HTMLDivElement | null>(null);
  const memorialScrollRef = useRef<HTMLDivElement | null>(null);
  const [isLetterOpen, setIsLetterOpen] = useState(false);

  const { activeIndex, prevIndex, goTo } = useCinemaNavigation({
    isBlocked: isLetterOpen,
    openingScrollRef,
    memorialScrollRef,
  });

  const activeLayer = getLayerForScene(activeIndex);
  const prevLayer = getLayerForScene(prevIndex);

  const layerClass = (layerIdx: number) => {
    if (layerIdx === activeLayer) return 'cinema-layer is-active';
    if (layerIdx === prevLayer && prevLayer !== activeLayer) return 'cinema-layer is-prev';
    return 'cinema-layer';
  };

  const advanceFromNotebook = useCallback(() => {
    goTo(6);
  }, [goTo]);

  const advanceToBombing = useCallback(() => {
    goTo(8);
  }, [goTo]);

  const advanceToSmoke = useCallback(() => {
    goTo(9);
  }, [goTo]);

  const advanceToBlack = useCallback(() => {
    goTo(10);
  }, [goTo]);

  const advanceToMinhReturns = useCallback(() => {
    goTo(11);
  }, [goTo]);

  const mealBeat: DialogueBeat = activeIndex <= 1 ? 1 : activeIndex === 2 ? 2 : 3;

  return (
    <>
      <CinemaNavRail activeIndex={activeIndex} onSelectScene={goTo} />

      <main className="cinema-viewport" aria-label="Những bức thư không dấu bưu điện — Chương 4">
        {/* Layer 0 (Index 0): 4.0 Ngày 30/10/1968 — scrollable */}
        <div
          className={layerClass(0)}
          style={{ '--scene-dur': '1.1s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 0}
        >
          <SceneOpening scrollRef={openingScrollRef} />
        </div>

        {/* Layer 1 (Indices 1, 2, 3): 4.1.1 Bữa cơm — fixed stage with 3 in-place dialogue beats */}
        <div
          className={layerClass(1)}
          style={{ '--scene-dur': '1.1s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 1}
        >
          <SceneMealDialogue beat={mealBeat} />
        </div>

        {/* Layer 2 (Index 4): 4.2.1 Bunker text */}
        <div
          className={layerClass(2)}
          style={{ '--scene-dur': '1.15s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 2}
        >
          <SceneBunkerText />
        </div>

        {/* Layer 3 (Index 5): 4.2.1 Bunker notebook + Flashlight + Thư tay modal */}
        <div
          className={layerClass(3)}
          style={{ '--scene-dur': '1.25s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 3}
        >
          <SceneBunkerNotebook
            onAdvanceScene={advanceFromNotebook}
            onLetterOpenChange={setIsLetterOpen}
          />
        </div>

        {/* Layer 4 (Index 6): 4.2.2 Rock postbox illustrated scene */}
        <div
          className={layerClass(4)}
          style={{ '--scene-dur': '2.2s', '--scene-ease': 'ease-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 4}
        >
          <SceneRockPostbox isActive={activeIndex === 6} />
        </div>

        {/* Layer 5 (Index 7): 4.3.1 -> 4.3.2 Ngày 31/10/1968 */}
        <div
          className={layerClass(5)}
          style={{ '--scene-dur': '1.4s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 5}
        >
          <SceneOct31Date isActive={activeIndex === 7} onComplete={advanceToBombing} />
        </div>

        {/* Layer 6 (Index 8): 4.3.3 Bombing video / scene */}
        <div
          className={layerClass(6)}
          style={{ '--scene-dur': '2s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 6}
        >
          <SceneOct31Bombing isActive={activeIndex === 8} onComplete={advanceToSmoke} />
        </div>

        {/* Layer 7 (Index 9): S08.5 Smoke engulfing rock postbox */}
        <div
          className={layerClass(7)}
          style={{ '--scene-dur': '1.6s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 7}
        >
          <SceneOct31Smoke isActive={activeIndex === 9} onComplete={advanceToBlack} />
        </div>

        {/* Layer 8 (Index 10): 4.3.4 Black dissolve (5s ease-out + 3s silence) */}
        <div
          className={layerClass(8)}
          style={{ '--scene-dur': '5s', '--scene-ease': 'ease-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 8}
        >
          <SceneOct31Black isActive={activeIndex === 10} onComplete={advanceToMinhReturns} />
        </div>

        {/* Layer 9 (Index 11): S10 Minh returns to old hoa mua tree — 2.2s dissolve */}
        <div
          className={layerClass(9)}
          style={{ '--scene-dur': '2.2s', '--scene-ease': 'ease-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 9}
        >
          <SceneMinhReturns isActive={activeIndex === 11} />
        </div>

        {/* Layer 10 (Index 12): S11 Silver comb in red soil */}
        <div
          className={layerClass(10)}
          style={{ '--scene-dur': '1.6s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 10}
        >
          <SceneCombInSoil isActive={activeIndex === 12} />
        </div>

        {/* Layer 11 (Index 13): 4.3.4 Memorial 13 martyrs & Bà Trần Thị Thông — scrollable */}
        <div
          className={layerClass(11)}
          style={{ '--scene-dur': '1.6s', '--scene-ease': 'ease-in-out' } as React.CSSProperties}
          aria-hidden={activeLayer !== 11}
        >
          <SceneMemorial scrollRef={memorialScrollRef} />
        </div>
      </main>
    </>
  );
}

export default App;
