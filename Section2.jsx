import React from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Section2.css";

function Section2() {
    const settings = {
        dots: true,
        infinite: true,
        speed: 800,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        arrows: false
    };

    return (
        <div className="section2-wrapper">
            <div className="container-fluid section2-container mt-5 px-5">
                <Slider {...settings}>
                    <div className="slide-item d-flex justify-content-center align-items-center text-center">
                        <motion.h1
                            className="logo-space"
                            initial={{ opacity: 0, y: -50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.0 }}
                        >
                            <span>LOGO</span>
                            <span>LOGO</span>
                            <span>LOGO</span>
                            <span>LOGO</span>
                        </motion.h1>
                    </div>

                    <div className="slide-item d-flex justify-content-center align-items-center text-center">
                        <motion.h1
                            className="logo-space"
                            initial={{ opacity: 0, y: -50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.0 }}
                        >
                            <span>LOGO</span>
                            <span>LOGO</span>
                            <span>LOGO</span>
                            <span>LOGO</span>
                        </motion.h1>
                    </div>
                </Slider>
            </div>
        </div>
    );
}

export default Section2;
