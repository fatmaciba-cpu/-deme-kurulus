import React from 'react'
import './Features.css';
import BizKimiz from './BizKimiz';
import BizKimiz1 from './BizKimiz1';
import Yonetim from './Yonetim';
import Sirket from './Sirket';
import Footers from './Footers';
function Features() {
    return (
        <div>
            <BizKimiz />
            <BizKimiz1 />
            <Yonetim />
            <Sirket />
            <Footers />
        </div>
    )
}

export default Features