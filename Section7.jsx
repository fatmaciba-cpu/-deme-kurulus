import React from 'react';
import './Section7.css';
import Ellipse3 from '../img/Ellipse3.png';

function Section7() {
    return (
        <div className="container-fluid section7-container mt-5">
            <div className="row justify-content-center">
                <div className="col-12">
                    <div className="position-relative">
                        {/* /*iki tane className olmasının sebebi farklı sitiller uygulicak olmam */}
                        <div className="my-card1 card2-style d-flex flex-column justify-content-center align-items-center position-relative z-3 mt-5">
                            <div className='card-content text-center'>
                                <div className='card-hp'>
                                    <h1 className='hp-part'>
                                        Join now and get the first benefit<br />
                                        if you save your money here
                                    </h1>
                                </div>

                                <div className='search-part'>
                                    <form className='d-flex justify-content-center align-items-center mt-3' role='search'>
                                        <div className='position-relative d-flex justify-content-center'>
                                            <input
                                                className='search-pt pe-5'
                                                type='search'
                                                placeholder='Enter your email here'
                                            />
                                            <div className="icons-ovals position-absolute d-flex justify-content-center align-items-center">
                                                <i className="bi bi-search"></i>
                                            </div>
                                        </div>
                                    </form>
                                </div>

                                <div className='parag-part'>
                                    <p className='part-prg mt-3'>
                                        Many members have joined us and get their<br />
                                        benefits after saving your money here
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className='Ellipse3-container d-none d-lg-block position-absolute d-flex justify-content-end mt-5'>
                            <img
                                src={Ellipse3}
                                alt='Ellipse3'
                                className='Ellipse3-img'
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Section7;