export type DialogueBeat = 1 | 2 | 3;

interface SceneMealDialogueProps {
  beat: DialogueBeat;
}

export function SceneMealDialogue({ beat }: SceneMealDialogueProps) {
  const leftLine =
    beat === 3 ? 'Rứa cí anh lái xe nớ của mi thì răng' : 'Sau ni về nhà mi định mần chi';
  const rightLine = beat === 3 ? 'Thì để anh nớ chở e đi học' : 'Cò lẹ em đi học lại';

  return (
    <section
      className="cinema-centered-parchment parchment-dark"
      aria-labelledby="heading-meal-dialogue"
    >
      <h2 id="heading-meal-dialogue" className="sr-only">
        Cuộc trò chuyện trong bữa cơm ngày 30 tháng 10 năm 1968
      </h2>

      <div
        className="meal-stage"
        role="group"
        aria-label="Phân cảnh đối thoại bữa cơm giữa An và bạn đồng đội"
      >
        <div className={`meal-bubble-left ${beat === 3 ? 'is-wide' : ''}`}>
          <img src="./assets/images/bubble-left.png" alt="" />
        </div>
        <p className="meal-text-left" aria-live="polite">
          {leftLine}
        </p>

        <div className={`meal-bubble-right ${beat >= 2 ? 'is-shown' : ''}`}>
          <img src="./assets/images/bubble-right.png" alt="" />
        </div>
        <p
          className={`meal-text-right ${beat >= 2 ? 'is-shown' : ''} ${
            beat === 3 ? 'is-beat-3' : ''
          }`}
          aria-live="polite"
        >
          {rightLine}
        </p>

        <div className="meal-char-friend">
          <img
            src="./assets/images/char-ban-cua-an.png"
            alt="Bạn đồng đội của An đang ngồi ăn cơm trong lán nghỉ"
          />
        </div>

        <div className="meal-prop-kitchen">
          <img src="./assets/images/prop-bep-an.png" alt="Mâm cơm đơn sơ của tiểu đội" />
        </div>

        <div className="meal-char-an">
          <img src="./assets/images/char-an.png" alt="An đang ngồi ăn cơm và trò chuyện" />
        </div>
      </div>
    </section>
  );
}
