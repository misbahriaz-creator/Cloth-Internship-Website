import './Slider.css';
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';  // 👈 add this


// Import required modules
import { Navigation, Autoplay } from 'swiper/modules'; 

export default function Slider() {
  useEffect(() => {
    AOS.init({
      duration: 1200, // animation duration
      once: true,     // run only once
    });
  }, []);
  return (
    
    <div>
   <Swiper
      className="mySwiper"
      modules={[Navigation, Autoplay]}   // ✅ register modules
      navigation
      autoplay={{
        delay: 3500,
        disableOnInteraction: false,
      }}
      loop
      speed={800}
    >

  
        <SwiperSlide>
            <div className="bgimg1">
            <div className="container">
                <div className="row">
                    <div className="col-md-12">

                    </div>
                </div>
                </div>
                </div>

            </SwiperSlide>
        <SwiperSlide>
            <div className="bgimg2">
            <div className="container">
                <div className="row">
                    <div className="col-md-12">

                    </div>
                </div>
                </div>
                </div>
        </SwiperSlide>
        <SwiperSlide>
            <div className="bgimg3">
            <div className="container">
                <div className="row">
                    <div className="col-md-12">

                    </div>
                </div>
                </div>
                </div>
        </SwiperSlide>
        <SwiperSlide>
            <div className="bgimg4">
            <div className="container">
                <div className="row">
                    <div className="col-md-12">

                    </div>
                </div>
                </div>
                </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
