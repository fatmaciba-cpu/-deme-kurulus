import React from 'react'
import './Customer.css';

function Customer() {
    return (
        <div className="container-fluid customer-container mt-3">
            <div className="row align-items-center">
                <div className="col-12 col-lg-12 d-flex justify-content-center">
                    <div className="row justify-content-center mt-2 mt-lg-1">
                        <div className="col-12 d-flex justify-content-center mt-5 flex-column">
                            <div className='bizec-h d-flex justify-content-center align-items-center flex-column text-center'>
                                <h1 className='bizc-h1'>BİZE KATILIN</h1>
                            </div>
                        </div>
                        <div className='bizp col-12'>
                            <p className='d-flex align-items-center justify-content-center mt-5 text-center'>
                                Dakikalar içerisinde Bupara kullanmaya başlamak, tüm bankaların taksit seçeneklerinden yararlanmak, işlemlerinizi anlık olarak işlemek, nakit akış dengenizi doğru kullanmak, güvenli ödeme alabilmek için siz de Bupara ailesine katılın.
                            </p>
                        </div>
                        <div className="col-12 col-lg-8 col-xl-6 mt-4">
                            <div className="join-form-container">
                                <form className="join-form">
                                    <div className="mb-4">
                                        <label className="form-label">Ticari Tipinizi Seçin</label>
                                        <select className="form-select">
                                            <option value="">Ticari tip seçiniz</option>
                                            <option value="bireysel">Bireysel</option>
                                            <option value="sirket">Şirket</option>
                                        </select>
                                    </div>
                                    <div className="row">
                                        <div className="col-12 col-md-6">
                                            <div className="mb-3">
                                                <label className="form-label">Ad</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    placeholder="Ad"
                                                />
                                            </div>
                                        </div>
                                        <div className="col-12 col-md-6">
                                            <div className="mb-3">
                                                <label className="form-label">Soyad</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    placeholder="Soyad"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">E-posta</label>
                                        <input
                                            type="email"
                                            className="form-control"
                                            placeholder="E-posta Adresi"
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Cep Telefonu</label>
                                        <input
                                            type="tel"
                                            className="form-control"
                                            placeholder="Cep Telefonu"
                                        />
                                    </div>
                                    <div className="row">
                                        <div className="col-12 col-md-6">
                                            <div className="mb-3">
                                                <label className="form-label">Parola</label>
                                                <input
                                                    type="password"
                                                    className="form-control"
                                                    placeholder="Parola"
                                                />
                                            </div>
                                        </div>
                                        <div className="col-12 col-lg-6">
                                            <div className="mb-3">
                                                <label className="form-label">Parola Tekrar</label>
                                                <input
                                                    type="password"
                                                    className="form-control"
                                                    placeholder="Parola (Tekrar)"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="form-check-group">
                                        <div className="form-check mb-2">
                                            <input className="form-check-input" type="checkbox" id="consent1" />
                                            <label className="form-check-label" htmlFor="consent1">
                                                Kişisel verilerimin Bupara tarafından reklam, bilgilendirme ve metinde belirtilmiş hükümlere göre işlenmesine izin veriyorum.
                                            </label>
                                        </div>
                                        <div className="form-check mt-3">
                                            <input className="form-check-input" type="checkbox" id="consent2" />
                                            <label className="form-check-label" htmlFor="consent2">
                                                Kişisel Verilerin Korunması Kanunu çerçevesinde açık rızam ile izin veriyorum.
                                            </label>
                                        </div>
                                        <div className="form-check mt-3">
                                            <input className="form-check-input" type="checkbox" id="consent3" />
                                            <label className="form-check-label" htmlFor="consent3">
                                                Tüketici Bilgilendirme Formu'nu okudum, kabul ediyorum.
                                            </label>
                                        </div>
                                    </div>
                                    <div className="form-buttons d-flex justify-content-between align-items-center">
                                        <button type="submit" className="btns1 mt-4 px-4 py-2">
                                            BİZE KATILIN
                                        </button>
                                        <button type="button" className="btns2 mt-4 px-4 py-2">
                                            Giriş Yap
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                        <div className='col-12 col-lg-6 flex-column justify-content-between d-flex mt-5'>
                            <div className='d-flex justify-content-start gap-5 align-items-center'>
                                <div className='cardC1 d-flex flex-column justify-content-center align-items-center'>
                                    <i className="bi bi-cart-check icon1"></i>
                                    <p className='iconp1 mt-3 d-flex justify-content-center align-items-center'>
                                        Düşük Komisyon
                                    </p>
                                </div>
                                <div className='cardC2 d-flex flex-column justify-content-center align-items-center'>
                                    <i className="bi bi-shield-check icon2"></i>
                                    <p className='iconp1 mt-3 d-flex justify-content-center align-items-center'>
                                        Link ile Ödeme
                                    </p>
                                </div>
                            </div>
                            <div className='d-flex gap-3 justify-content-center align-items-center gap-5'>
                                <div className='cardC1 d-flex flex-column justify-content-center align-items-center'>
                                    <i className="bi bi-calendar icon1"></i>
                                    <p className='iconp1 mt-3 d-flex justify-content-center align-items-center'>
                                        Ertesi Gün Ödeme
                                    </p>
                                </div>
                                <div className='cardC2 d-flex flex-column justify-content-center align-items-center'>
                                    <i className="bi bi-stopwatch icon2"></i>
                                    <p className='iconp1 mt-3 d-flex justify-content-center align-items-center'>
                                        Hızlı ve Güvenli Ödeme
                                    </p>
                                </div>
                            </div>
                            <div className='d-flex gap-3 justify-content-end gap-5'>
                                <div className='cardC1 d-flex flex-column justify-content-center align-items-center'>
                                    <i className="bi bi-person-heart icon1"></i>
                                    <p className='iconp1 mt-3 d-flex justify-content-center align-items-center'>
                                        Kullanıcı Dostu Arayüz
                                    </p>
                                </div>
                                <div className='cardC2 d-flex flex-column justify-content-center align-items-center'>
                                    <i className="bi bi-wallet2 icon2"></i>
                                    <p className='iconp1 mt-3 d-flex justify-content-center align-items-center'>
                                        Bekleyen Ücretler Yok
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="footer-cizgi mt-5"></div>
                            <p className="footer-copy mt-5">Copyright © 2022 SunFinance. All Right Reserved</p>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}

export default Customer