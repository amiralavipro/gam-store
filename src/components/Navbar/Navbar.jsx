import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Offcanvas from 'react-bootstrap/Offcanvas';
import React from 'react';
import { NavLink } from 'react-router-dom';
import "./Navbar.css"

function MyNavbar(){

  const expand = 'md';

  return(
    <Navbar dir='ltr' sticky='top' style={{backgroundColor : '#ffffff'}} key={expand} expand={expand} className="navbar mb-3">
          <Container>
            <Navbar.Brand style={{fontSize: '25px'}} href="#">فروشگاه کتونی گام</Navbar.Brand>
            <Navbar.Toggle aria-controls={`offcanvasNavbar-expand-${expand}`} />
            <Navbar.Offcanvas
              id={`offcanvasNavbar-expand-${expand}`}
              aria-labelledby={`offcanvasNavbarLabel-expand-${expand}`}
              placement="start"
            >
              <Offcanvas.Header closeButton>
                <Offcanvas.Title id={`offcanvasNavbarLabel-expand-${expand}`}>
                  Offcanvas
                </Offcanvas.Title>
              </Offcanvas.Header>
              <Offcanvas.Body>
                <Nav className="justify-content-end flex-grow-1 pe-3">
                  <NavLink to="/login" className='nav-link' >ورود</NavLink>
                  <NavLink to="/contact" className='nav-link' >ارتباط با ما</NavLink>
                  <NavLink to="/about" className='nav-link' >درباره ما</NavLink>
                  <NavLink to="/products" className='nav-link' >محصولات</NavLink>
                  <NavLink to="/" className='nav-link' >گام</NavLink>  
                </Nav>
              </Offcanvas.Body>
            </Navbar.Offcanvas>
          </Container>
        </Navbar>
  )
}

export default MyNavbar