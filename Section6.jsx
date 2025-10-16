import React from 'react';
import './Section6.css';

function Section6() {
    return (
        <div className="container-fluid section6-container mt-5">
            <div className="row justify-content-center">
                <div className="col-12 col-md-4 d-flex justify-content-center mb-4 mb-md-0">
                    <div className="my-card card1-style d-flex flex-column justify-content-center align-items-center">
                        <div className="icons-oval"></div>
                        <div className='icons d-flex align-items-center justify-content-center gap-3 mb-3'>
                            <i className="bi bi-star-fill"></i>
                            <i className="bi bi-star-fill"></i>
                            <i className="bi bi-star-fill"></i>
                            <i className="bi bi-star-fill"></i>
                            <i className="bi bi-star-fill"></i>
                        </div>
                        <p className="card-p text-center">
                            What a great experience for our first assignment,<br />
                            especially as it's the kind of family that will definitely<br />
                            put us off. Couldn't be happier with the process<br />
                            efficiency and assistance provided to me.<br />
                        </p>
                        <h2 className='card-h text-center'>Bosley Percy</h2>
                        <p className='cardp'>
                            Visual Designer
                        </p>
                    </div>
                </div>
                <div className="col-12 col-md-4 d-flex justify-content-center mb-4 mb-md-0">
                    <div className="my-card card-style d-flex flex-column justify-content-center align-items-center">
                        <div className="icons-oval">
                        </div>
                        <div className='icons d-flex align-items-center justify-content-center gap-3 mb-3'>
                            <i className="bi bi-star-fill"></i>
                            <i className="bi bi-star-fill"></i>
                            <i className="bi bi-star-fill"></i>
                            <i className="bi bi-star-fill"></i>
                            <i className="bi bi-star-fill"></i>
                        </div>
                        <p className="card-p text-center">
                            My team started using Financial about 8 months ago<br />
                            after our local insurance assignment company closed<br />
                            their doors and Frontrunner introduced the best<br />
                            software and financial integration ever<br />
                        </p>
                        <h2 className='card-h text-center'>Gerry Howard</h2>
                        <p className='cardp'>
                            Creative Director
                        </p>
                    </div>
                </div>
                <div className="col-12 col-md-4 d-flex justify-content-center">
                    <div className="my-card card-style d-flex flex-column justify-content-center align-items-center">
                        <div className="icons-oval">
                        </div>
                        <div className='icons d-flex align-items-center justify-content-center gap-3 mb-3'>
                            <i className="bi bi-star-fill"></i>
                            <i className="bi bi-star-fill"></i>
                            <i className="bi bi-star-fill"></i>
                            <i className="bi bi-star-fill"></i>
                            <i className="bi bi-star-fill"></i>
                        </div>
                        <p className="card-p text-center">
                            I would like to express my appreciation to Financial.<br />
                            I have used several funding companies Their service<br />
                            is fast, courteous and understanding. The families<br />
                            rely solely on life insurance to bury their loved ones<br />
                        </p>
                        <h2 className='card-h text-center'>Wesly Sean</h2>
                        <p className='cardp'>
                            Interior Designer
                        </p>
                    </div>
                </div>
                <div className="d-flex justify-content-center align-items-center mt-4">
                    <button className="yorum-button" type="button">
                        View all testimonials
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Section6;
