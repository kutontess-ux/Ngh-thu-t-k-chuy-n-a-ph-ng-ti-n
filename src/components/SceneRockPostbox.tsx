interface SceneRockPostboxProps {
  isActive: boolean;
}

export function SceneRockPostbox({ isActive }: SceneRockPostboxProps) {
  return (
    <section
      className={`cinema-illustrated-scene ${isActive ? 'is-scene-entered' : ''}`}
      aria-labelledby="heading-rock-postbox"
    >
      <h2 id="heading-rock-postbox" className="sr-only">
        Gửi lá thư cuối vào hốc đá
      </h2>

      <img
        src="./assets/images/scene-4-2-postbox.jpg"
        alt="Bàn tay An đặt lá thư gấp tư vào hốc đá rêu phong dưới gốc cây mua già ven đường Truông Bồn trong đêm"
        className="cinema-artwork-bg cinema-ken-burns"
      />

      <div className="cinema-bottom-scrim" aria-hidden="true" />

      <div className="cinema-caption-overlay">
        <p className="cinema-caption-text">
          Viết xong, An gấp tờ giấy làm tư. An gửi lá thư vào hốc đá quen thuộc rồi trở về cùng
          đồng đội.
        </p>
      </div>
    </section>
  );
}
