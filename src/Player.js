import React from 'react';
import { Card, ListGroup } from 'react-bootstrap';

// Inline styles
const styles = {
  card: {
    width: '100%',
    borderRadius: '18px',
    overflow: 'hidden',
    border: 'none',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.25)',
    background: 'linear-gradient(180deg, #fff8dc 0%, #f5d76e 100%)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 16px',
    background: '#1b1b2f',
    color: '#f5d76e',
    fontWeight: 'bold',
  },
  number: {
    fontSize: '1.6rem',
  },
  name: {
    textAlign: 'center',
    fontWeight: 800,
    textTransform: 'uppercase',
    color: '#1b1b2f',
    letterSpacing: '1px',
  },
  item: {
    display: 'flex',
    justifyContent: 'space-between',
    backgroundColor: 'transparent',
    borderColor: 'rgba(27, 27, 47, 0.15)',
  },
  label: {
    color: '#6b5b1e',
    fontWeight: 600,
  },
};

// Props are destructured with default values (default props)
const Player = ({
  name = 'Unknown Player',
  team = 'Free Agent',
  nationality = 'Unknown',
  jerseyNumber = 0,
  age = 'N/A',
  imageUrl = '/images/default-player.svg',
}) => {
  return (
    <Card style={styles.card}>
      <div style={styles.header}>
        <span style={styles.number}>#{jerseyNumber}</span>
        <span>{nationality}</span>
      </div>
      <Card.Img variant="top" src={imageUrl} alt={name} />
      <Card.Body>
        <Card.Title style={styles.name}>{name}</Card.Title>
      </Card.Body>
      <ListGroup variant="flush">
        <ListGroup.Item style={styles.item}>
          <span style={styles.label}>Team</span> {team}
        </ListGroup.Item>
        <ListGroup.Item style={styles.item}>
          <span style={styles.label}>Nationality</span> {nationality}
        </ListGroup.Item>
        <ListGroup.Item style={styles.item}>
          <span style={styles.label}>Jersey Number</span> {jerseyNumber}
        </ListGroup.Item>
        <ListGroup.Item style={styles.item}>
          <span style={styles.label}>Age</span> {age}
        </ListGroup.Item>
      </ListGroup>
    </Card>
  );
};

export default Player;
