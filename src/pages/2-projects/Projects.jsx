import React, { useEffect, useState } from 'react'

import "./Projects.css"
import axios from 'axios'
import { Col, Container, Row } from 'reactstrap'

const Projects = () => {

  const [products, setProducts] = useState([])

  // ممكن تستخدم الطريقة دي
  // useEffect(() => {
  //   fetch("https://fakestoreapi.com/products")
  //   .then((response) => response.json())
  //   .then((data) => setProducts(data));

  // }, []);

  // او الطريقة دي 
  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then((response) => setProducts(response.data))
      .catch((error) => console.log(error));
  }, [])
  console.log(products);

  const [note, setNote] = useState(false)

  useEffect(() => {
    setNote(true)
    setTimeout(() => {
      setNote(false)
    }, 3000);
  }, [])

  return (
    <section className="projects-section">
      {
        note ? (
          <h1>Note: I made clothing cards, not projects, because I didn’t find any API for projects.</h1>
        ) : (
          <Container>
            <Row>
              {
                products.map((product) => (
                  <Col xl={2} md={4} sm={12} key={product.id} className="product-card mb-4">
                    <div className="product-img">
                      <img src={product.image} alt={product.title} />
                    </div>
                    <div className="product-info">
                      <h5>{product.title}</h5>
                      <p>{product.description}</p>
                      <div className="product-rating">
                        <span>{`${product.price}$`}</span>
                        <span>{product.rating?.rate || "⭐"}</span>
                      </div>
                    </div>
                  </Col>
                ))
              }
            </Row>
          </Container>
        )
      }
    </section>

  )
}

export default Projects