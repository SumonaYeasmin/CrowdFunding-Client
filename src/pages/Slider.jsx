import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Slider = () => {
    return (
        <div className="container mx-auto my-16">
            <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 2000, pauseOnMouseEnter: true }}
                loop={true}
                spaceBetween={20}
                slidesPerView={1}
                className="rounded-lg overflow-hidden shadow-lg"
            >
                {/* Slide 1 */}
                <SwiperSlide>
                    <div className="relative h-[300px] md:h-[450px] xl:h-[550px] flex items-center justify-center">
                        <img
                            src="https://i.imgur.com/Ny2n5oN.jpeg"
                            className="w-full h-full" />
                        <div className="absolute px-10 md:px-28  flex flex-col justify-center items-center h-full  w-full">
                            <h2 className=" text-2xl md:text-4xl font-bold text-white drop-shadow-lg text-center">
                                Support a Personal Cause
                            </h2>
                            <p className="text-base md:text-lg text-white mt-2 drop-shadow-lg text-center">
                                Help raise funds for personal issues and make a difference in someone's life.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                {/* Slide 2 */}
                <SwiperSlide>
                    <div className="relative h-[300px] md:h-[450px] xl:h-[550px] flex items-center justify-center">
                        <img
                            src="https://i.imgur.com/Ny2n5oN.jpeg"
                            className="w-full h-full" />
                        <div className="absolute px-10 md:px-28  flex flex-col justify-center items-center w-full h-full">
                            <h2 className="text-2xl md:text-4xl font-bold text-white drop-shadow-lg text-center">
                            Kickstart Your Startup
                            </h2>
                            <p className="text-base md:text-lg text-white mt-2 drop-shadow-lg text-center">
                            Fund your innovative ideas and take your startup to the next level.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                {/* Slide 3 */}
                <SwiperSlide>
                    <div className="relative h-[300px] md:h-[450px] xl:h-[550px] flex items-center justify-center">
                        <img
                            src="https://i.imgur.com/UxNcNcZ.jpeg"
                            className="w-full h-full" />
                        <div className="absolute px-10 md:px-28  flex flex-col justify-center items-center w-full h-full">

                            <h2 className="text-2xl md:text-4xl font-bold text-white drop-shadow-lg text-center">
                            Creative Projects Awaiting Support
                            </h2>
                            <p className="text-base md:text-lg text-white mt-2 drop-shadow-lg text-center">
                            Fund creative projects that inspire and impact communities.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="relative h-[300px] md:h-[450px] xl:h-[550px] flex items-center justify-center">
                        <img
                            src="https://i.imgur.com/YNhLrea.jpeg"
                            className="w-full h-full" />
                        <div className="absolute px-10 md:px-28  flex flex-col justify-center items-center w-full h-full">
                            <h2 className="text-2xl text-center md:text-4xl font-bold text-white drop-shadow-lg">
                                Join Our Winter Donation Campaign
                            </h2>
                            <p className="text-base md:text-lg text-white mt-2 drop-shadow-lg text-center">
                                Help us reach underprivileged communities across Bangladesh. Together, we can ensure a warmer winter for everyone.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>
    );
};

export default Slider;