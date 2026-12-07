import React from 'react';
import { Container } from 'react-bootstrap';
import PlayersList from './PlayersList';

function App() {
  return (
    <div
      className="App"
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)',
        padding: '40px 0',
      }}
    >
      <Container>
        <h1 className="text-center mb-2" style={{ color: '#f5d76e', fontWeight: 800 }}>
          FIFA Player Cards
        </h1>
        <p className="text-center mb-5" style={{ color: '#cfd8dc' }}>
          My favourite players, built with React and React-Bootstrap
        </p>
        <PlayersList />
      </Container>
    </div>
  );
}

export default App;
