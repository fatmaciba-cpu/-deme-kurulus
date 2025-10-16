import React from 'react'
import './BizKimiz1.css';
import bupara from '../img/bupara.jpg'
import resim from '../img/resim.jpg'

function BizKimiz1() {
    return (
        <div className="container-fluid section3-container mt-5">
            <div className="row align-items-center text-start justify-content-center flex-column mt-5">
                <div className='col-12 col-lg-6 d-flex'>
                    <div className='tüm d-flex align-items-center'>
                        <div className='section1 flex-column'>
                            <h1 className='section-h1'>
                                İhtiyaçların İçin<span className='bupara mt-2 mb-1'> BUPARA</span> Sana Yeter
                            </h1>
                            <div className='section-h2 d-flex align-items-center gap-3 mt-5'>
                                <div className='icon-ovals1 d-flex justify-content-center align-items-center'>
                                    <i className="bi bi-emoji-wink"></i>
                                </div>
                                <h3 className='baslik-h2'>Bupara Dijital Cüzdan</h3>
                            </div>
                            <div className='section-p d-flex align-items-center mt-4'>
                                <p className='sectionsp'>
                                    TTM Elektronik Para ve Ödeme Hizmetleri Anonim Şirketi,<br /> 6493 sayılı Ödeme ve Menkul Kıymet Mutabakat Sistemleri,<br /> Ödeme Hizmetleri ve Elektronik Para Kuruluşları hakkındaki kanun <br />kapsamında; 2019 yılında kurulmuştur. Türkiye Cumhuriyeti Merkez Bankası (TCMB)<br /> tarafından 21 Ağustos 2022'de ödeme hizmeti sunmak ve elektronik para <br />ihraç etmek üzere yetkilendirilerek, faaliyet izni lisansını almıştır.
                                </p>
                            </div>
                            <div className='section-h2 d-flex align-items-center gap-3 mt-5'>
                                <div className='icon-ovals1 d-flex justify-content-center align-items-center'>
                                    <i className="bi bi-emoji-smile"></i>
                                </div>
                                <h3 className='baslik-h2'>Entegre Çözümler</h3>
                            </div>
                            <div className='section-p d-flex align-items-center mt-4'>
                                <p className='sectionsp'>
                                    Hızla büyüyen elektronik para ve ödeme hizmetleri sektöründe <br />TTM Elektronik Para ve Ödeme Hizmetleri, gelenekselleşen <br />finansal çözümlerden farklı bir yol izlemektedir.<br /> Hem bireysel hem de kurumsal müşterileri için kullanıcı dostu,<br /> hızlı, kolay ve güvenilir finansal çözümler sunan TTM Elektronik Para ve<br /> Ödeme Hizmetleri, tüm finansal ihtiyaçlara cevap verebilecek entegre çözümlere sahiptir.
                                </p>
                            </div>
                        </div>
                        <div className='section2 d-flex justify-content-center align-items-center'>
                            <img src={bupara}
                                alt="Bupara"
                                className='buparam' />
                        </div>
                    </div>
                </div>
                <div className='col-12 col-lg-6 d-flex ikinci-bolum mt-5'>
                    <div className='section2 d-flex justify-content-center justify-content-lg-start align-items-center mt-5'>
                        <img src={resim}
                            alt="resim"
                            className='resim mt-5' />
                    </div>
                    <div className='flex-column justify-content-center align-items-center paragraf-bolum'>
                        <div className='section-p d-flex align-items-center text-start mt-lg-5 mt-3'>
                            <p className='sectionsp mt-5 '>
                                Elektronik para hizmetleri sektöründe fark yaratmak adına yola çıkan TTM Elektronik Para ve Ödeme Hizmetleri , sektöründe uzun<br />  yıllara dayanan tecrübeye sahip yönetim ve idari kadro ile hizmet vermektedir. Müşteri memnuniyetini odağına alarak faaliyetlerini sürdürmekte olan TTM Elektronik Para ve Ödeme Hizmetleri, <br />  sektörün en üst düzey bilgi güvenliği standardı olan sertifikalara sahiptir. Bu sayede müşterilerine güvenli ve hızlı ödeme çözümleri sunmaktadır.
                            </p>
                        </div>
                        <div className='section-p d-flex align-items-center text-start mt-lg-4 mt-3'>
                            <p className='sectionsp'>
                                Kolay entegrasyonuyla fark yaratan TTM Elektronik Para ve Ödeme Hizmetleri , en kolay kullanım ve en uygun masraf ile müşterilerine kazandırmaya yönelik çalışmalar yürütüyor. "Bupara" markası ile yola çıkan şirketimiz, müşterilerine avantajlı komisyon oranlarıyla tek bir cüzdan yapısı ile tüm hizmetleri verebiliyor. Öte yandan, Buparalı olan bireysel kullanıcılar; para transferleri, kurum ve fatura ödemeleri, kartlı ve kartsız işlemler, çevrim içi alışverişler ile nakit iadesi avantajlarından yararlanabiliyor. Bu noktada Bupara farkı ile tüm finansal akışın takip edilebildiği dijital cüzdan kullanabiliyor.
                            </p>
                        </div>
                    </div>
                </div>
                <div className='section-oval d-flex align-items-center justify-content-center mt-5 gap-3'>
                    <div className='icon-oval4 d-flex justify-content-center align-items-center'>
                        <i className="bi bi-stars yildiz"></i>
                    </div>
                    <div className='icon-oval2 d-flex justify-content-center align-items-center flex-column'>
                        <h1 className='oval-h text-center'>2.5B+</h1>
                        <p className='oval-p text-center'>Aktif kullanıcı</p>
                    </div>
                    <div className='icon-oval3 d-flex justify-content-center align-items-center'>
                        <i className="bi bi-stars yildiz"></i>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default BizKimiz1