import MyNavbar from '../../components/Navbar/Navbar';
import React, { useState, useEffect } from "react";
import { Container, Row, Col, ListGroup } from "react-bootstrap";
import allProductsData from '../../components/AllProductsData/AllProductsData';
import './Products.css'
import AllProductCard from '../../components/AllProductsCard/AllProductsCard';
import Footer from '../../components/Footer/Footer';
import { useLocation } from 'react-router-dom';

function Products() {

  const location = useLocation();
  const initialBrand = location.state?.selectedBrand || "تمام محصولات";
  const [selectedBrand, setSelectedBrand] = useState(initialBrand);


  const brands = ["تمام محصولات", "Nike", "Adidas", "Puma", "Newbalance", "Converse", "Jordan", "Balenciaga", "Vans", "Yeezy", "OffWhite", "Bape"];

  const filteredProducts =
    selectedBrand === "تمام محصولات"
      ? allProductsData
      : allProductsData.filter((p) => p.brand === selectedBrand);

  useEffect(() => {
    if (location.state?.selectedBrand) {
      setSelectedBrand(location.state.selectedBrand);
    }
    window.scrollTo(0, 0);
  }, [location.state]);

      console.log(allProductsData);

  return (

    <div>
    <MyNavbar />

    <Container fluid className="py-4">
      <Row>
        <Col xs={12} md={3} className="mb-4 sticky-sidebar">
          <h5 className="mb-3 fw-bold text-center text-md-start">برندها</h5>
          <ListGroup>
            {brands.map((brand) => (
              <ListGroup.Item
                key={brand}
                action
                active={selectedBrand === brand}
                onClick={() => setSelectedBrand(brand)}
                className="text-center text-md-start"
              >
                {brand}
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Col>

        <Col xs={12} md={9}>
          <Row className="g-4">
            {filteredProducts.map((product) => (
              <Col xs={6} sm={6} md={4} lg={3} key={product.id}>
                <AllProductCard product={product} />
              </Col>
            ))}
          </Row>
        </Col>
      </Row>
    </Container>

    <Footer />
    </div>
  );
}

export default Products;