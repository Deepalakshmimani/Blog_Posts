import React, { useState } from 'react'; 
import { Card, Button, Col } from 'react-bootstrap';

function PostCardComponent({ title, description }) {
  
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleIsExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <Col md={4} className="mb-4">
      <Card className="h-10">
        <Card.Body className="d-flex flex-column">
          <Card.Title>{title}</Card.Title>

          
          <Card.Text className={!isExpanded ? 'truncate-text' : ''}>
            {description}
          </Card.Text>

      
          <Button 
            variant="primary" 
            className="mt-auto" 
            onClick={toggleIsExpanded}
          >
            {isExpanded ? 'Read Less' : 'Read More'}
          </Button>

        </Card.Body>
      </Card>
    </Col>
  );
}

export default PostCardComponent;