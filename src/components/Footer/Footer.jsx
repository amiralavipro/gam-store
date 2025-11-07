import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";
import { FaFacebookF, FaTwitter, FaYoutube, FaLinkedinIn, FaPhoneAlt, FaInstagram, FaTelegramPlane } from "react-icons/fa";


function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-about">
          <h2 className="footer-logo">
            <span className="logo-icon"></span> فروشگاه گام
          </h2>
          <p className="footer-desc">
            مجموعه‌ای از بهترین کتونی‌های برندهای معتبر دنیا؛ برای کسانی که کیفیت، راحتی و ظاهر خاص را هم‌زمان می‌خواهند.
          </p>
          <p className="footer-phone">
            <FaPhoneAlt /> 09331764784
          </p>
        </div>

        <div className="footer-col">
          <h4>محصولات</h4>
          <ul>
            <li><Link to="/products" >تمام محصولات</Link></li>
            <li><a href="#">تخفیفی ها</a></li>
            <li><a href="#">پرفروش ترین ها</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>گام</h4>
          <ul>
            <li><Link to="/about">درباره ما</Link></li>
            <li><Link to="/contact">ارتباط با ما</Link></li>
            <li><Link to="/login">ورود یا ثبت نام</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>امکانات</h4>
          <ul>
            <li><a href="#">مشاوره تخصصی</a></li>
            <li><a href="#">اندازه گیری</a></li>
            <li><a href="#">خرید عمده</a></li>
          </ul>
        </div>

        <div className="footer-follow">
          <h4>ما را دنبال کنید در:</h4>
          <div className="social-icons">
            <a href="https://t.me/gamsneakers"><FaTelegramPlane /></a>
            <a href="https://instagram.com/gamfootwear"><FaInstagram /></a>
            <a href="#"><FaYoutube /></a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© کلیه حقوق و محتوای سایت متعلق به فروشگاه اینترنتی گام می‌باشد ۲۰۱۸ - ۲۰۲۵</p>
      </div>

    </footer>
  );
}

export default Footer;
