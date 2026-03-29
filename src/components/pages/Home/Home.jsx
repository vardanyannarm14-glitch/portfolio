// import
import "./Home.css";
import "swiper/css";
import { size, flexDisplay, fontSizes, fontSizeMid, boxRadius } from "../../styles/style.js";
import { CustomSwiper } from "./HomeSwiper/SlideSwiper.jsx";
import { WorkSwiper } from "./HomeSwiper/WorkSwiper.jsx";
import { DetailsSwiper } from "./HomeSwiper/DetailsSwiper.jsx";

export const Home = ({ data, width }) => {

    // page
    return width > 600 ? (
        <div className="home">
            <div
                className="home-mid home-mid__container"
                style={{
                    marginBottom: 'var(--48px)'
                }}
            >
                <div
                    className="mid-start"
                    style={{
                        marginBottom: '48px',
                        ...flexDisplay
                    }}
                >
                    <img
                        className='home-mid__img '
                        src="./public/images/portfolio_people1.png"
                        alt="Barev?"
                        style={{
                            borderRadius: '50%',
                            ...size
                        }}
                    />
                    <h4
                        className='home-mid__title'
                        style={{ ...fontSizeMid }}
                    >
                        “Welcome to My Portfolio”
                    </h4>
                    <p
                        className='home-mid__description'
                        style={{ ...fontSizes }}
                    >
                        I am a passionate developer and designer with a knack for creating elegant solutions in the least amount of time. Welcome to my professional corner on the internet!
                    </p>
                </div>
                <div
                    className="mid-end"
                    style={{
                        display: 'flex',
                        flexDirection: width < 968 ? 'column' : 'row',
                        justifyContent: 'space-between',
                        gap: 'var(--30px)',
                    }}
                >
                    {data.works.map((work) => (
                        <div
                            key={work.id}
                            className='mid-end_work-box default-box'
                            style={{
                                padding: width < 968 ? '24px' : 'var(--30px)',
                                ...flexDisplay,
                                ...boxRadius

                            }}
                        >
                            <img
                                className='mid-end_work-img'
                                src={`./public/images/${work.img}.png`}
                                alt="Work Logo"
                                style={{
                                    width: 'var(--32px)',
                                    height: 'auto',
                                    marginBottom: 'var(--16px)'
                                }}
                            />
                            <h3
                                className="mid-end_work-title"
                                style={{
                                    fontSize: 'var(--20pxfont)',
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
                    ))}
                </div>
            </div>
            <div
                className="home-end__container default-box"
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    textAlign: 'start',
                    marginBottom: 'var(--30px)',
                    gap: 'var(--24px)',
                    padding: 'var(--24px)',
                    ...boxRadius,
                }}
            >
                {data.slide.map((e) => (
                    <p style={{
                        fontSize: 'var(--16pxfont)'
                    }}
                        key={e.id}
                        className="end-info"
                    >
                        {e.description}
                    </p>
                ))}
            </div>
            <div
                className="about-me about-me__container"
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--16px)'
                }}
            >
                <h3
                    className="home-mid__title"
                    style={{
                        textAlign: 'center',
                        fontSize: 'var(--24pxfont)',
                        marginBlock: 'var(--48px)'
                    }}
                >“About Me”</h3>
                <div
                    className="about-me_item"
                    style={{
                        display: 'grid',
                        gridTemplate: width > 1124 ? '1fr / repeat(4, 1fr)' : 'repeat(2, 1fr) / repeat(2, 1fr)',
                        gap: 'var(--16px)',
                        marginBottom: 'var(--48px)'
                    }}
                >
                    {data.details.map((det, index) => (
                        <div
                            key={index}
                            className="default-box"
                            style={{
                                borderRadius: '12px',
                                padding: 'var(--24px)',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                flexDirection: 'column'
                            }}
                        >
                            <img className="detail-img" src={`./public/images/${det.img}.png`} alt="Logo?" />
                            <h3
                                className="home-mid__title"
                                style={{
                                    fontSize: 'var(--18pxfont)'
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
                    ))}
                </div>
            </div>
        </div >
    ) : (
        <div
            className="home"
        >
            <div
                className="home-mid home-mid__so"
                style={{
                    marginBottom: 'var(--48px)'
                }}
            >
                <div
                    className="mid-start mid__container"
                    style={{
                        marginBottom: '48px',
                        ...flexDisplay
                    }}
                >
                    <img
                        className='home-mid__img'
                        src="./public/images/portfolio_people1.png"
                        alt="Barev?"
                        style={{ ...size }}
                    />
                    <h4
                        className='home-mid__title'
                        style={{
                            textAlign: 'center',
                            ...fontSizeMid
                        }}
                    >
                        “Welcome to My Portfolio”
                    </h4>
                    <p
                        className='home-mid__description'
                        style={{ ...fontSizes }}
                    >
                        I am a passionate developer and designer with a knack for creating elegant solutions in the least amount of time. Welcome to my professional corner on the internet!
                    </p>
                </div>
                <WorkSwiper data={data} width={width} />
            </div>
            <div
                className="home-end__so"
                style={{
                    marginBottom: 'var(--48px)',
                }}
            >
                <CustomSwiper data={data} width={width} />
            </div>
            <div
                className="home-end__so"
                style={{
                    marginBottom: 'var(--48px)'
                }}
            >
                <DetailsSwiper data={data} width={width} />
            </div>
        </div>
    )
}
