import React, { useEffect , useState} from 'react';
import { FaSearch, FaShoppingBag } from 'react-icons/fa';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import heroimage from '../assets/images/e1.avif';
import workshopImg from '../assets/images/w1.jpg';
import workshop1 from '../assets/images/wo1.avif';
import workshop2 from '../assets/images/wo2.jpg';
import workshop3 from '../assets/images/wo3.jpg';

function Event() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const workshops = [
    {
      title: "Doodle & Watercolor Art",
      date: "25th August 2025",
      time: "4:00 PM – 6:30 PM",
      location: "Artzo Creative Studio",
      price: "₹799 (includes materials)",
      img: workshop1,
      desc: "Learn doodle and watercolor techniques with hands-on guidance. Suitable for beginners and enthusiasts."
    },
    {
      title: "Abstract Acrylic Painting",
      date: "1st September 2025",
      time: "3:00 PM – 6:00 PM",
      location: "Artzo Creative Studio",
      price: "₹999 (includes canvas & paints)",
      img: workshop2,
      desc: "Experiment with textures, brushes, and palette knives to create your own abstract masterpiece."
    },
    {
      title: "Kids’ Creative Corner",
      date: "10th September 2025",
      time: "10:30 AM – 12:30 PM",
      location: "Artzo Creative Studio",
      price: "₹599 (includes materials)",
      img: workshop3,
      desc: "A fun and colorful art session for kids aged 6–12. Includes drawing, painting, and craft activities."
    }
  ];

    return(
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
          <h1 className="display-3 fw-bold"   data-aos="flip-right">Events & Workshops</h1>

          <Link to="/store" className="btn btn-danger px-4 py-2 mt-3"   data-aos="flip-right">Book a Order</Link>
        </div>
      </div>

    <section className="py-5 bg-light text-dark" data aos="fade-right">
      <div className="container text-dark"data aos="fade-right">
        <h2 className="text-center text-dark fw-bold mb-4" data aos="fade-right">Our Workshops</h2>
        <p className="text-center text-dark mb-5"data aos="fade-right">
          Join our creative workshops and explore your artistic side with hands-on guidance from our experts.
        </p>
        <div className="row align-items-center"data aos="fade-right">
          <div className="col-md-5 mb-4 mb-md-0"data aos="fade-right">
            <img
              src={workshopImg}
              alt="Workshop"
              className="img-fluid rounded shadow"
            />
          </div>
          <div className="col-md-5 text-dark"   data-aos="flip-right">
            <h4 className="fw-bold text-dark"   data-aos="flip-right">Upcoming: Doodle & Watercolor Art</h4>
            <p>
              📅 Date: 25th August 2025 <br />
              🕒 Time: 4:00 PM – 6:30 PM <br />
              📍 Location:Doodle  Artzo Creative Studio
            </p>
            <p>
              Learn the art of doodling and watercolor painting in a fun,
              interactive environment. All materials will be provided — just
              bring your creativity!
            </p>
            <button className="btn btn-dark  px-4 py-2"   data-aos="flip-right">
              Register Now
            </button>
          </div>
        </div>
      </div>
    </section>
 
  <section className="py-5 bg-light text-dark"   data-aos="flip-right">
      <div className="container text-dark"   data-aos="flip-right">
        <h2 className="text-center text-dark fw-bold mb-4"   data-aos="flip-right">Doodle Artzo Creative Workshops</h2>
        <p className="text-center  text-dark mb-5"   data-aos="flip-right">
          Dive into the world of creativity with our interactive workshops led by professional artists. 
          Whether you’re a beginner or a seasoned painter, there’s always something new to learn.
        </p>

        <div className="row g-4 text-dark"   data-aos="flip-right">
          {workshops.map((workshop, index) => (
            <div key={index} className="col-md-4"   data-aos="flip-right">
              <div className="card h-100 shadow border-0"   data-aos="flip-right">
                <img src={workshop.img} className="card-img-top" alt={workshop.title} />
                <div className="card-body"   data-aos="flip-right">
                  <h5 className="fw-bold"   data-aos="flip-right">{workshop.title}</h5>
                  <p className="text-dark"   data-aos="flip-right">{workshop.date} | {workshop.time}</p>
                  <p>{workshop.desc}</p>
                  <p><strong>📍 {workshop.location}</strong></p>
                  <p className="fw-bold text-success"   data-aos="flip-right">Fee: {workshop.price}</p>
                  <button className="btn btn-dark w-100"   data-aos="flip-right">Book Your Spot</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 text-center text-dark justify-content-center"   data-aos="flip-right">
          <h4>Why Join Our Workshops?</h4>
          <ul className="list-unstyled  text-dark mt-3"   data-aos="flip-right">
            <li>🎨 Learn from professional artists</li>
            <li>🖌️ All materials included</li>
            <li>🤝 Meet fellow art lovers</li>
            <li>📜 Get a participation certificate</li>
            <li>☕ Enjoy complimentary refreshments</li>
          </ul>
        </div>

         <div className="container my-5 text-dark"   data-aos="flip-right">
      {/* Heading */}
      <h2 className="text-center text-dark fw-bold mb-4"   data-aos="flip-right">Events & Workshops</h2>
      <p className="text-center text-dark mb-5"   data-aos="flip-right">
        We conduct exclusive workshops across our online and offline platforms.  
        Our events/workshops are broadly categorized into two types:
      </p>

      {/* Workshop Types */}
      <div className="row mb-5 text-dark"   data-aos="flip-right">
        <div className="col-md-6 text-dark"   data-aos="flip-right">
          <div className="p-4 border rounded shadow-sm bg-light text-dark"   data-aos="flip-right">
            <h4 className="fw-bold text-dark"   data-aos="flip-right">🎨 Skill Based</h4>
            <p>
              Skill based events offer a deep dive into techniques under various forms of art.  
              The primary purpose of a skill  to help up-skill their art-form.  
              Some of these workshops may require prior knowledge and/or experience in the art form.
            </p>
          </div>
        </div>
        <div className="col-md-6 text-dark"   data-aos="flip-right">
          <div className="p-4 border rounded shadow-sm bg-light text-dark"   data-aos="flip-right">
            <h4 className="fw-bold text-dark"   data-aos="flip-right">🌟 Experiential</h4>
            <p>
              Experiential workshops and events are more suited to hobbyists, newbies to art,  
              and do not require any prior skill, knowledge, or experience.  
              These events lean more towards the recreational aspects of art.
            </p>
          </div>
        </div>
      </div>

      {/* Calendar Info */}
      <div className="text-center mb-5"   data-aos="flip-right">
        <p className="fw-semibold"   data-aos="flip-right">
          📅 Click on the event in the calendar above to know more about the upcoming events and workshops.
        </p>
      </div>

      {/* Safety Guidelines */}
      <h4 className="fw-bold mb-3"   data-aos="flip-right">Safety & Cleanliness Guidelines</h4>
      <ul className="list-unstyled"   data-aos="flip-right">
        <li>All participants are required to wear masks and sanitize before the event/workshop commences.</li>
        <li>All furniture and materials for material-inclusive workshops are sanitized and cleaned thoroughly prior to each event.</li>
        <li>Follow any and all safety instructions given by the artists and/or venue partners for the respective events.</li>
        <li>First-aid kits are available at every venue/event.</li>
        <li>Do not litter and ensure to keep workstations clean before and after the event.</li>
      </ul>

      {/* Collaboration */}
      <div className="mt-5 p-4 bg-light rounded border"   data-aos="flip-right">
        <h4 className="fw-bold mb-2"   data-aos="flip-right">Event/Workshop Collaboration</h4>
        <p>
          Would you like to collaborate on an event or a workshop with us?  
          If yes, then kindly write to us at{" "}
          <a href="mailto:hello@artto.in" className="text-decoration-none fw-semibold">
            hello@doodleartzo.in
          </a>{" "}
          with all the particulars.  
          Our events team shall contact you shortly.
        </p>
      </div>
    </div>
  

        
      </div>
    </section>
 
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
          
        