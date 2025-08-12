// ProductSwiper.jsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useNavigate } from "react-router-dom"; // ✅ import hook

// Local images
import jacketImg from "../assets/jacket.jpg";
import dressImg from "../assets/dress.jpg";
import sweaterImg from "../assets/sweater.jpg";
import trenchcoatImg from "../assets/trenchcoat.jpg";

const products = [
  { title: "SOFT LEATHER JACKETS", desc: "Scelerisque duis aliquam qui lorem ipsum dolor amet officiis debitis rerum.", image: jacketImg },
  { title: "VINTAGE SUMMER DRESS", desc: "Quis autem vel eum iure reprehenderit qui in ea velit officiis debitis rerum.", image: dressImg },
  { title: "OUT CROP SWEATER", desc: "Nam libero tempore, cum soluta nobis est eligendi optio officiis debitis rerum.", image: sweaterImg },
  { title: "CLASSIC TRENCH COAT", desc: "Temporibus autem quibusdam et aut officiis debitis rerum soluta nobis est.", image: trenchcoatImg },
];

const ProductSwiper = () => {
  const navigate = useNavigate(); // ✅ create navigate function

  return (
    <>
      <style>
        {`
          .swiper, .swiper-slide {
            overflow: visible !important;
          }
        `}
      </style>

      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={30}
        slidesPerView={3}
        navigation
        pagination={{ clickable: true }}
        loop
        breakpoints={{
          0: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {products.map((product, index) => (
          <SwiperSlide key={index}>
            <div className="max-w-sm mx-auto overflow-hidden bg-white rounded-xl shadow-md transition-transform duration-300 hover:-translate-y-2 hover:scale-105 hover:shadow-2xl">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-[400px] object-cover rounded-t-xl"
              />
              <div className="p-4 text-center">
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 uppercase mb-2">
                  {product.title}
                </h3>
                <p className="text-sm text-gray-600">{product.desc}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* ✅ Button navigates to /products */}
      <div className="text-center mt-8">
        <button
          className="px-6 py-3 bg-sky-700 text-white font-semibold rounded-md shadow-md hover:bg-sky-900 transition"
          onClick={() => navigate("/products")}
        >
          View All Products
        </button>
      </div>
    </>
  );
};

export default ProductSwiper;
