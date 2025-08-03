'use client';

import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Keyboard, Mousewheel } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface ImageGalleryProps {
  images: string[];
  title?: string;
}

export default function ImageGallery({ images, title }: ImageGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="min-h-[400px] flex items-center justify-center bg-gray-100">
        <p className="text-gray-500">No images available</p>
      </div>
    );
  }

  return (
    <div className="relative w-full">
      {/* Desktop Gallery */}
      <div className="hidden md:block">
        <Swiper
          modules={[Navigation, Pagination, Keyboard, Mousewheel]}
          spaceBetween={0}
          slidesPerView={6}
          navigation={true}
          pagination={false}
          keyboard={{ enabled: true }}
          mousewheel={true}
          loop={true}
          onSlideChange={(swiper: SwiperType) => setCurrentIndex(swiper.activeIndex)}
          className="h-[600px]"
          breakpoints={{
            1024: {
              slidesPerView: 3,
              spaceBetween: 0
            },
            1280: {
              slidesPerView: 4,
              spaceBetween: 0
            },
            1536: {
              slidesPerView: 5,
              spaceBetween: 0
            }
          }}
        >
          {images.map((image, index) => (
            <SwiperSlide key={index}>
              <div className="h-full flex items-center justify-center">
                <img
                  src={image}
                  alt={`${title || 'Gallery'} image ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Mobile Gallery */}
      <div className="md:hidden">
        <Swiper
          modules={[Navigation, Pagination, Keyboard, Mousewheel]}
          spaceBetween={0}
          slidesPerView={1}
          navigation={true}
          pagination={false}
          keyboard={{ enabled: true }}
          mousewheel={true}
          loop={true}
          onSlideChange={(swiper: SwiperType) => setCurrentIndex(swiper.activeIndex)}
          className="h-[600px] w-full"
        >
          {images.map((image, index) => (
            <SwiperSlide key={index} className="w-full h-full">
              <div className="w-full h-full flex items-center justify-center">
                <img
                  src={image}
                  alt={`${title || 'Gallery'} image ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Custom Swiper Styles */}
      <style jsx global>{`
        .swiper-button-next,
        .swiper-button-prev {
          color: white !important;
          width: 40px !important;
          height: 40px !important;
          transition: all 0.3s ease;
        }
        
        .swiper-button-next:hover,
        .swiper-button-prev:hover {
          color: #f3f4f6 !important;
        }
        
        .swiper-button-next::after,
        .swiper-button-prev::after {
          font-size: 16px !important;
        }
        
        .swiper-slide {
          transition: transform 0.3s ease;
        }
        
        .swiper-slide:hover {
          transform: scale(1.05);
        }
      `}</style>
    </div>
  );
} 