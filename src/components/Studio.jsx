import React, { useEffect , useState} from 'react';
import { FaSearch, FaShoppingBag } from 'react-icons/fa';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import heroimage from '../assets/images/st1.avif';
import simage1 from '../assets/images/si1.avif';
import simage2 from '../assets/images/si2.avif';
import simage3 from '../assets/images/si3.avif';
import simage4 from '../assets/images/si4.avif';
import simage5 from '../assets/images/si5.avif';
import simage6 from '../assets/images/si6.avif';
import simage7 from '../assets/images/si7.avif';
import simage8 from '../assets/images/si8.avif';
import simage9 from '../assets/images/si9.avif';
import simage10 from '../assets/images/si10.avif';
import simage11 from '../assets/images/si11.avif';
import simage12 from '../assets/images/si12.avif';
import simage13 from '../assets/images/si13.avif';
import simage14 from '../assets/images/si14.avif';
import simage15 from '../assets/images/si15.avif';
import simage16 from '../assets/images/si16.avif';
import simage17 from '../assets/images/si17.avif';
import simage18 from '../assets/images/si18.avif';
import simage19 from '../assets/images/i17.avif';
import simage20 from '../assets/images/18.avif';

function Event() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const categories = [
  {
    name: "Canvas",
    img: simage1,
  },
  {
    name: "Paper Cards",
    img: simage2,
  },
  {
    name: "Notebook Diaries",
    img: simage3,
  },
  {
    name: "Journal And Planners",
    img: simage4,
  },
  {
    name: "Cradle Art Panels",
    img: simage5,
  },{
    name: "Color Palatte",
    img: simage6,
  },{
    name: "Easels And Boards",
    img: simage7,
  },{
    name: "Tapes",
    img: simage8,
  },{
    name: "Desk Accessories",
    img: simage9,
  },{
    name: "Stationary Sundries",
    img: simage10,
  },{
    name: "Activity Boxes",
    img: simage11,
  },{
    name: "Art Storage Solutions",
    img: simage12,
  },{
    name: "Art Supply Storage",
    img: simage13,
  },{
    name: "Pigment And Powder",
    img: simage14,
  },{
    name: "Clay And Paper Mach",
    img: simage15,
  },
  {
    name: "Print Making Supplies",
    img: simage16,
  },
  {
    name: "Glue And Adhesives",
    img: simage17,
  },{
    name: "Cutting Tools And scissors",
    img: simage18,
  },
  {
    name: "Acrylic Paint Stock",
    img: simage19,
  },{
    name: "Acrylic Medium Varnishes",
    img: simage20,
  },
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

<div className="container-fluid
      position-relative text-white text-center mt-5
      " style={{ backgroundImage: `url(${heroimage})`, backgroundSize: 'cover', backgroundPosition: 'center', height: '90vh' }}data-aos="flip-right">
        <div className="position-absolute top-0 start-0 w-100 h-100" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}></div>
        <div className="position-relative z-2 d-flex flex-column justify-content-center align-items-center h-100">
          <h1 className="display-3 fw-bold"   data-aos="flip-right">STUDIO & SURFACE</h1>

          <Link to="/store" className="btn btn-danger px-4 py-2 mt-3"   data-aos="flip-right">Book a Order</Link>
        </div>
      </div>
   




    <div className="container mt-4 ">
      <div className="row bg-white">
        {categories.map((cat, index) => (
          <div className="col-md-3 col-sm-6 mb-4 bg-light" key={index}>
            <div className="card shadow-sm text-center p-3 category-card">
              <img
                src={cat.img}
                alt={cat.name}
                className="img-fluid mb-3"
                style={{ maxHeight: "150px" }}
              />
              <h6 className="fw-bold text-dark">{cat.name}</h6>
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
          
          export default Event;
          
        