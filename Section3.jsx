import React from "react";
import "./Section3.css";

function Section3() {
    return (
        <div className="container-fluid section3-container mt-5">
            <div className="row align-items-center">
                <div className="col-12 col-lg-6 text-center text-lg-start">
                    <h1 className="part1 ">
                        Trusted payment<br />
                        service for your<br />
                        transactions needs<br />
                    </h1>
                    <p className="part-alt mb-5 mt-3">
                        We provide features that suit your needs<br />
                        with speed of saving and managing<br />
                        your money in one place<br />
                    </p>
                </div>

                <div className="col-12 col-lg-6 d-flex justify-content-center">
                    <div className="row g-3 justify-content-center mt-4 mt-lg-2">
                        {/* /*g-3 boostrap sınıfıdır hem dikey hem de yatay boşluk için kullanılıyor  */}
                        <div className="col-12 col-sm-6 d-flex justify-content-center mt-5">
                            <div className="my-card card1-style d-flex flex-column justify-content-center align-items-center">
                                <div className="icon-oval">
                                    <i className="bi bi-credit-card-2-back"></i>
                                </div>
                                <h2>Multiple method</h2>
                                <p className="card-p">
                                    Several methods of bank choice<br />
                                    that are familiar for you to use
                                </p>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 d-flex justify-content-center mt-5">
                            <div className="my-card card-style d-flex flex-column justify-content-center align-items-center">
                                <div className="icons1-oval">
                                    <i className="bi bi-patch-check"></i>
                                </div>
                                <h2>Keeping secrecy</h2>
                                <p className="card-p">
                                    We always maintain user confidentiality<br />
                                    to keep it safe and comfortable
                                </p>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 d-flex justify-content-center mt-5">
                            <div className="my-card card-style d-flex flex-column justify-content-center align-items-center">
                                <div className="icons1-oval">
                                    <i className="bi bi-shield-lock"></i>
                                </div>
                                <h2>Security first</h2>
                                <p className="card-p">
                                    We always prioritize security so users<br />
                                    don't have to worry about their savings
                                </p>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 d-flex justify-content-center mt-5">
                            <div className="my-card card-style d-flex flex-column justify-content-center align-items-center">
                                <div className="icons1-oval">
                                    <i className="bi bi-currency-dollar"></i>
                                </div>
                                <h2>Free transaction</h2>
                                <p className="card-p">
                                    Free transactions without additional<br />
                                    admin fees like other banks in general
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Section3;
