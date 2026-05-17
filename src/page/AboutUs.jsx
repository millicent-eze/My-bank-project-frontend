import bankImage from "../images/banking_slider1.png";

const AboutUs = () => {
  return (
    <div className="container mt-5 text-color">
      <div className="row align-items-center">
        
        {/* Image Section */}
        <div className="col-md-6">
          <img
            src={bankImage}
            alt="Banking"
            className="img-fluid rounded shadow"
          />
        </div>

        {/* Content Section */}
        <div className="col-md-6">
          <h1 className="fw-bold mb-4">
            About Our Banking System
          </h1>

          <p className="lead">
            Our online banking platform is designed to provide users with a
            secure, fast, and seamless banking experience from anywhere in the world.
          </p>

          <p>
            We make it easy for customers to manage transactions, monitor account
            balances, transfer funds, and access financial services with confidence.
            Security, simplicity, and reliability remain at the core of our system.
          </p>

          <button className="btn btn-primary mt-3">
            Learn More
          </button>
        </div>

      </div>
    </div>
  );
};

export default AboutUs;