import React, { useEffect , useState} from 'react';
import { FaSearch, FaShoppingBag } from 'react-icons/fa';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import mimage from '../assets/images/bl1.avif';



function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const testimonials = [
    {
      name: "Ananya Sharma",
      review: "Absolutely loved the experience! The workshop was well-organized and the trainers were very professional."
    },
    {
      name: "Ravi Kumar",
      review: "I learned so much and had a great time. Highly recommend for anyone interested in art and creativity."
    },
    {
      name: "Priya Verma",
      review: "Beautiful venue and great guidance. I feel much more confident about my skills now!"
    },
    {
      name: "Amit Singh",
      review: "The team was very supportive and made sure everyone was comfortable during the workshop."
    }
  ];
  return (
        <>
          {/* Navbar */}
          <nav className="navbar navbar-expand-lg px-3" style={{ backgroundColor: 'black' }} data-aos="zoom-in-up">
            <div className="container-fluid">
              <Link className="navbar-brand text-white" to="/">DOODLE ARTZO</Link>
              <Link to="/">
                                      <img src={icon} alt="bdrop" className='img-fluid' loading='eager' style={{width:'50px',height:'50px', borderRadius:'10px'}}/>
                                      </Link>
              <button className="navbar-toggler bg-white" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
                <span className="navbar-toggler-icon"></span>
              </button>
    
              <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
                <ul className="navbar-nav">
                  <li className="nav-item mx-2"><Link to="/" className="nav-link text-white">HOME</Link></li>
                  <li className="nav-item mx-2"><Link to="/store" className="nav-link text-white">STORE</Link></li>
                  <li className="nav-item mx-2"><Link to="/paint" className="nav-link text-white">PAINTS AND BRUSHES</Link></li>
                   <li className="nav-item mx-2"><Link to="/about" className="nav-link text-white">ABOUT US</Link></li>
                  <li className="nav-item mx-2"><Link to="/studio" className="nav-link text-white">STUDIO AND SURFACE</Link></li>
                  <li className="nav-item mx-2"><Link to="/event" className="nav-link text-white">EVENTS AND WORKSHOPS</Link></li>
                  <li className="nav-item mx-2"><Link to="/sign" className="nav-link text-white">REGISTER / LOGIN</Link></li>
    
                </ul>
                  <div className="d-flex gap-3 align-items-center justify-content-center">
            <FaSearch style={{ cursor: 'pointer' }} />
            <FaShoppingBag style={{ cursor: 'pointer' }} />
          </div>
              </div>
            
            </div>
             
        </nav>

 <div className="container-fluid position-relative text-white text-center mt-5" 
         style={{ backgroundImage: `url(${mimage})`, backgroundSize: 'cover', backgroundPosition: 'center', height: '90vh' }} 
         data-aos="flip-right">
         <div className="position-absolute top-0 start-0 w-100 h-100" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}></div>
         <div className="position-relative z-2 d-flex flex-column justify-content-center align-items-center h-100">
           <h1 className="display-3 fw-bold"    data-aos="flip-right">DOODLE ARTZO</h1>
         
           <Link to="/store" className="btn btn-danger px-4 py-2 mt-3">Book an Order</Link>
         </div>
       </div>
    <section className="text-center text-dark py-5 bg-light" data-aos="slide-right">
        <h1 className="fw-bold">Welcome to Our Website</h1>
        <p className="lead">
          Explore creativity, innovation, and passion through our services.
        </p>
        <button className="btn btn-primary mt-3">Get Started</button>
      </section>
      <section className="py-5 bg-light text-dark" data-aos="slide-left">
        <div className="container text-dark" data-aos="slide-right">
          <h2 className="text-center fw-bold mb-4">Our Features</h2>
          <div className="row g-4">
            <div className="col-md-4 text-center text-dark">
              <div className="p-4 bg-white shadow rounded">
                <h5>Creative Design</h5>
                <p>Innovative and visually stunning designs for your needs.</p>
              </div>
            </div>
            <div className="col-md-4 text-center text-dark">
              <div className="p-4 bg-white shadow rounded">
                <h5>Quality Products</h5>
                <p>We ensure top-notch quality in every product we deliver.</p>
              </div>
            </div>
            <div className="col-md-4 text-center text-dark">
              <div className="p-4 bg-white shadow rounded">
                <h5>Customer Support</h5>
                <p>Our team is here to help you 24/7 with any queries.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    <div className="container my-5" data-aos="slide-left">
      <h2 className="text-center fw-bold mb-4 text-dark">Contact Us</h2>
      <p className="text-center text-dark mb-5">
        Have any questions, feedback, or inquiries? We’d love to hear from you.
        Fill out the form below, and our team will get back to you as soon as possible.
      </p>

      <div className="row"data-aos="slide-right">     
        {/* Contact Form */}
        <div className="col-md-6 mb-4 bg-dark shadow p-4 rounded mx-auto" style={{ maxWidth: '400px' }} data-aos="fade-right">

          <form>
            <div className="mb-3">
              <label className="form-label fw-semibold">Full Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your full name"
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Phone Number</label>
              <input
                type="tel"
                className="form-control"
                placeholder="Enter your phone number"
              />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Message</label>
              <textarea
                className="form-control"
                rows="4"
                placeholder="Write your message here"
                required
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary px-4">
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="col-md-6 text-dark" data-aos="slide-right">
          <h5 className="fw-bold mb-3">Our Office</h5>
          <p>
            📍 123 Iyyapan Nagar,<br/> Tiruchendur,<br/> 
            Tamilnadu<br/>
          </p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ contact@doodleartzo.com</p>

          <h5 className="fw-bold mt-4 mb-3">Business Hours</h5>
          <p>Mon - Sat: 9:00 AM - 7:00 PM</p>
          <p>Sunday: Closed</p>

          <h5 className="fw-bold mt-4 mb-3">Follow Us</h5>
          <p>🌐 Facebook | Instagram | Twitter</p>
        </div>
      </div>
    </div>
  

  

    <div className="container my-5" data-aos="slide-left">
      <h2 className="text-center text-dark fw-bold mb-4" data-aos="fade-up">Testimonials</h2>
      <div className="row">
        {testimonials.map((t, index) => (
          <div key={index} className="col-md-3 col-sm-6 mb-4" data-aos="fade-up">
            <div className="card h-100 text-center p-3 shadow-sm" data-aos="fade-up">
              <h6 className="fw-bold mb-2 text-dark" data-aos="fade-up">{t.name}</h6>
              <p className="text-dark" style={{ fontSize: "0.9rem" }}>
                "{t.review}"
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  

   {/* Footer */}
                <footer>
                  <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="flip-right">
                    <div className="footer-links">
                      <h3>DOODLE ARTZO</h3>
                      <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/pro">Event</Link></li>
                        <li><Link to="/about">About us</Link></li>
                        <li><Link to="/contact">Find A Store</Link></li>
                        <li><a href="#">Paint</a></li>
                                        <li><a href="#">Studio</a></li>
        
                      </ul>
                    </div>
                             
          
                    <div className="footer-links">
                      <h3>SUPPORT</h3>
                      <ul>
                        <li><a href="#">Refund Policy</a></li>
                        <li><a href="#">Shipping Policy</a></li>
                        <li><a href="#">Track By Order</a></li>
                        <li><a href="#">Privacy Policy</a></li>
                                      <li><a href="#">Terms & Conditions</a></li>
          
                      </ul>
                    </div>
          
                    <div className="footer-links">
                      <h3>DEVELOPERS</h3>
                      <ul>
                        <li><a href="#">Support</a></li>
                        <li><a href="#">Press</a></li>
                        <li><a href="#">Legal</a></li>
                        <li><a href="#">FAQs</a></li>
                        <li><a href="#">Careers</a></li>
                      </ul>
                    </div>
          
                    <div className="footer-links">
                      <h4 className="text-white mb-3">Subscribe to Newsletter</h4>
                      <p className="mb-3">Get latest offers & trends in your inbox.</p>
                      <form className="d-flex flex-column flex-sm-row gap-2">
                        <input type="email" className="form-control" placeholder="Enter your email" required />
                        <button className="btn btn-danger">Subscribe</button>
                      </form>
                    </div>
                  </div>
                 <div className="footer-bottom"data-aos="flip-right">
                               <div className="icons"data-aos="flip-right">
                                <i className="bi bi-facebook"></i>
                                <i className="bi bi-linkedin"></i>
                                <i className="bi bi-pinterest"></i>
                                <i className="bi bi-whatsapp"></i>
                                <i className="bi bi-instagram"></i>
                              </div>
                                 <p>DOODLE ARTZO&copy; 2025 All rights reserved.</p>
                                 </div>
                </footer>
              </>
            );
          }
          
          export default Home;
          
        