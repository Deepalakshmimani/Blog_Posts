import React from 'react';
import { Container, Row } from 'react-bootstrap';
import PostCardComponent from './PostCardComponent';

function PostGridComponent() {
  // Sample data for our blog posts
  const posts = [
    { id: 1, title: `The Power of Hard Work and Determination`, description: `Success doesn’t come overnight.
It takes patience, effort, and perseverance.
Challenges will come, but giving up is never the answer.
Every small step counts and moves you closer to your goal.
Believe in yourself and stay consistent.
Hard work shapes your character and builds strength.
Determination is what turns dreams into reality.` },
    { id: 2, title: `Never Give Up`, description: `Life is full of challenges and obstacles.
Success comes to those who keep going, even when it’s tough.
Every effort, no matter how small, makes a difference.
Failures are lessons, not the end of the road.
Stay patient, stay focused, and trust the process.
Hard work combined with determination always pays off.
Keep pushing forward and never give up on your dreams.` },
    { id: 3, title: `Keep Moving Forward`, description:`The path to success is rarely easy.
Obstacles and setbacks are part of the journey.
What matters is to keep moving forward, one step at a time.
Every effort brings you closer to your goals.
Believe in yourself and stay consistent.
Hard work and determination will light your way.
No matter what, never stop striving for your dreams.`  }
  ];

  return (
    <Container>
      <Row>
        {/* We map over the data to create a card for each post */}
        {posts.map(post => (
          <PostCardComponent 
            key={post.id} 
            title={post.title} 
            description={post.description} 
          />
        ))}
      </Row>
    </Container>
  );
}

export default PostGridComponent;