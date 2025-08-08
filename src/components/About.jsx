import { useEffect } from 'react';
import { FaSearch, FaShoppingBag } from 'react-icons/fa';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { 
  FaBookOpen, FaPaintBrush, FaGift, FaProjectDiagram, FaPalette, 
  FaBox, FaLightbulb, FaAward, FaUsers
} from "react-icons/fa";

import heroimage from '../assets/images/ab2.avif';
import aimage from '../assets/images/ab.avif';

function About() {
  useEffect(() => {
    AOS.init({
      duration: 1000, 
      once: true,     
    });
  }, []);

  const featureabout = [
    {
      icon: <FaBookOpen size={28} />,
      title: "Zo Learning",
      desc: "Zo learning is an interactive education platform that aims to empower aspirants with the fundamental pre-requisites to pursue a successful graduation/career in fine art and design (Fashion, Interior, Graphic, Jewellery & Product Design)."
    },
    {
      icon: <FaPaintBrush size={28} />,
      title: "Artzo Media",
      desc: "A collaborative media co. that brings you fresh creative content from the world of art. Artzo Media also hosts events & workshops specific to art - crafts & performing arts."
    },
    {
      icon: <FaGift size={28} />,
      title: "Artzo Loyalty Program",
      desc: "Earn points on every purchase. Redeem points against your purchases to avail discounts on your orders. Artzo's loyalty program offers exclusive benefits to its members."
    },
    {
      icon: <FaProjectDiagram size={28} />,
      title: "Artzo Affiliate Program",
      desc: "We will be launching our affiliate program shortly for our in-house label - Artloop & for the brands we import. Watch this space for more info."
    },
    {
      icon: <FaPalette size={28} />,
      title: "ZoBox - Art Subscription",
      desc: "One of the first Art subscription boxes in India; subscribe to Zobox & surprise yourself every month with an exclusive box of art supplies. With Zobox 2.0 you get to choose the theme/genre of your box."
    },
    {
      icon: <FaBox size={28} />,
      title: "Institutional Supplies",
      desc: "Are you a manufacturer (industrial markers) or individual looking for bulk purchase of art supplies for your institutions or workshop?"
    }
  ];

  const features = [
    {
      icon: <FaAward size={28} />,
      title: "Custom Curation",
      desc: "Explore top-quality tools curated to build your craft."
    },
    {
      icon: <FaUsers size={28} />,
      title: "Community",
      desc: "Connect with fellow creators, share insights, and find inspiration."
    },
    {
      icon: <FaLightbulb size={28} />,
      title: "Creative Spark",
      desc: "Dive into our blog for tips, tutorials, and stories to fuel your art journey."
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

      {/* Hero Section */}
      <div className="container-fluid position-relative text-white text-center mt-5" 
        style={{ backgroundImage: `url(${heroimage})`, backgroundSize: 'cover', backgroundPosition: 'center', height: '90vh' }} 
        data-aos="flip-right">
        <div className="position-absolute top-0 start-0 w-100 h-100" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}></div>
        <div className="position-relative z-2 d-flex flex-column justify-content-center align-items-center h-100">
          <h1 className="display-3 fw-bold"    data-aos="flip-right">About Us</h1>
          <h6>
            Hey there! We're thrilled you found us.
            This is where creativity lives, ideas flow, and your next favorite art supply/stationery is just a click away.
          </h6>
          <Link to="/store" className="btn btn-danger px-4 py-2 mt-3">Book an Order</Link>
        </div>
      </div>

      {/* About Content */}
      <div className="container mt-5 text-dark"    data-aos="fade-right">
        <div className="row justify-content-center text-dark"    data-aos="flip-right">
          <div className="col-md-5 "    data-aos="flip-right">
            <img src={aimage} alt="about" title="doodle" className='img-fluid'/>
          </div>
          <div className="col-md-5 text-dark"   data-aos="flip-right">
            <h4>Welcome to Doodle Artzo – Where Creativity Finds a Home!</h4>
            <h6>
              Founded in the year 2000, Doodle Artzo India (formerly known as Art Materials, Bangalore) has been committed to nurturing the artistic spirit in aspiring creators by offering an extensive range of quality art, craft, and stationery supplies for professionals and hobbyists alike. Driven by a knowledge-first approach, we ensure that every customer is equipped with the right tools to achieve their creative goals.
              <br/><br/>
              With over 6000+ products sourced from leading domestic and international brands, our collection now also features some of the highest-rated and most sought-after stationery and desk accessories from around the world — blending form, function, and inspiration for your creative workspace.
            </h6>
          </div>
        </div>
      </div>

      {/* What Can You Expect */}
      <div className="container text-dark my-5 mt-5"   data-aos="flip-right">
        <h4 className="mt-5 mb-5 text-dark text-center"   data-aos="flip-right">What can you expect</h4>
        <div className="row justify-content-center text-dark g-4"   data-aos="flip-right">
          {featureabout.map((item, index) => (
            <div key={index} className="col-md-4"   data-aos="flip-right">
              <div className="feature-card h-100 p-4 rounded"   data-aos="flip-right">
                <div className="mb-3"   data-aos="flip-right">{item.icon}</div>
                <h5 className="fw-bold"   data-aos="flip-right">{item.title}</h5>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* What We Offer */}
      <div className="container text-dark my-5"   data-aos="flip-right">
        <h4 className="mt-5 mb-5 text-dark text-center"   data-aos="flip-right">What We Offer</h4>
        <div className="row g-4 text-dark"   data-aos="flip-right">
          {features.map((feature, index) => (
            <div key={index} className="col-md-4 text-dark"   data-aos="flip-right">
              <div className="feature-card h-100 p-4 rounded text-dark">
                <div className="mb-3 text-dark"   data-aos="flip-right">{feature.icon}</div>
                <h5 className="fw-bold text-dark"   data-aos="flip-right">{feature.title}</h5>
                <p>{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer>
        <div className="footer-content p-4 d-flex justify-content-around flex-wrap" data-aos="flip-right">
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
        <div className="footer-bottom" data-aos="flip-right">
          <div className="icons" data-aos="flip-right">
            <i className="bi bi-facebook"></i>
            <i className="bi bi-linkedin"></i>
            <i className="bi bi-pinterest"></i>
            <i className="bi bi-whatsapp"></i>
            <i className="bi bi-instagram"></i>
          </div>
          <p>DOODLE ARTZO &copy; 2025 All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default About;
