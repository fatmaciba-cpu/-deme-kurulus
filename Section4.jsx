import React from 'react'
import './Section4.css';
import kart2 from '../img/kart2.png';
function Section4() {
    return (
        <div>
            <div className="container-fluid section4-container">
                <div className="row align-items-center">
                    <div className='col-12 col-lg-6'>
                        <img src={kart2} alt='kart2' className='img-fluid kart2' />
                    </div>
                    <div className="col-12 col-lg-6 text-center text-lg-start">
                        <h1 className='part-right'>
                            Save money to organize and<br />
                            determine something as<br />
                            priority in the future<br />
                        </h1>
                        <p className='part1-right'>
                            Saving can make you manage your finances, if you start<br />
                            saving now and succeed in achieving what you want
                        </p>
                        <div className='col-12 col-lg-6'>
                            <div className='d-flex gap-2 text-center text-lg-start'>
                                <div className="oval justify-content-center align-items-center">
                                    <h1 className='ovals text-center mt-1'>01</h1>
                                </div>
                                <div>
                                    <h1 className='oval-part mt-2'>Make account</h1>
                                </div>
                            </div>
                            <div className='d-flex gap-2 text-center text-lg-start'>
                                <div className="oval justify-content-center align-items-center">
                                    <h1 className='ovals text-center mt-1'>02</h1>
                                </div>
                                <div>
                                    <h1 className='oval-part mt-2'>Connect your card</h1>
                                </div>
                            </div>
                            <div className='d-flex gap-2 text-center text-lg-start'>
                                <div className="oval justify-content-center align-items-center">
                                    <h1 className='ovals text-center mt-1'>03</h1>
                                </div>
                                <div>
                                    <h1 className='oval-part mt-2'>Bank is ready to use</h1>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Section4