import React from 'react'
import './Yonetim.css';

function Yonetim() {
    return (
        <div className="container-fluid section3-container mt-5">
            <div className="row align-items-center text-start justify-content-center d-flex mt-5">
                <div className='col-lg-12 col-12'>
                    <div className='sectionY align-items-center justify-content-center'>
                        <h1 className='yonetim text-center mt-5'>
                            YÖNETİM KURULU
                        </h1>
                    </div>
                    <div className='col-lg-12 col-12'>
                        {/* İlk kart grubu */}
                        <div className='card-topla d-flex justify-content-center align-items-center flex-wrap gap-3'>
                            <div className="my-cards1 cards2-style d-flex flex-column justify-content-start align-items-center position-relative mt-5">
                                <div className="icon-oval1 mt-3"></div>
                                <h1 className='cardsh'>Berat Kübra ERDOĞAN</h1>
                                <p className='cardsp'>Yönetim Kurulu Başkanı<br />Strategist</p>
                            </div>
                            <div className="my-cards1 cards2-style d-flex flex-column justify-content-start align-items-center position-relative mt-5">
                                <div className="icon-oval1 mt-3"></div>
                                <h1 className='cardsh'>Aydın İPEKİŞLEYEN</h1>
                                <p className='cardsp'>Yönetim Kurulu<br />Başkan Yardımcısı</p>
                            </div>
                            <div className="my-cards1 cards2-style d-flex flex-column justify-content-start align-items-center position-relative mt-5">
                                <div className="icon-oval1 mt-3"></div>
                                <h1 className='cardsh'>Zuhal İPEKİŞLEYEN</h1>
                                <p className='cardsp'>Yönetim Kurulu Üyesi</p>
                            </div>
                        </div>
                        <div className='card-topla1 d-flex justify-content-center align-items-center flex-wrap mt-4 gap-3'>
                            <div className="my-cards1 cards2-style d-flex flex-column justify-content-start align-items-center position-relative mt-3">
                                <div className="icon-oval1 mt-3"></div>
                                <h1 className='cardsh'>Halil Nadir TABERCİ</h1>
                                <p className='cardsp'>Risk ve Uyum Direktörü</p>
                            </div>
                            <div className="my-cards1 cards2-style d-flex flex-column justify-content-start align-items-center position-relative mt-3">
                                <div className="icon-oval1 mt-3"></div>
                                <h1 className='cardsh'>Benan TEBERCİ</h1>
                                <p className='cardsp'>İç Kontrol ve Denetçi</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Yonetim