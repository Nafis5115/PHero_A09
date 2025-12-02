import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import { Pagination, Autoplay } from "swiper/modules";
import { Link } from "react-router";

const Hero = () => {
  const swiperImages = [
    "https://plus.unsplash.com/premium_photo-1682125853703-896a05629709?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bXVzaWN8ZW58MHx8MHx8fDA%3D",
    "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bXVzaWN8ZW58MHx8MHx8fDA%3D",
    "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bXVzaWN8ZW58MHx8MHx8fDA%3D",
  ];
  return (
    <div id="home">
      <section className="container mx-auto px-6 lg:px-12 mt-8">
        <div className="rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
          <div className="p-8 bg-linear-to-r from-indigo-600 to-indigo-400 text-white">
            <h1 className="text-4xl font-extrabold leading-tight">
              SkillSwap — Learn & Share Locally
            </h1>
            <p className="mt-4 text-lg opacity-90">
              Browse nearby skills, connect with local providers, and exchange
              knowledge. From guitar to coding — find your next skill today.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="#skills"
                className="px-5 py-3 bg-white text-indigo-600 rounded-md font-semibold"
              >
                Browse Skills
              </a>
              <Link
                to={"/signUp"}
                className="px-5 py-3 border border-white rounded-md text-white"
              >
                Become a Provider
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3">
              <div className="text-center">
                <div className="text-2xl font-bold">1.2k</div>
                <div className="text-xs">Active Users</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">320</div>
                <div className="text-xs">Sessions Booked</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">85</div>
                <div className="text-xs">Providers</div>
              </div>
            </div>
          </div>
          <style>
            {`
      .swiper-pagination-bullet {
        background: white !important;
        opacity: 0.5;
      }
      .swiper-pagination-bullet-active {
        background: white !important;
        opacity: 1;
      }
    `}
          </style>
          <div className="p-6 bg-white">
            <div className="rounded-lg overflow-hidden shadow-lg">
              <div className="relative h-100">
                <div className="absolute bottom-4 left-4 z-10 bg-black/50 text-white px-3 py-1 rounded">
                  Guitar • Music
                </div>

                <Swiper
                  modules={[Autoplay, Pagination]}
                  autoplay={{
                    delay: 1500,
                    disableOnInteraction: false,
                  }}
                  loop={true}
                  pagination={{
                    clickable: true,
                  }}
                  className="h-full"
                >
                  {swiperImages.map((image) => (
                    <SwiperSlide>
                      <div
                        className="h-full bg-cover bg-center"
                        style={{
                          backgroundImage: `url(${image})`,
                        }}
                      ></div>
                      <div className="absolute inset-0 bg-black/30 backdrop-blur-xs"></div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
