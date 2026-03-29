// import
import { IoClose } from "react-icons/io5"
import { NavLink } from "react-router-dom"
import './NavWindow.css'

export const NavWindow = ({ homeData, width, isOpen, toggleOpen }) => {
    return (
        // Nav Window
        <>
            <div
                style={{
                    display: width < 600 ? 'flex' : 'none',
                    background: 'linear-gradient(-45deg, #f6fcff 0%, #d9d9d9 50%, #ffffff 100%)',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '25px',
                    position: 'fixed',
                    top: '0',
                    left: '0',
                    transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
                    transition: 'transform 0.3s ease',
                    backdropFilter: 'blur(3px)',
                    borderRadius: '0',
                    padding: '35px',
                    minHeight: '100vh',
                    width: '100%',
                    zIndex: '999',
                    pointerEvents: 'auto',
                }}
            >
                <button
                    onClick={toggleOpen}
                    className="swiper-button"
                >
                    <IoClose
                        style={{
                            width: '20px',
                            height: '20px'
                        }}
                    />
                </button>
                <nav
                    className={`home_nav-item home_nav-item_mobile ${isOpen ? "open" : ""}`}
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 'var(--30px)'
                    }}
                >
                    {homeData.navMenu.map((item) => (
                        <NavLink
                            to={item.href}
                            key={item.id}
                            className={({ isActive }) => isActive ? "nav-active" : "home-end__text"}
                            onClick={toggleOpen}
                            style={{
                                fontSize: 'var(--18pxfont)'
                            }}
                        >
                            {item.name}
                        </NavLink>
                    ))}
                </nav>
            </div>
        </>
    )
}