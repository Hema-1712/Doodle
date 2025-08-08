import React, { useEffect , useState} from 'react';
import { FaSearch, FaShoppingBag } from 'react-icons/fa';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import mimage from '../assets/images/s1.avif';
import simage1 from '../assets/images/k1.avif';
import simage2 from '../assets/images/k2.avif';
import simage3 from '../assets/images/k3.avif';
import simage4 from '../assets/images/k4.avif';
import simage5 from '../assets/images/k5.avif';
import simage6 from '../assets/images/k6.avif';
import simage7 from '../assets/images/k7.avif';
import simage8 from '../assets/images/k8.avif';
import simage9 from '../assets/images/k9.avif';
import simage10 from '../assets/images/k10.avif';
import simage11 from '../assets/images/k11.avif';
import simage12 from '../assets/images/k12.avif';
import simage13 from '../assets/images/k13.avif';
import simage14 from '../assets/images/k14.avif';
import simage15 from '../assets/images/k15.avif';
import simage16 from '../assets/images/k16.avif';
import simage17 from '../assets/images/k17.avif';
import simage18 from '../assets/images/k18.avif';
import simage19 from '../assets/images/k19.avif';
import simage20 from '../assets/images/k20.avif';

function Store() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const products = [
    { name: "Mesh Pencil Case Pouch", price: "From ₹660.00",image: simage1 },
    { name: "Midori Mesh Book Band Pen Case", price: "₹300.00",image: simage2 },
    { name: "Midori P51 Paper Clips", price: "₹750.00",image: simage3 },
    { name: "Artloop Nomad Field Palette - 16 Wells", price: "₹799.00",image: simage4 },
    { name: "Twsbi Eco T Fountain Pen", price: "₹799.00",image: simage5 },
    { name: "Sakura Pen Touch Calliography 1mm", price: "₹650.00",image: simage6 },
   { name: "Sakura Pen Touch Calliography 5mm", price: "₹650.00",image: simage7 },
    { name: "Pen Automatic 8 color Pencils", price: "₹800.00",image: simage8 },
    { name: "Pilot Fountain Pen Inks", price: "₹700.00",image: simage9 },
    { name: "Pen Bullet Light Pen", price: "₹500.00",image: simage10 },
    { name: "Pen Storage Box", price: "₹300.00",image: simage11 },
    { name: "Pen Storage Container Set Of 4", price: "₹400.00",image: simage12 },
    { name: "Nahe Harshad Shell", price: "₹400.00",image: simage13 },
    { name: "Octopus Ink Yellow", price: "₹600.00",image: simage14 },
    { name: "Octopus Certified Color Ink Bottle", price: "₹800.00",image: simage15 },
    { name: "Daler Rowney Goldfinger Color", price: "₹700.00",image: simage16 },
    { name: "Gamblin Refined Linseed Oil", price: "₹400.00",image: simage17 },
    { name: "Nahe General Purcahse Case A4", price: "₹500.00",image: simage18 },
    { name: "Penco Clip Metric Ruler", price: "₹800.00",image: simage19 },
    { name: "Zig Kuretake Ink Cafe Drop of Shimmer Ink", price: "₹1500.00",image: simage20 },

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
<div className="container-fluid position-relative text-white text-center mt-5 mb-5" 
         style={{ backgroundImage: `url(${mimage})`, backgroundSize: 'cover', backgroundPosition: 'center', height: '90vh' }} 
         data-aos="flip-right">
         <div className="position-absolute top-0 start-0 w-100 h-100" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}></div>
         <div className="position-relative z-2 d-flex flex-column justify-content-center align-items-center h-100">
           <h1 className="display-3 fw-bold"    data-aos="flip-right">Special Offers</h1>
         
           <Link to="/" className="btn btn-danger px-4 py-2 mt-3">Book an Order</Link>
         </div>
       </div>
  
    <div className="container mt-4 "data aos="slide-right">
      <div className="row bg-white"data aos="slide-right">
        {products.map((product, index) => (
          <div className="col-md-3 col-sm-6 mb-4 bg-light" key={index}>
            <div className="card shadow-sm text-center p-3 category-card">
              <img
                src={product.image}
                alt={product.name}
                className="img-fluid mb-3"
                style={{ maxHeight: "150px" }}
              />
                <h6 className="fw-bold text-dark" data aos="fade-right">{product.name}</h6>
            <p className="text-dark"data aos="fade-right">{product.price}</p>
            <button className="btn btn-danger  fw-semibold"data aos="fade-right">ADD TO BAG</button>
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
          
          export default Store;
          
        