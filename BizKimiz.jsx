import React from 'react'
import './BizKimiz.css';

function BizKimiz() {
    return (
        <div className="container-fluid section3-container mt-3">
            <div className="row align-items-center">
                <div className="col-12 col-lg-12 d-flex justify-content-center">
                    <div className="row justify-content-center mt-2 mt-lg-1 w-100">
                        <div className="col-12 d-flex justify-content-center mt-5">
                            <div className="my-cards cards-style d-flex justify-content-center align-items-center flex-column text-center">
                                <i className="bi bi-arrow-down-right card-icon"></i>
                                <i className="bi bi-stop-circle card-icons"></i>
                                <div className='cards-h'>
                                    <h1>TTM Elektronik Para ve <br className="d-none d-md-block" />Ödeme Hizmetleri</h1>
                                </div>
                                <p className='cards-p'>
                                    Hem bireysel hem de kurumsal müşterileri için kullanıcı dostu, hızlı, kolay ve güvenilir finansal çözümler. <br className="d-none d-lg-block" />
                                    Tüm finansal ihtiyaçlara cevap verebilecek entegre çözümler.
                                </p>
                                <i className="bi bi-arrow-up-left card1-icon"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default BizKimiz