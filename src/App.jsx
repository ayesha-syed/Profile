import React from 'react';
import styled from 'styled-components';
import { UserProfile } from './components/UserProfile';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--spacing-20);
  font-family: var(--font-family);
`;

const Header = styled.header`
  margin-bottom: var(--spacing-40);
  text-align: center;
`;

const Title = styled.h1`
  font-size: var(--font-size-32);
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0 0 var(--spacing-8) 0;
`;

const Subtitle = styled.p`
  font-size: var(--font-size-16);
  color: var(--color-text-secondary);
  margin: 0;
`;

const Content = styled.main`
  padding: var(--spacing-20);
  background: var(--color-bg-secondary);
  border-radius: var(--border-radius);
  line-height: 1.6;
`;

function App() {
  return (
    <Container>
      <Header>
        <Title>Welcome</Title>
        <Subtitle>Clean boilerplate website</Subtitle>
      </Header>
      
      <Content>
        <p>This is a simple skeleton website with no accessibility violations.</p>
        <UserProfile />
      </Content>
    </Container>
  );
}

export default App;
