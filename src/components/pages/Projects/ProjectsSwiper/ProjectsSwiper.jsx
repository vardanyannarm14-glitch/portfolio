import { boxRadius, flexDisplay, gridDisplay } from "../../../styles/style"
import { useRef, useState } from "react";
import './ProjectsSwiper.css'

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export const ProjectsSwiper = ({ projectsData, width }) => {
    const projectsSwiperRef = useRef(null);
    const [projectsIndex, setProjectsIndex] = useState(0);
    const nextSlide = () => {
        if (projectsSwiperRef.current) {
            projectsSwiperRef.current.slideNext()
        }
    }

    const prevSlide = () => {
        if (projectsSwiperRef.current) {
            projectsSwiperRef.current.slidePrev()
        }
    }

    return (
        <>
            <Swiper
                onSwiper={(swiper) => (projectsSwiperRef.current = swiper)}
                onSlideChange={(swiper) => setProjectsIndex(swiper.activeIndex)}
                spaceBetween={20}
                slidesPerView={1}
                grabCursor={true}
                loop={true}
                className="work-section_bottom-swiper"
                style={{
                    ...gridDisplay,
                }}
            >

                {projectsData.blocks.map((item) => (
                    <SwiperSlide
                        className="project-box"
                        key={item.id}
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            margin: 0,
                            padding: '24px'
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
                                className="project-box__img"
                                src={`./public/images/${item.href}.png`}
                                alt="Photo"
                                style={{
                                    borderRadius: '12px',
                                    width: '100%',
                                    marginBottom: 'var(--16px)'
                                }}
                            />
                            <h4
                                className="project-box__title"
                                style={{
                                    fontSize: 'var(--20pxfont)',
                                    textAlign: 'start',
                                    width: '100%'
                                }}
                            >
                                {item.title}
                            </h4>
                            <p
                                className="project-box__description"
                                style={{
                                    fontSize: 'var(--16pxfont)'
                                }}
                            >
                                {item.description}
                            </p>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
            <div
                className="button-box"
                style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: 'var(--16px)',
                    marginBottom: 'var(--48px)'
                }}
            >
                <button
                    className="swiper-button default-box swiper-button_prev"
                    onClick={prevSlide}
                >
                    <FaArrowLeft />
                </button>
                <button
                    className="swiper-button default-box swiper-button_next"
                    onClick={nextSlide}
                >
                    <FaArrowRight />
                </button>
            </div>
        </>
    )
}