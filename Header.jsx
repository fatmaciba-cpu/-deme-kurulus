import React, { useState } from 'react';
import "./Header.css";
import logo from '../img/logo.png';
import { NavLink } from "react-router-dom";
import Ellipse from '../img/Ellipse1.png'

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <>
            <header className='header align-items-center d-none d-lg-flex'>
                <div className='d-flex align-items-lg-center align-items-start Ellipse'>
                    <img
                        src={Ellipse}
                        alt='Ellipse'
                        className='Ellipse-img'
                    />
                </div>
                <div>
                    <img
                        src={logo}
                        alt='Logo'
                        className='logo-img'
                    />
                </div>

                <div className='d-flex align-items-center justify-content-center gap-5'>
                    <NavLink
                        to="/"
                        className='text-decoration-none custom-nav-link'
                    >
                        Home
                    </NavLink>
                    <NavLink
                        to="/Features"
                        className='text-decoration-none custom-nav-link'
                    >
                        Features
                    </NavLink>
                    <NavLink
                        to="/SendMoney"
                        className='text-decoration-none custom-nav-link'
                    >
                        Send money
                    </NavLink>
                    <NavLink
                        to="/Customer"
                        className='text-decoration-none custom-nav-link'
                    >
                        Customer
                    </NavLink>
                </div>
                <div className='header-right d-flex align-items-center'>
                    <button className='Signin-button' type="button">
                        Sign in
                    </button>
                    <button className='Login-button' type="button">
                        Login
                    </button>
                </div>
            </header>

            <header className='mobile-header d-flex d-lg-none align-items-center'>
                <div className='d-flex align-items-start Ellipse'>
                    <img
                        src={Ellipse}
                        alt='Ellipse'
                        className='Ellipse-img'
                    />
                </div>
                <div className='mobile-logo'>
                    <img
                        src={logo}
                        alt='Logo'
                        className='mobile-logo-img d-flex'
                    />
                </div>
                <div className='mobile-right d-flex align-items-center justify-content-end'>
                    <button
                        className={`hamburger ${isMenuOpen ? 'active' : ''}`}
                        type="button"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>

                {isMenuOpen && (
                    <div
                        className="mobile-menu-overlay"
                        onClick={closeMenu}
                    ></div>
                )}
                <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
                    <div className="mobile-menu-header d-flex justify-content-center align-items-center">
                        <h5>Menü</h5>
                    </div>

                    <div className="mobile-menu-content">
                        <NavLink
                            to="/"
                            className='text-decoration-none mobile-nav-link'
                            onClick={closeMenu}
                        >
                            Home
                        </NavLink>
                        <NavLink
                            to="/Features"
                            className='text-decoration-none mobile-nav-link'
                            onClick={closeMenu}
                        >
                            Features
                        </NavLink>
                        <NavLink
                            to="/SendMoney"
                            className='text-decoration-none mobile-nav-link'
                            onClick={closeMenu}
                        >
                            Send money
                        </NavLink>
                        <NavLink
                            to="/Customer"
                            className='text-decoration-none mobile-nav-link'
                            onClick={closeMenu}
                        >
                            Customer
                        </NavLink>
                    </div>

                    <div className='mobile-buttons d-flex flex-column'>
                        <button className='Signin-button mobile-btn' type="button" onClick={closeMenu}>
                            Sign in
                        </button>
                        <button className='Login-button mobile-btn' type="button" onClick={closeMenu}>
                            Login
                        </button>
                    </div>
                </div>
            </header>
        </>
    );
}

export default Header;