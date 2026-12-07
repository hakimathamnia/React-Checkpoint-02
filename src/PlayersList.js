import React from 'react';
import { Row, Col } from 'react-bootstrap';
import Player from './Player';
import players from './players';

const PlayersList = () => {
  return (
    <Row className="g-4">
      {players.map((player) => (
        <Col key={player.name} xs={12} sm={6} lg={3}>
          {/* spread operator: passes every attribute as a prop */}
          <Player {...player} />
        </Col>
      ))}
    </Row>
  );
};

export default PlayersList;
