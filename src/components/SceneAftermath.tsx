import { useEffect, useState } from 'react';

interface SceneMinhReturnsProps {
  isActive: boolean;
}

export function SceneMinhReturns({ isActive }: SceneMinhReturnsProps) {
  return (
    <section
      className={`cinema-illustrated-scene ${isActive ? 'is-scene-entered' : ''}`}
      aria-labelledby="heading-minh-returns"
    >
      <h2 id="heading-minh-returns" className="sr-only">
        Chiều 31 tháng 10 năm 1968: Minh quay lại bên gốc cây mua già
      </h2>

      <img
        src="./assets/images/scene-4-4-minh-returns.jpg"
        alt="Chiều 31 tháng 10 năm 1968, Minh quỳ bên gốc cây mua già và hốc đá trên con đường Truông Bồn tan hoang, run rẩy cầm tờ giấy gấp tư"
        className="cinema-artwork-bg cinema-ken-burns"
      />

      <div className="cinema-bottom-scrim cinema-bottom-scrim-tall" aria-hidden="true" />

      <div className="cinema-caption-overlay">
        <p className="cinema-caption-text">
          Chiều 31/10/1968. Trời đã quang mây, nắng chiều hắt xuống cung đường Truông Bồn tan hoang
          cày xới. Minh dừng xe bên gốc cây mua già, run rẩy lấy từ hốc đá tờ giấy gấp tư còn vương
          bụi đất đỏ — dòng chữ cuối vẫn vẹn nguyên: <em>“Em đợi anh.”</em>
        </p>
      </div>
    </section>
  );
}

interface SceneCombInSoilProps {
  isActive: boolean;
}

export function SceneCombInSoil({ isActive }: SceneCombInSoilProps) {
  const [showSecondLine, setShowSecondLine] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setShowSecondLine(false);
      return;
    }
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(
      () => setShowSecondLine(true),
      reducedMotion ? 350 : 2100,
    );
    return () => window.clearTimeout(timer);
  }, [isActive]);

  return (
    <section
      className={`cinema-illustrated-scene ${isActive ? 'is-scene-entered' : ''}`}
      aria-labelledby="heading-comb-soil"
    >
      <h2 id="heading-comb-soil" className="sr-only">
        Chiếc lược bạc nằm yên dưới lớp đất đỏ
      </h2>

      <img
        src="./assets/images/scene-4-5-comb-soil.jpg"
        alt="Góc nhìn từ trên cao xuống lớp đất đỏ cày xới Truông Bồn, nơi chiếc lược nhôm có một chiếc răng hơi cong nằm yên bên vài cánh hoa mua tím"
        className="cinema-artwork-bg cinema-ken-burns"
      />

      <div className="comb-silver-glint" aria-hidden="true" />
      <div className="cinema-bottom-scrim cinema-bottom-scrim-tall" aria-hidden="true" />

      <div className="cinema-caption-overlay">
        <p className="cinema-caption-text">
          Minh ngẩng lên tìm bóng áo xanh quen thuộc, nhưng không còn ai nữa.
        </p>
        <p className={`cinema-caption-text cinema-caption-followup ${showSecondLine ? 'is-shown' : ''}`}>
          O An và đồng đội đã mãi mãi nằm lại trong lòng đất mẹ Truông Bồn ở tuổi hai mươi. Dưới
          lớp đất đỏ cày xới, chiếc lược nhôm đẽo từ mảnh xác máy bay vẫn nằm yên lặng lẽ...
        </p>
      </div>
    </section>
  );
}
