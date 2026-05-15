const ContactUs = () => {
  return (
    <div className="container mt-5 text-color">
      <div className="row justify-content-center">
        <div className="col-md-8 shadow p-5 rounded bg-light">

          <h1 className="fw-bold mb-4 text-center">
            Contact Us
          </h1>

          <p className="text-center mb-4">
            We'd love to hear from you. Reach out to us through any of the
            contact details below.
          </p>

          <div className="mb-4">
            <h5 className="fw-bold">📧 Email Address</h5>
            <p>ezemillicent.em@gmail.com</p>
          </div>

          <div className="mb-4">
            <h5 className="fw-bold">📞 Phone Number</h5>
            <p>08105468275</p>
          </div>

          <div className="mb-4">
            <h5 className="fw-bold">🕒 Working Hours</h5>
            <p>Monday - Friday : 8:00 AM - 5:00 PM</p>
          </div>

          <button className="btn btn-primary">
            Send Message
          </button>

        </div>
      </div>
    </div>
  );
};

export default ContactUs;