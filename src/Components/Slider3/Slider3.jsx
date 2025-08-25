import './Slider3.css'
import instaimg from '../Images/instaimg.png'
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react'
import { FaInstagram } from "react-icons/fa";

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/autoplay';  // 👈 add this

// import required modules
import { Navigation, Autoplay } from 'swiper/modules'; 
import img1 from '../Images/slider31.jpg'
import img2 from '../Images/slider32.jpg'
import img3 from '../Images/slider33.jpg'
import img4 from '../Images/slider34.jpg'
import img5 from '../Images/slider35.jpg'
import img6 from '../Images/slider36.jpg'
import img7 from '../Images/slider37.jpg'
import img8 from '../Images/slider38.jpg'
import img9 from '../Images/slider39.jpg'
import img10 from '../Images/slider310.jpg'
import img11 from '../Images/slider311.jpg'
import img12 from '../Images/slider312.jpg'
export default function Slider3() {
  useEffect(() => {
      AOS.init({
        duration: 1200, // animation duration
        once: true,     // run only once
      });
    }, []);
  return (
    <div>
      <div className="maindivslider3">
        <div className="heading3">
          <img src={instaimg} alt="" />
          <h4>#nishat</h4>
        </div>

        <Swiper
  navigation={true}
   autoplay={{
        delay: 3500,
        disableOnInteraction: false,
      }}
  modules={[Navigation , Autoplay]}
  className="mySwiper3"
  loop={true}              // 👈 enables infinite loop
  loopFillGroupWithBlank={true} // 👈 avoids empty space at the end
  speed={600}              // 👈 smooth transition speed (ms)
>
  {/* Slide 1 */}
  <SwiperSlide>
    <div className="slide-row">
      <div className="box"><img src={img1} alt="" /><FaInstagram className="insta-icon" /></div>
      <div className="box"><img src={img2} alt="" /><FaInstagram className="insta-icon" /></div>
      <div className="box"><img src={img3} alt="" /><FaInstagram className="insta-icon" /></div>
    </div>
  </SwiperSlide>

  {/* Slide 2 */}
  <SwiperSlide>
    <div className="slide-row">
      <div className="box"><img src={img4} alt="" /><FaInstagram className="insta-icon" /></div>
      <div className="box"><img src={img5} alt="" /><FaInstagram className="insta-icon" /></div>
      <div className="box"><img src={img6} alt="" /><FaInstagram className="insta-icon" /></div>
    </div>
  </SwiperSlide>

  {/* Slide 3 */}
  <SwiperSlide>
    <div className="slide-row">
      <div className="box"><img src={img7} alt="" /><FaInstagram className="insta-icon" /></div>
      <div className="box"><img src={img8} alt="" /><FaInstagram className="insta-icon" /></div>
      <div className="box"><img src={img9} alt="" /><FaInstagram className="insta-icon" /></div>
    </div>
  </SwiperSlide>

  {/* Slide 4 */}
  <SwiperSlide>
    <div className="slide-row">
      <div className="box"><img src={img10} alt="" /><FaInstagram className="insta-icon" /></div>
      <div className="box"><img src={img11} alt="" /><FaInstagram className="insta-icon" /></div>
      <div className="box"><img src={img12} alt="" /><FaInstagram className="insta-icon" /></div>
    </div>
  </SwiperSlide>
</Swiper>

      </div>
    </div>
  )
}
