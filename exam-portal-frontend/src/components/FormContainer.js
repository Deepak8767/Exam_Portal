import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import './FormContainer.css'

const FormContainer = ({ children }) => {
  return (
    <div className='form-container'>
      <Container>
        <Row className='justify-content-md-center'>
          <Col xs={12} md={6}>
            {children}
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default FormContainer