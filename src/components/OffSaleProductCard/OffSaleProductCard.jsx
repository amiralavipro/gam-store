import React from "react";
import "./OffSaleProductCard.css"
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';

import buyIcon from "../../assets/Icons/grocery-store.png"

function OffSaleProductCard({title, img, desc, price, off}) {
  return (
    <Card className="card" style={{ width: '15rem' }}>
      <Card.Img variant="top" src={img} />
      <Card.Body>
        <Card.Title className="title" >{title}</Card.Title>
        <Card.Text id="description" >
          {desc}
        </Card.Text>
      </Card.Body>
      <ListGroup className="list-group-flush">
        <ListGroup.Item> <span className="mainPrice" >{price}</span> تومان </ListGroup.Item>
        <ListGroup.Item> {off} تومان </ListGroup.Item>
      </ListGroup>
      <Card.Body>
        <Card.Link href="#" className="cardLink" >
          <img src={buyIcon} alt="" />
        </Card.Link>
      </Card.Body>
    </Card>
  );
}

export default OffSaleProductCard;