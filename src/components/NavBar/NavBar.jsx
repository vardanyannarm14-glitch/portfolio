// import
import { NavLink } from "react-router-dom";
import { minGap, slideBoxStyle } from "../styles/style";
import './NavBar.css'
import { IoMenu } from "react-icons/io5";

export const Navbar = ({ homeData, width, isOpen, toggleOpen }) => {

    return (
        // NavBar Container
        <div
            className="navbar navbar__container default-box"
            style={{
                ...slideBoxStyle
            }}

        >
            <nav
                className="home_nav-item"
                style={{ ...minGap }}
            >
                <img src="./public/images/portfolio_logo.png" alt="Photo" />
                <p
                    className='logo-title'
                    style={{
                        fontSize: 'var(--20px)'
                    }}
                >
                    MyPortfolio
                </p>
            </nav>
            {width > 600 ? (
                <nav
                    className="home_nav-item"
                    style={{
                        display: 'flex',
                        gap: 'var(--30px)'
                    }}
                >
                    {homeData.navMenu.map((item) => (
                        <NavLink
                            to={item.href}
                            key={item.id}
                            className={({ isActive }) => isActive ? "nav-active" : "home-end__text"}
                        >
                            {item.name}
                        </NavLink>
                    ))}
                </nav>

            ) : (
                <button
                    onClick={toggleOpen}
                    style={{
                        background: "transparent",
                        display: 'flex'
                    }}>
                    <IoMenu
                        style={{
                            width: 'var(--48px)',
                            height: 'auto',
                            color: isOpen ? 'var(--blue)' : 'var(--text)'
                        }}
                    />
                </button>
            )}
        </div>
    );
};