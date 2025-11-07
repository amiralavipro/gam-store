import React from "react"
import MyNavbar from '../../components/Navbar/Navbar';
import { Container, Row, Col } from "react-bootstrap";
import { FaInstagram, FaTelegram, FaWhatsapp, FaPhone, FaMapMarkerAlt, FaClock, FaEnvelope, FaYoutube } from "react-icons/fa";
import './Contact.css';
import Footer from '../../components/Footer/Footer';

function Contact(){
  window.scrollTo(0, 0);
  return(
    <div>
      <MyNavbar />
      <Container className="contact-page my-5">
        <h2 className="text-center mb-4">ارتباط با ما</h2>
        <Row className="justify-content-center">
          <Col md={6} className="contact-card p-4">
            <h5><FaPhone /> شماره تماس</h5>
            <p className="phoneNumber" >09331764784</p>

            <h5><FaMapMarkerAlt /> آدرس</h5>
            <p className="address" >قشم، درگهان، پاساژ اطلس، پلاک 319</p>

            <div className="map-container my-3">
              <iframe
              title="GAM Store Location"
              src="https://www.google.com/maps?q=قشم،%20درگهان،%20پاساژ%20اطلس&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>


            </div>

            <h5><FaClock /> ساعت کاری ثبت سفارش</h5>
            <p>شنبه تا پنج‌شنبه: 9 صبح تا 9 شب</p>
            <p className="shift" >جمعه: 10 صبح تا 6 عصر</p>

            <h5><FaEnvelope /> پست الکترونیک</h5>
            <p className="email" >aamirhossein358@gmail.com</p>

            <h5>📱 شبکه‌های اجتماعی</h5>
            <p className="social-links">
              <a href="https://instagram.com/gamfootwear" target="_blank" rel="noreferrer"><FaInstagram size={30} /></a>
              <a href="https://t.me/gamsneakers" target="_blank" rel="noreferrer"><FaTelegram size={30} /></a>
              <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer"><FaYoutube size={30} /></a>
            </p>
          </Col>
        </Row>
      </Container>

      <Footer />
    </div>
  )
}

export default Contact;
