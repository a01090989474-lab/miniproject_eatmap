import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade"; // 부드러운 전환을 위해 추가
import "./style.css";

const Visual = () => {
  // 배너 데이터 배열 (5개)
  const bannerData = [
    {
      id: 1,
      title: "방방곡곡",
      sub: "나만의 잇맵을 만들어보세요",
      img: "/images/visual1.jpg",
    },
    {
      id: 2,
      title: "전국 맛집",
      sub: "숨겨진 로컬 맛집 탐방",
      img: "/images/visual2.jpg",
    },
    {
      id: 3,
      title: "여행의 즐거움",
      sub: "함께 떠나는 맛있는 여행",
      img: "/images/visual3.jpg",
    },
    {
      id: 4,
      title: "미식 가이드",
      sub: "실패 없는 메뉴 선택의 기준",
      img: "/images/visual4.jpg",
    },
    {
      id: 5,
      title: "커뮤니티",
      sub: "사람들이 추천하는 진짜 후기",
      img: "/images/visual5.jpg",
    },
  ];

  return (
    <section id="visual">
      <Swiper
        className="main-banner"
        modules={[Pagination, Autoplay, EffectFade]}
        effect="fade" // 슬라이드 전환 효과 (선택사항)
        pagination={{ clickable: true }}
        loop={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        speed={1000}
      >
        {bannerData.map((banner) => (
          <SwiperSlide key={banner.id}>
            <div className="img-box">
              <img src={banner.img} alt={banner.title} />
            </div>
            <div className="text-box">
              <h2>{banner.title}</h2>
              <p>{banner.sub}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Visual;
