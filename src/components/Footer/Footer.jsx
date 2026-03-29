// import
import { NavLink } from "react-router-dom"
import { boxRadius, flexSize } from "../styles/style"

export const Footer = ({ homeData, width }) => {
    return width > 600 ? (
        // desktop view
        <div
            className="home-end__container default-box"
            style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 'var(--16px)',
                padding: 'var(--24px)',
                ...boxRadius
            }}
        >
            <div
                className="home-end_left"
                style={{
                    display: 'flex',
                    flexDirection: 'column'
                }}
            >
                <span className='home-end__text'>© 2023 MyPortfolio. All rights reserved.</span>
                <span className='home-end__text'>Designed and developed by Armen Vardanyan</span>
            </div>
            <div
                className="home-end_right"
                style={{ ...flexSize }}
            >
                {homeData.contact.map((item) => (
                    <NavLink
                        to={item.href}
                        key={item.id}
                        target='__blank'
                        className='home-end__contact'
                        style={{
                            padding: 'var(--24px)',
                            boxShadow: `
                                inset 6px 6px 10px rgba(0, 0, 0, 0.4),
                                inset -6px -6px 10px rgba(255, 255, 255, 1),
                                inset 0 0 15px rgba(0, 0, 0, 0.25)
                        `
                        }}
                    >
                        <img
                            className="no-rotation"
                            src={`./public/images/${item.img}.png`}
                            style={{
                                width: 'var(--24px)',
                                height: 'auto',
                                transition: 'scale 0.3s ease'
                            }}
                        />
                    </NavLink>
                ))}
            </div>
        </div>
    ) : (
        // mobile view
        <div className="footer-mob">
            <div
                className="home-end__container default-box"
                style={{
                    display: 'flex',
                    justifyContent: 'space-evenly',
                    alignItems: 'center',
                    padding: 'var(--32px)',
                    marginBottom: 'var(--48px)',
                    ...boxRadius
                }}
            >
                {homeData.contact.map((item) => (
                    <NavLink
                        to={item.href}
                        key={item.id}
                        target='_blank'
                        className='home-end__contact'
                        style={{
                            padding: 'var(--35px)',
                            boxShadow: `
                                inset 6px 6px 10px rgba(0, 0, 0, 0.4),
                                inset -6px -6px 10px rgba(255, 255, 255, 1),
                                inset 0 0 15px rgba(0, 0, 0, 0.25)
                        `
                        }}
                    >

                        <img
                            className="no-rotation"
                            src={`./public/images/${item.img}.png`}
                            style={{
                                width: '20px',
                                height: 'auto',
                                transition: 'scale 0.3s ease'
                            }}
                        />
                    </NavLink>
                ))}
            </div>
            <div
                className="home-end_left end__container"
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                }}
            >
                <span
                    className='home-end__text_m'
                >
                    © 2023 MyPortfolio. All rights reserved.
                </span>
                <span
                    className='home-end__text_m'
                    style={{
                        marginBottom: 'var(--16px)'
                    }}
                >
                    Designed and developed by Armen Vardanyan
                </span>
            </div>
        </div >
    )
}