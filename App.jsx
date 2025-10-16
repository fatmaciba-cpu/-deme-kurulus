import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./Header/Header";
import Section1 from "./Main/Section1";
import Section2 from "./Main/Section2";
import Section3 from "./Main/Section3";
import Section4 from "./Main/Section4";
import Section5 from "./Main/Section5";
import Section6 from "./Main/Section6";
import Section7 from "./Main/Section7";
import Footer from "./Footer/Footer";
/*linklere tıklayınca başka sayfada açılması sağlanacak*/
import Features from "./BizKimiz/Features";
import SendMoney from "./Para/SendMoney";
import Customer from "./BizeKatılın/Customer";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Section1 />
              <Section2 />
              <Section3 />
              <Section4 />
              <Section5 />
              <Section6 />
              <Section7 />
              <Footer />
            </>
          }
        />
        {/* {/*başka bir sayfada açılması için/*} */}
        <Route path="/features" element={<Features />} />
        <Route path="/sendmoney" element={<SendMoney />} />
        <Route path="/customer" element={<Customer />} />
      </Routes >
    </BrowserRouter>//link'in çalışması için gerekli
  );
}

export default App;
