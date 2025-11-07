import React, { useState } from 'react';
import MyNavbar from '../../components/Navbar/Navbar';
import "./home.css"

import jordan1Img from "../../assets/Images/jordan-1.jpg"
import adidasCampusImg from "../../assets/Images/adidas-campus.jpg"
import jordantravvisImg from "../../assets/Images/jordan-travvis.jpg"
import nb2002Img from "../../assets/Images/nb-2002.jpg"
import cactusjackFragmentImg from "../../assets/Images/carousel/cactusjack-fragment.jpg"
import nb9060Img from "../../assets/Images/carousel/nb-9060.jpg"
import cactusjackJumpmanImg from "../../assets/Images/carousel/cactusjack-jumpman.jpg"
import bapeMarvelImg from "../../assets/Images/carousel/bape-marvel.jpg"
import vansKnuschoolImg from "../../assets/Images/carousel/vans-knuschool.jpg"

import nikeLogo from "../../assets/Images/productCard/Nike-Logo.png"
import adidasLogo from "../../assets/Images/productCard/Adidas-Logo.png"
import newbalanceLogo from "../../assets/Images/productCard/New-Balance-Logo.png"
import pumaLogo from "../../assets/Images/productCard/Puma-Logo.png"
import airjordanLogo from "../../assets/Images/productCard/Air-Jordan-Logo.png"
import asicsLogo from "../../assets/Images/productCard/Asics-Logo.png"
import balenciagaLogo from "../../assets/Images/productCard/Balenciaga-Logo.png"
import converseLogo from "../../assets/Images/productCard/Converse-Logo.png"
import filaLogo from "../../assets/Images/productCard/Fila-Logo.png"
import gucciLogo from "../../assets/Images/productCard/Gucci-Logo.png"
import offwhiteLogo from "../../assets/Images/productCard/Off-White-Logo.png"
import reebokLogo from "../../assets/Images/productCard/Reebok-Logo.png"
import skechersLogo from "../../assets/Images/productCard/Skechers-Logo.png"
import underarmourLogo from "../../assets/Images/productCard/Under-Armour-Logo.png"
import vansLogo from "../../assets/Images/productCard/vans-Logo.png"
import yeezyLogo from "../../assets/Images/productCard/Yeezy-Logo.png"

import { Container, Col, Row } from 'react-bootstrap';
import Carousel from 'react-bootstrap/Carousel';
import ProductCard from '../../components/ProductCard/ProductCard';
import OffSale from '../../components/OffSale/OffSale';
import Footer from '../../components/Footer/Footer';

function Home() {

  const[products, setProducts] = useState([
    {
      id: 1,
      title: 'Nike',
      desc: 'طراحی برای برنده‌ها',
      img: nikeLogo
    },
    {
      id: 2,
      title: 'Adidas',
      desc: 'استایل کلاسیک، حس مدرن',
      img: adidasLogo
    },
    {
      id: 3,
      title: 'Newbalance',
      desc: 'راحتی واقعی در هر گام',
      img: newbalanceLogo
    },
    {
      id: 4,
      title: 'Puma',
      desc: 'سریع‌تر از همیشه',
      img: pumaLogo
    },
    {
      id: 5,
      title: 'Jordan',
      desc: 'هر قدم، پرواز به سبک Jordan',
      img: airjordanLogo
    },
    /*{
      id: 6,
      title: 'Asics',
      desc: 'حرکت هوشمند با آسیکس',
      img: asicsLogo
    },*/
    {
      id: 7,
      title: 'Balenciaga',
      desc: 'لوکس، جسور، متفاوت',
      img: balenciagaLogo
    },
    {
      id: 8,
      title: 'Converse',
      desc: 'نماد استایل خیابونی',
      img: converseLogo
    },
    /*{
      id: 9,
      title: 'Fila',
      desc: 'sneaker models',
      img: filaLogo
    },
    {
      id: 10,
      title: 'Gucci',
      desc: 'خاص باش، به سبک Gucci',
      img: gucciLogo
    },*/
    {
      id: 11,
      title: 'OffWhite',
      desc: 'خیابون با امضای لوکس',
      img: offwhiteLogo
    },
    /*{
      id: 12,
      title: 'Reebok',
      desc: 'حرکت، قدرت، ریباک',
      img: reebokLogo
    },
    {
      id: 13,
      title: 'Skechers',
      desc: 'راحتی، سبک زندگی',
      img: skechersLogo
    },
    {
      id: 14,
      title: 'Under Armour',
      desc: 'عملکرد در اوج قدرت',
      img: underarmourLogo
    },*/
    {
      id: 15,
      title: 'Vans',
      desc: 'زندگی به سبک Vans',
      img: vansLogo
    },
    {
      id: 16,
      title: 'Yeezy',
      desc: 'ساده، آینده‌گرا، Yeezy',
      img: yeezyLogo
    },
  ]);

  return(
    <div>
      <MyNavbar />
      <Container className='main'>

        <Row className='main-row' >
          <Col className="main-right">
            <h1 className='main-title' >فروشگاه گام</h1>
            <p className='main-desc' >با هر گام متفاوت باش</p>
          </Col>

          <Col className="main-left">
            <img className='main-image image-fluid' src={jordan1Img} alt="" />
            <img className='main-image image-fluid' src={adidasCampusImg} alt="" />
            <img className='main-image image-fluid' src={jordantravvisImg} alt="" />
            <img className='main-image image-fluid' src={nb2002Img} alt="" />
          </Col>
        </Row>

      </Container>

      <Container className='buy' >
        <Row>
          <Col className='buy-right' >
            <h1>نحوه خرید از گام</h1>
            <h4><span>1_ </span>در ابتدا از لیست محصولات سایت محصول مورد نظرتون را انتخاب میکنید</h4>
            <h4><span>2_ </span>به آیدی فروش تلگرام @gamorder پیام ارسال میکنین</h4>
            <h4><span>3_ </span>فرم خرید را با دقت مطالعه کنین و پر کنین</h4>
            <h4><span>4_ </span>رسید واریز مبلغ را ارسال کنین</h4>

            <h2>نکات خرید</h2>
            <h5 className='points' >_حتما برای اطمینان در خصوص سایزبندی استعلام بگیرین و سپس مبلغ واریز کنین</h5>
            <h5 className='points' >_ارسال از طریق شرکت تیپاکس صورت میگیره و 7 الی 10 روز کاری زمانبر هست</h5>
            <h5 className='points' >_هزینه ارسال با مشتری هست و درب منطل پرداخت بایستی صورت بگیره</h5>
          </Col>

          <Col className='buy-left' >
            <div className="carousel-wrapper">
              <Carousel className='carousel' >
                <Carousel.Item>
                  <img src={cactusjackFragmentImg} className='carousel-img' alt="" />
                <Carousel.Caption>
                  <h3>Nike</h3>
                  <p>Cactusjack Fragment High</p>
                </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                  <img src={cactusjackJumpmanImg} className='carousel-img' alt="" />
                  <Carousel.Caption>
                    <h3>Nike</h3>
                    <p>Cactusjack Jumpman</p>
                  </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                  <img src={nb9060Img} className='carousel-img' alt="" />
                  <Carousel.Caption>
                    <h3>NewBalance</h3>
                    <p>9060</p>
                  </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                  <img src={vansKnuschoolImg} className='carousel-img' alt="" />
                  <Carousel.Caption>
                    <h3>Vans</h3>
                    <p>Knuschool</p>
                  </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                  <img src={bapeMarvelImg} className='carousel-img' alt="" />
                  <Carousel.Caption>
                    <h3>Bape</h3>
                    <p>Marvel</p>
                  </Carousel.Caption>
                </Carousel.Item>
              </Carousel>
            </div>
          </Col>
        </Row>
        
      </Container>

      <div className="section-title">
        <h2>محصولات</h2>
      </div>

      <Container>
        <Row>
          {products.map( product => (
            <Col key={products.id} >
              <ProductCard {...product} />
            </Col>
          ))} 
        </Row>
      </Container>

      <div className="section-title">
        <h2>فروش ویژه</h2>
      </div>

      <Container>
        <Row>
          <OffSale />
        </Row>
      </Container>

      <Footer />

    </div>
  )
}

export default Home