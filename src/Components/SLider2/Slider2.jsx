import React from 'react';
import './Slider2.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';


export default function Slider2() {
  return (
    <div>
      <Swiper
        slidesPerView={6}   // show 6 slides at once
        spaceBetween={10}   // gap between slides
        breakpoints={{
          0: {
            slidesPerView: 3, // 👈 for very small screens
          },
          600: {
            slidesPerView: 2, // 👈 tablets
          },
          800: {
            slidesPerView: 3, // 👈 your request: show 3 when width ≤ 800px
          },
          1024: {
            slidesPerView: 6, // 👈 back to 6 for desktops
          }
        }}
       
        className="mySwiperfull"
      >
        <SwiperSlide><div className="imgdiv1"></div><h5 className="caption">Ammi Aur mei</h5></SwiperSlide>
        <SwiperSlide><div className="imgdiv2"></div><h5 className="caption">Unstitched Glow</h5></SwiperSlide>
        <SwiperSlide><div className="imgdiv3"></div><h5 className="caption">Endless Summer</h5></SwiperSlide>
        <SwiperSlide><div className="imgdiv4"></div><h5 className="caption">Pret Story</h5></SwiperSlide>
        <SwiperSlide><div className="imgdiv5"></div><h5 className="caption">Men's Club</h5></SwiperSlide>
        <SwiperSlide><div className="imgdiv6"></div><h5 className="caption">Threads Of Freedom</h5></SwiperSlide>
        <SwiperSlide><div className="imgdiv7"></div><h5 className="caption">Luxe Pet Summer</h5></SwiperSlide>
        <SwiperSlide><div className="imgdiv8"></div><h5 className="caption">Unstitched Luxury Essence</h5></SwiperSlide>
        <SwiperSlide><div className="imgdiv9"></div><h5 className="caption">Wardrobe Refresh</h5></SwiperSlide>
        <SwiperSlide><div className="imgdiv10"></div><h5 className="caption">Shop By Concept</h5></SwiperSlide>
      </Swiper>
    </div>
  );
}
