import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useRef, useState } from 'react';
import { gridDisplay, slideButton } from "../../../styles/style";

export const ResumeMidSwiper = ({ resumeData, width }) => {
    const slideSwiperRef = useRef(null);
    const [slideIndex, setSlideIndex] = useState(0);

    return (
        <div className="resume-mid-swiper">
            <Swiper
                onSwiper={(swiper) => (slideSwiperRef.current = swiper)}
                onSlideChange={(swiper) => setSlideIndex(swiper.realIndex)}
                spaceBetween={20}
                slidesPerView={1}
                grabCursor={true}
                loop={true}
                style={{ ...gridDisplay }}
            >
                {resumeData.info.map((s, index) => (
                    <SwiperSlide
                        className="personal-box"
                        style={{
                            display: 'flex',
                            padding: '24px',
                        }}
                    >
                        <div
                            className="slide-box resume-item default-box"
                            key={index}
                        >
                            <h3 className='profile-title'>{s.title}</h3>
                            {s.listItem.map((g, index) => (
                                <p key={index} className='profile-description'>{g}</p>
                            ))}
                        </div>

                    </SwiperSlide>
                ))}
            </Swiper>
            <div
                className="slide-btn__box"
                style={{ ...slideButton, gap: '10px' }}
            >
                {resumeData.info.map((ref, button) => (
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
        </div>
    )
}