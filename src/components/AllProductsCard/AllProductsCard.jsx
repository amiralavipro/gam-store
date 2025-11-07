import React, { useState } from "react";
import { Card } from "react-bootstrap";
import './AllProductsCArd.css'

function AllProductCard({ product }) {
  const [showModal, setShowModal] = useState(false);

  const handleOpen = () => setShowModal(true);
  const handleClose = () => setShowModal(false);

  return (
    <>
      <Card className="h-100 shadow-sm all-product-card">
        <Card.Img
          variant="top"
          src={product.img}
          alt={product.model}
          style={{ objectFit: "cover", height: "220px", cursor: "pointer" }}
          onClick={handleOpen}
        />
        <Card.Body>
          <Card.Title className="fw-bold text-end">{product.brand}</Card.Title>
          <Card.Text className="text-end">{product.model}</Card.Text>
          <Card.Text className="text-muted">{product.price} تومان</Card.Text>
        </Card.Body>
      </Card>

      {showModal && (
        <div className="custom-modal-overlay" onClick={handleClose}>
          <div className="custom-modal-content" onClick={e => e.stopPropagation()}>
            <img src={product.img} alt={product.model} className="modal-image"/>
          </div>
        </div>
      )}
    </>
  );
}

export default AllProductCard;
