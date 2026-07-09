import About from "../About/About";
import ContactUs from "../ContactUs/ContactUs";
import FAQ from "../FAQ/FAQ";
import Footer from "../Footer/Footer";
import Header from "../Header/Header";
import Home from "../Home/Home";
import Services from "../Services/Services";

const LandingPage = () => {
  return (
    <div>
        <Header/>
        <Home/>
        <About/>
        <Services/>
        <FAQ/>
        <ContactUs/>
        <Footer/>
    </div>
  )
}

export default LandingPage
