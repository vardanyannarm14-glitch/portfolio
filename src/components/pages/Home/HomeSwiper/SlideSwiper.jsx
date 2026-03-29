import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { gridDisplay, slideButton } from "../../../styles/style";
import { useRef, useState } from "react";

export const CustomSwiper = ({ data, width }) => {
    const slideSwiperRef = useRef(null);
    const [slideIndex, setSlideIndex] = useState(0);

    return (
        <>
            <Swiper
                onSwiper={(swiper) => (slideSwiperRef.current = swiper)}
                onSlideChange={(swiper) => setSlideIndex(swiper.realIndex)}
                spaceBetween={20}
                slidesPerView={1}
                grabCursor={true}
                loop={true}
                className="work-section_bottom-swiper"
                style={{ ...gridDisplay }}
            >
                {data.slide.map((slide) => (
                    <SwiperSlide
                        key={slide.id}
                        className='mid-end_work-box'
                        style={{
                            display: 'flex',
                            padding: '24px',
                            fontSize: 'var(--16pxfont)'
                        }}
                    >
                        <div
                            className='default-box'
                            style={{
                                borderRadius: '12px',
                                padding: width < 968 ? '24px' : 'var(--30px)',
                            }}
                        >
                            {slide.description}
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
            <div
                className="slide-btn__box"
                style={{ ...slideButton, gap: '10px' }}
            >
                {data.slide.map((ref, button) => (
                    <button
                        key={button}
                        onClick={() => slideSwiperRef.current.slideToLoop(button)}
                        className="slide-box_btn"
                        style={{
                            width: '20px',
                            height: '5px',
                            borderRadius: '10px',
                            background: slideIndex === button ? 'var(--blue)' : 'var(--text)',
                            opacity: slideIndex === button ? 1 : 0.3
                        }}
                    ></button>
                ))}
            </div>
        </>
    )
}