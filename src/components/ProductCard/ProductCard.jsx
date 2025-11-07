import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import React from 'react';
import "./ProductCard.css"
import { useNavigate } from 'react-router-dom';

import buyIcon from "../../assets/Icons/grocery-store.png"

function ProductCard({title, img, desc}) {

  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/products', { state: { selectedBrand: title } });
  };

  return (
    <Card className='cards' style={{ width: '15rem' }} >
      <Card.Img className='img' variant="top" src={img} />
      <Card.Body>
        <Card.Title className='title' style={{color : '#d9bc04'}} >{title}</Card.Title>
        <Card.Text className='desc' >
          {desc}
        </Card.Text>
        <Button className='btn' style={{backgroundColor : '#fe4229ff'}} onClick={handleClick}>
          <img src={buyIcon} alt="" />
        </Button>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;