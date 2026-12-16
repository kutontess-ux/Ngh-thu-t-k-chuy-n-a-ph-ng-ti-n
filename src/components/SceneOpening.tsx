interface SceneOpeningProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
}

export function SceneOpening({ scrollRef }: SceneOpeningProps) {
  return (
    <div ref={scrollRef} className="cinema-scroll-layer">
      <section
        className="cinema-scroll-inner parchment-dark"
        aria-labelledby="heading-oct-30"
      >
        <div className="scene-opening-inner">
          <h1 id="heading-oct-30" className="scene-title-display">
            Ngày 30/10/1968
          </h1>

          <p className="scene-body-narrative">
            Ngày 30 tháng 10 năm 1968. Ở Truông Bồn, những câu chuyện về ngày trở về bỗng được nhắc
            đến nhiều hơn. Một số đội viên đã hết thời hạn phục vụ, chuẩn bị rời đơn vị để trở về
            quê hương. Trong lán nghỉ, mọi người ríu rít kể cho nhau nghe những dự định còn dang dở.
            Người muốn về giúp cha mẹ làm ruộng, người mong được tiếp tục đi học, có người đã tính
            đến chuyện dựng vợ, gả chồng.
          </p>

          <figure className="scene-opening-photo-wrap">
            <img
              src="./assets/images/scene-4-0-tnxp.png"
              alt="Ảnh tư liệu lực lượng thanh niên xung phong thời chiến quây quần viết thư và trò chuyện trong lán nghỉ"
              className="scene-opening-photo"
              width={953}
              height={625}
              loading="eager"
            />
          </figure>
        </div>
      </section>
    </div>
  );
}
