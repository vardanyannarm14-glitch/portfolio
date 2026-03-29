import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useRef, useState } from "react";
import { gridDisplay, slideButton } from "../../../styles/style";

export const DetailsSwiper = ({ data, width }) => {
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
                <h3
                    className="home-mid__title"
                    style={{
                        textAlign: 'center',
                        fontSize: 'var(--24pxfont)',
                        marginBlock: 'var(--48px)'
                    }}
                >“About Me”</h3>
                {data.details.map((det, index) => (
                    <SwiperSlide
                        key={index}
                        className="about-me_item"
                        style={{
                            display: 'grid',
                            gap: 'var(--16px)',
                            marginBottom: 'var(--48px)',
                            padding: '24px'
                        }}
                    >
                        <div
                            className="default-box"
                            style={{
                                borderRadius: '12px',
                                padding: '24px',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                flexDirection: 'column'
                            }}
                        >
                            <img
                                className="detail-img"
                                src={`./public/images/${det.img}.png`} alt="Logo?"
                                style={{
                                    width: '24px',
                                    height: '24px'
                                }}
                            />
                            <h3
                                className="home-mid__title"
                                style={{
                                    fontSize: 'var(--20pxfont)'
                                }}
                            >
                                {det.title}
                            </h3>
                            <div
                                className="text-box"
                                style={{
                                    marginTop: 'var(--16px)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '5px'
                                }}
                            >
                                {det.description.map((u, index) => (
                                    <p
                                        key={index}
                                        className="mid-end_work-description"
                                        style={{
                                            textAlign: 'start',
                                            fontSize: 'var(--16pxfont)',
                                        }}
                                    >
                                        {width > 1124 ? `• ${u}` : `${u}`}
                                    </p>
                                ))}
                            </div>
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