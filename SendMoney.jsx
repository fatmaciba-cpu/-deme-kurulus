import React from 'react'
import './SendMoney.css';
import FooterP from './FooterP';

function SendMoney() {
    return (
        <>
            <div className="container-fluid section3-container mt-3">
                <div className="row align-items-center d-flex flex-column">
                    <div className='col-12 col-lg-6 d-flex align-items-center justify-content-end'>
                        <h1 className='fatura-h mt-5'>
                            FATURA ÖDEME
                        </h1>
                    </div>
                    <div className='col-12 col-lg-6 d-flex align-items-center justify-content-end'>
                        <p className='fatura-p mt-5 text-end'>
                            Bupara cüzdanınızdan Bupara’in anlaşmalı olduğu kurumların faturalarını 7/24 ödeyebilirsiniz.<br />
                            Bupara cüzdanınıza mobil uygulama ya da masaüstü uygulama üzerinden giriş <br />yapın, Bupara Fatura Ödeme sekmesinden ödemek istediğiniz kurumu seçin, ilgili<br /> faturanın abone numarasını girerek sorgulayın, önünüze gelecek faturayı seçerek anında<br /> fatura ödeme işleminiz yapabilirsiniz.
                            Ödeme işleminizi yaparken faturanın<br /> kendinize ait olup olmadığını mutlaka kontrol edin.</p>
                    </div>
                    <div className='col-12 col-lg-6 d-flex align-items-center justify-content-start mt-5'>
                        <h1 className='parac-h mt-5'>
                            PARA ÇEKME
                        </h1>
                    </div>
                    <div className='col-12 col-lg-6 d-flex align-items-center justify-content-start'>
                        <p className='parac-p mt-5'>
                            Bupara cüzdanınızdan Bupara’in hesapları olan bankalardan<br /> ilgili bankadaki kendi banka hesaplarınıza 7/24 para çekebilirsiniz.<br />
                            Bupara cüzdanınızdan Bupara’in hesabı olmayan bankalardaki kendi banka <br />hesaplarınıza da mesai saatleri içerisinde EFT yaparak para çekebilirsiniz.<br />
                            Bupara cüzdanınızdan para çekmek istediğiniz hesabın kendi hesabınız olması gerekir.<br />
                            Bupara cüzdanınıza Bupara masaüstü uygulaması ya da mobil uygulama üzerinde giriş yapın, <br />banka hesabınızı Bupara cüzdan uygulamasında banka hesabı ekleme sekmesinden ekleyin, <br />Para çek sekmesinden çekmek istediğiniz bankanızı seçin, tutar yazarak işleminizi gerçekleştirin,<br /> paranız en kısa sürede banka hesabınıza gönderilecektir.<br />
                            Paranız 7/24 cebinizde!
                        </p>
                    </div>
                    <div className='col-12 col-lg-6 d-flex align-items-center justify-content-end mt-5'>
                        <h1 className='parag-h mt-5'>
                            PARA ÇEKME
                        </h1>
                    </div>
                    <div className='col-12 col-lg-6 d-flex align-items-center justify-content-end'>
                        <p className='parag-p mt-5 text-end'>
                            Bupara cüzdanınızdan 7/24 diğer Bupara cüzdanlarına para gönderebilirsiniz.<br />
                            Bupara cüzdanınıza mobil uygulama ya da masaüstü uygulama üzerinden giriş yapın, <br />Para göndermek istediğiniz kişinin Bupara cüzdan numarasını ya da cep telefonu <br />numarasını girerek anında para gönderebilirsiniz.
                            Para gönderdiğiniz kişinin, göndermek<br /> istediğiniz kişi olduğunu işlemi tamamlamadan önce mutlaka kontrol edin.<br />
                            Para gönderdiğiniz kişinin Bupara cüzdanı yoksa, para gönderdiğiniz kişi<br /> Bupara cüzdanı açtığında parası anında Bupara cüzdanına yansır.<br /> İki gün içinde ilgili kişinin Bupara cüzdan açmaması durumunda ilgili<br /> işlem iptal edilerek, ilgili tutar sizin Bupara cüzdanınıza iade edilir.<br /> Dilerseniz siz de iki gün geçmesini beklemeden işlemi <br />Bupara uygulaması üzerinden iptal edebilirsiniz.
                        </p>
                    </div>
                    <div className='col-12 col-lg-6 d-flex align-items-center justify-content-start mt-5'>
                        <h1 className='paray-h mt-5'>
                            PARA YÜKLEME
                        </h1>
                    </div>
                    <div className='col-12 col-lg-6 d-flex align-items-center justify-content-start'>
                        <p className='paray-p mt-5'>
                            Bupara cüzdanınıza çalıştığınız bankalardaki hesaplarınızdan bankanızın mobil <br />uygulamalarını ya da masaüstü internet bankacılığını kullanarak havale veya<br /> EFT yaparak kolayca para yükleyebilirsiniz.
                            Bankanızın hesap kartı<br /> ile de bankanızın ATM’lerini kullanarak kendi hesaplarınızdan Bupara’in ilgili<br />
                            bankadaki hesabına havale yaparak kolayca para yükleyebilirsiniz<br />.
                            Bupara masaüstü uygulaması ya da mobil uygulama<br /> üzerinden Bupara cüzdanınıza giriş yapın, Bupara’in<br />
                            ilgili bankadaki hesaplarının iban numarasını kopyalayın,<br /> bankanızın internet bankacılığı ya da mobil<br />
                            uygulamasına girin, banka hesabınızdan açıklamaya<br /> “Bupara cüzdan numaranızı” yazarak paranızı Bupara<br />
                            hesap numaralarına havale ya da EFT ile gönderin,<br /> paranız en kısa sürede Bupara cüzdanınıza yüklenir.<br />
                            Açıklamaya “Bupara cüzdan numaranızı” yazmayı unutmayın!
                        </p>
                    </div>
                    <div className='col-12 col-lg-10 col-xl-8'>
                        <h1 className='ucret text-center mt-5 mb-5'>
                            ÜCRET
                        </h1>
                        <div className='ucret-container d-flex flex-column gap-2'>
                            <div className='ucret-row d-flex flex-column flex-md-row'>
                                <div className='ucret-baslik d-flex align-items-center justify-content-start px-4 py-3'>
                                    Hesap açılışı ve kullanım ücreti
                                </div>
                                <div className='ucret-icerik d-flex align-items-center justify-content-start px-4 py-3'>
                                    ÜCRETSİZ
                                </div>
                            </div>
                            <div className='ucret-row d-flex flex-column flex-md-row'>
                                <div className='ucret-baslik d-flex align-items-center justify-content-start px-4 py-3'>
                                    Giden para transferi
                                </div>
                                <div className='ucret-icerik d-flex align-items-center justify-content-start px-4 py-3'>
                                    1₺
                                </div>
                            </div>
                            <div className='ucret-row d-flex flex-column flex-md-row'>
                                <div className='ucret-baslik d-flex align-items-center justify-content-start px-4 py-3'>
                                    Fatura ve diğer ödemeler
                                </div>
                                <div className='ucret-icerik d-flex align-items-center justify-content-start px-4 py-3'>
                                    ÜCRETSİZ
                                </div>
                            </div>
                            <div className='ucret-row d-flex flex-column flex-md-row'>
                                <div className='ucret-baslik d-flex align-items-center justify-content-start px-4 py-3'>
                                    Banka havalesi ile para yatırma
                                </div>
                                <div className='ucret-icerik d-flex align-items-center justify-content-start px-4 py-3'>
                                    ÜCRETSİZ
                                </div>
                            </div>
                            <div className='ucret-row d-flex flex-column flex-md-row'>
                                <div className='ucret-baslik d-flex align-items-center justify-content-start px-4 py-3'>
                                    Banka havalesi ile para çekme
                                </div>
                                <div className='ucret-icerik d-flex align-items-center justify-content-start px-4 py-3'>
                                    ÜCRETSİZ
                                </div>
                            </div>
                            <div className='ucret-row d-flex flex-column flex-md-row'>
                                <div className='ucret-baslik d-flex align-items-center justify-content-start px-4 py-3'>
                                    ATM'den kartsız işlem ile para yatırma
                                </div>
                                <div className='ucret-icerik d-flex align-items-center justify-content-start px-4 py-3'>
                                    ÜCRETSİZ
                                </div>
                            </div>
                            <div className='ucret-row d-flex flex-column flex-md-row'>
                                <div className='ucret-baslik d-flex align-items-center justify-content-start px-4 py-3'>
                                    Ticari/aşırı kullanım ücreti
                                </div>
                                <div className='ucret-icerik d-flex align-items-center justify-content-start px-4 py-3'>
                                    %2,25
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='col-12 col-lg-10 col-xl-8'>
                        <h1 className='limit text-center mt-5 mb-5'>
                            LİMİT
                        </h1>
                        <div className='limit-container d-flex flex-column gap-2'>
                            <div className='limit-row d-flex flex-column flex-md-row'>
                                <div className='limit-baslik d-flex align-items-center justify-content-start px-4 py-3'>
                                    BAKİYE LİMİTİ
                                </div>
                                <div className='limit-icerik d-flex align-items-center justify-content-start px-4 py-3'>
                                    500.000 TL
                                </div>
                            </div>
                            <div className='limit-row d-flex flex-column flex-md-row'>
                                <div className='limit-baslik d-flex align-items-center justify-content-start px-4 py-3'>
                                    GELEN TUTAR LİMİTİ
                                </div>
                                <div className='limit-icerik d-flex align-items-center justify-content-start px-4 py-3'>
                                    500.000 TL
                                </div>
                            </div>
                            <div className='limit-row d-flex flex-column flex-md-row'>
                                <div className='limit-baslik d-flex align-items-center justify-content-start px-4 py-3'>
                                    GELEN TUTAR LİMİTİ
                                </div>
                                <div className='limit-icerik d-flex align-items-center justify-content-start px-4 py-3'>
                                    2.000 TL
                                </div>
                            </div>
                            <div className='limit-row d-flex flex-column flex-md-row'>
                                <div className='limit-baslik d-flex align-items-center justify-content-start px-4 py-3'>
                                    GELEN TRANSFER LİMİTİ
                                </div>
                                <div className='limit-icerik d-flex align-items-center justify-content-start px-4 py-3'>
                                    500 Adet
                                </div>
                            </div>
                            <div className='limit-row d-flex flex-column flex-md-row'>
                                <div className='limit-baslik d-flex align-items-center justify-content-start px-4 py-3'>
                                    GİDEN TRANSFER LİMİTİ
                                </div>
                                <div className='limit-icerik d-flex align-items-center justify-content-start px-4 py-3'>
                                    500 Adet
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <FooterP />
        </>
    )
}

export default SendMoney