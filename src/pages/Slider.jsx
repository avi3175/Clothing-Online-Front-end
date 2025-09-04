import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';
import '../assets/styles.css';

import { Pagination } from 'swiper/modules';

const Slider = () => {
  const images = [
    "https://img.freepik.com/premium-photo/standing-full-lenght-portrait-young-trendy-teenager-male-posigin-urban-style-clothes-long-board-skate-transport-against-cement-wall-black-white-photography-fashion_425263-11907.jpg",
    "https://img.freepik.com/premium-photo/teen-boy-with-urban-style-clothes-sitting-asphalt-floor-city-modern-guy-with-hat-alternative-look-pose-town-center-young-people-portrait-male_425263-5806.jpg",
    "https://thumbs.dreamstime.com/b/handsome-teenager-teen-male-boy-young-adult-wearing-white-t-shirt-jeans-background-studio-portrait-cool-standing-arms-279573901.jpg",
    "https://c1.wallpaperflare.com/preview/5/883/788/male-teen-teenager-young-people-boy.jpg",
    "https://wallpapers.com/images/featured/teenage-boy-aesthetic-9jxo2eksx5p74402.jpg",
  ];

  return (
    <div className="p-4">
      <Swiper
        slidesPerView={3}
        centeredSlides={true}
        spaceBetween={30}
        grabCursor={true}
        pagination={{ clickable: true }}
        modules={[Pagination]}
        className="mySwiper"
      >
        {images.map((url, index) => (
          <SwiperSlide key={index}>
            <div className="w-full h-72 overflow-hidden rounded-xl shadow-lg">
              <img
                src={url}
                alt={`Teen ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;
