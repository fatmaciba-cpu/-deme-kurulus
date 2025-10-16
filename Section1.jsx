import React from "react";
import "./Section1.css";
import Kart1 from "../img/Kart1.png";

function Section1() {
    return (
        //ekranın tam genişliği için container-fluide kullandım ki tam ekran olsun
        <div className="container-fluid justify-between section1-container py-5">
            {/* //row satırlar için sonrasında dikey ortalama ile düzeni verdim */}
            <div className="row align-items-center">
                {/* //responsive ayarlar verildi */}
                <div className="col-12 col-lg-6 text-center text-lg-start tümü">
                    <h1 className="head-part mt-3">
                        Manage payments easily <br />
                        for your transactions
                    </h1>
                    <p className="part mt-4">
                        All in one for your payment transactions online without <br />
                        having to leave the house to make transactions
                    </p>

                    <div className="buttons d-flex justify-content-center justify-content-lg-start gap-3 mt-5">
                        <button className="btn1">Create Account</button>
                        <button className="btn2">Our Features
                            <i className="bi bi-arrow-right"></i>
                        </button>
                    </div>

                    <div className="d-flex justify-content-center justify-content-lg-start gap-4 mt-3 flex-wrap kalan">
                        <div>
                            <h1 className="son">62K</h1>
                            <p className="son1">Active users</p>
                        </div>
                        <div>
                            <h1 className="son">24/7</h1>
                            <p className="son1">Customer Care</p>
                        </div>
                        <div>
                            <h1 className="son">28K</h1>
                            <p className="son1">Years Experience</p>
                        </div>
                    </div>
                </div>
                <div className="col-12 col-lg-6 text-center text-lg-end mt-4 mt-lg-0">
                    <img
                        src={Kart1}
                        alt="Kart1"
                        className="img-fluid kart1"
                    />
                </div>
            </div>
        </div>
    );
}

export default Section1;
