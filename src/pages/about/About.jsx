import React from "react"
import MyNavbar from '../../components/Navbar/Navbar';
import "./About.css"
import aboutPic from "../../assets/Images/about.PNG"
import Footer from '../../components/Footer/Footer';

function About(){
  window.scrollTo(0, 0);
  return(
    <div>
      <MyNavbar />
      <section className="about-us container my-5">
        <h2 className="text-center fw-bold mb-4 blue">درباره گام</h2>
        <p className="desc text-center text-muted mb-5">
          گام، جاییه که هر قدم معنا داره. ما فقط کتونی نمی‌فروشیم، ما یه سبک زندگی می‌سازیم.
        </p>

        <div className="row align-items-center">
          <div className="col-md-6 mb-4 mb-md-0">
            <h4 className="fw-bold blue">ما کی هستیم؟</h4>
            <p>
              گام از دل خیابون شروع شد؛ جایی که استایل، آزادی و جسارت کنار هم معنا پیدا می‌کنن.
              ما یه تیم از جوونای عاشق کتونی هستیم که دنبال جدیدترین ترندهای خیابونی دنیاییم.
              هدفمون اینه که بهترین و خاص‌ترین کتونی‌ها رو با قیمت منصفانه به دستت برسونیم.
            </p>
            <h4 className="fw-bold mt-4 blue">ماموریت ما</h4>
            <p>
              ما معتقدیم هر گام باید با اعتماد و راحتی برداشته بشه.  
              برای همین روی اصالت، کیفیت و استایل محصولات‌مون وسواس داریم.
            </p>
          </div>

          <div className="col-md-6 text-center">
            <img
              src= {aboutPic}
              alt="GAM Street Sneakers"
              className="img-fluid rounded shadow"
            />
          </div>
        </div>

        <div className="mt-5 text-center">
          <h4 className="fw-bold mb-3 blue whyGam">چرا گام؟</h4>
          <div className="d-flex flex-wrap justify-content-center gap-4">
            <div>
              <i className="bi bi-truck fs-3"></i>
              <p>ارسال سریع و مطمئن</p>
            </div>
            <div>
              <i className="bi bi-shield-check fs-3"></i>
              <p>تضمین اصالت کالا</p>
            </div>
            <div>
              <i className="bi bi-emoji-smile fs-3"></i>
              <p>تجربه خرید خاص</p>
            </div>
            <div>
              <i className="bi bi-tag fs-3"></i>
              <p>قیمت منصفانه</p>
            </div>
          </div>

          <a href="/products" className="button btn btn-primary mt-4 px-4 py-2">
            مشاهده محصولات جدید
          </a>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default About