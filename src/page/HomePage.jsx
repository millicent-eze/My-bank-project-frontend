import Carousel from "./Carousel";
import Footer from "./Footer";
import { Link } from "react-router-dom";
import travel_1 from "../images/banking_image3.png";
import travel_2 from "../images/banking_image2.png";

const HomePage = () => {
  return (
    <div className="container-fluid mb-2">
      <Carousel />

      <div className="container mt-5">
        <div className="row">
          <div className="col-md-7 text-color">
            <h1>Welcome to Online Banking System</h1>
            <p>
             Welcome to our modern Online Banking System, 
             where secure digital banking meets simplicity a
             nd convenience. Manage your financial journey with
             confidence by performing secure transactions, 
             funding your accounts with ease, 
             and accessing your money anytime you need it.
            </p>
            <p>
              Our user-friendly platform delivers a seamless and
               intuitive banking experience, giving you complete 
               control over your finances anytime and anywhere. 
               Built with advanced security features, your personal
               and financial information remains protected at every step. 
               Step into a smarter era of digital banking designed 
               for convenience, reliability, and peace of mind.
            </p>
            <Link to="/user/login" className="btn bg-color custom-bg-text">
              Get Started
            </Link>
          </div>

          <div className="col-md-5 text-center">
            <img
              src={travel_2}
              alt="Logo"
              className="img-fluid home-image"
              style={{
                width: "100%",
                maxWidth: "550px",
                height: "auto",
                objectFit: "contain"
              }}
            />
          </div>
        </div>

        <div className="row mt-5">
          <div className="col-md-5 text-center">
            <img
              src={travel_1}
              alt="Logo"
              className="img-fluid home-image"
              style={{
                width: "100%",
                maxWidth: "550px",
                height: "auto",
                objectFit: "contain"
              }}
            />
          </div>

          <div className="col-md-7 text-color">
            <h1 className="ms-5">Banking Made Simple for Everyday Life</h1>
            <p className="ms-5">
              Experience a smarter way to manage your money with
              our intuitive Online Banking System. Effortlessly 
              handle transfers, deposits, and withdrawals through 
              a clean, user-friendly platform built for speed, 
              simplicity, and control. Every transaction is secured
              and streamlined, giving you confidence and convenience
              anytime you bank.
            </p>
            <p className="ms-5">
              Take control of your finances with ease and confidence,
              managing your accounts anytime, anywhere from your device.
              Enjoy a seamless banking experience designed to give you 
              flexibility, convenience, and peace of mind. 
              Join us in shaping a smarter, faster, and more 
              secure way to handle your money.

            </p>
            <Link to="/user/login" className="btn bg-color custom-bg-text ms-5">
              Get Started
            </Link>
          </div>
        </div>
      </div>

      <hr />
      <Footer />
    </div>
  );
};

export default HomePage;
