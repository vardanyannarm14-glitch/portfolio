// import
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useRef, useState } from "react";
import { gridDisplay, slideButton } from "../../../styles/style";
import "../Resume.css";

export const ResumeSwiper = ({ resumeData, isOpen }) => {
    const slideSwiperRef = useRef(null);
    const [slideIndex, setSlideIndex] = useState(0);

    const slides = [
        {
            id: "hambal",
            type: "hambal",
        },
        ...resumeData.skill,
    ];

    return (
        <div className="resume-swiper">
            <Swiper
                onSwiper={(swiper) => (slideSwiperRef.current = swiper)}
                onSlideChange={(swiper) => setSlideIndex(swiper.realIndex)}
                spaceBetween={20}
                slidesPerView={1}
                grabCursor={true}
                loop={true}
                style={{ ...gridDisplay }}
            >
                <SwiperSlide
                    className="personal-box"
                    style={{
                        display: "flex",
                        padding: "24px",
                    }}
                >
                    <div className="slide-box resume-item default-box">
                        <h3 className="personal-box_title">
                            Personal Information
                        </h3>

                        <h4 className="personal-box_title">
                            Armen Vardanyan
                        </h4>

                        <h5 className="personal-box_text">
                            Frontend Developer
                        </h5>

                        <p className="personal-box_text">
                            📍 Yerevan, Armenia
                        </p>

                        <p className="personal-box_text">
                            📞 +374 96 312 779
                        </p>

                        <p className="personal-box_text">
                            🌐 Portfolio: MyPortfolio.com
                        </p>
                    </div>
                </SwiperSlide>
                {resumeData.skill.map((item) => (
                    <SwiperSlide
                        key={item.id}
                        className="skill-item"
                        style={{
                            display: "flex",
                            padding: "24px",
                        }}
                    >
                        <div className="slide-box resume-item default-box">
                            <h3
                                style={{
                                    fontSize: "var(--18pxfont)",
                                }}
                            >
                                {item.title}
                            </h3>

                            {item.text.map((textData, index) => (
                                <p
                                    key={index}
                                    style={{
                                        fontSize: "var(--16pxfont)",
                                    }}
                                >
                                    • {textData}
                                </p>
                            ))}
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
            <div
                className="slide-btn__box"
                style={{
                    ...slideButton,
                    gap: "10px",
                }}
            >
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() =>
                            slideSwiperRef.current?.slideToLoop(index)
                        }
                        className="slide-box_btn"
                        style={{
                            width: "20px",
                            height: "5px",
                            border: "none",
                            cursor: "pointer",
                            borderRadius: "10px",
                            background:
                                slideIndex === index
                                    ? "var(--blue)"
                                    : "var(--text)",
                            opacity: slideIndex === index ? 1 : 0.3,
                        }}
                    />
                ))}
            </div>
        </div>
    );
};