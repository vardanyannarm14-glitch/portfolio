// import
import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { boxRadius, flexDisplay, gridDisplay, slideButton } from "../../../styles/style";

export const WorkSwiper = ({ data, width }) => {
    const worksSwiperRef = useRef(null);
    const [workIndex, setWorkIndex] = useState(0);

    return (
        // Custom Swiper
        <>
            <Swiper
                onSwiper={(swiper) => (worksSwiperRef.current = swiper)}
                onSlideChange={(swiper) => setWorkIndex(swiper.realIndex)}
                spaceBetween={20}
                slidesPerView={1}
                grabCursor={true}
                loop={true}
                className="work-section_bottom-swiper"
                style={{ ...gridDisplay }}
            >
                {data.works.map((work) => (
                    <SwiperSlide
                        key={work.id}
                        className='mid-end_work-box'
                        style={{
                            display: 'flex',
                            padding: '24px',
                        }}
                    >
                        <div
                            className="div-slide default-box"
                            style={{
                                padding: width < 968 ? '24px' : 'var(--30px)',
                                width: '100%',
                                ...flexDisplay,
                                ...boxRadius
                            }}
                        >
                            <img
                                className='mid-end_work-img'
                                src={`./public/images/${work.img}.png`}
                                alt="Work Logo"
                                style={{
                                    width: '24px',
                                    height: 'auto',
                                    marginBottom: 'var(--16px)'
                                }}
                            />
                            <h3
                                className="mid-end_work-title"
                                style={{
                                    fontSize: 'var(--20pxfont)',
                                    textAlign: 'center'
                                }}
                            >
                                {work.title}
                            </h3>
                            <p
                                className="mid-end_work-description"
                                style={{
                                    textAlign: 'center',
                                    fontSize: 'var(--16pxfont)'
                                }}
                            >
                                {work.description}
                            </p>
                        </div>
                    </SwiperSlide>
                ))}

            </Swiper>
            <div
                className="slide-btn__box"
                style={{ ...slideButton, gap: '10px' }}
            >
                {data.works.map((reg, button) => (
                    <button
                        key={reg.id}
                        onClick={() => worksSwiperRef.current.slideToLoop(button)}
                        className="slide-box_btn"
                        style={{
                            width: '20px',
                            height: '5px',
                            borderRadius: '10px',
                            background: workIndex === button ? 'var(--blue)' : 'var(--text)',
                            opacity: workIndex === button ? 1 : 0.3
                        }}
                    ></button>
                ))}
            </div>
        </>
    )
}