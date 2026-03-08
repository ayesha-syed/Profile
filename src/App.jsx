import React, { useState } from 'react';
import styled from 'styled-components';
import { Trash2 } from 'lucide-react';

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

const ProfileContainer = styled.div`
  padding: var(--spacing-20);
  background: white;
  border-radius: var(--border-radius);
  border: 1px solid #ddd;
  max-width: 400px;
  margin-top: var(--spacing-40);
`;

const ProfileImage = styled.img`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  margin-bottom: var(--spacing-20);
`;

const ProfileName = styled.h2`
  font-size: var(--font-size-20);
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0 0 var(--spacing-8) 0;
`;

const ProfileEmail = styled.p`
  font-size: var(--font-size-14);
  color: #0066FF;
  margin: 0 0 var(--spacing-20) 0;
`;

const FormGroup = styled.div`
  margin-bottom: var(--spacing-20);
`;

const FormInput = styled.input`
  width: 100%;
  padding: var(--spacing-8);
  border: 1px solid #ddd;
  border-radius: var(--border-radius);
  font-size: var(--font-size-14);
  outline: none;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: var(--spacing-8);
  margin-top: var(--spacing-20);
`;

const SaveButton = styled.button`
  flex: 1;
  padding: var(--spacing-8);
  background: #0033CC;
  color: white;
  border: none;
  border-radius: var(--border-radius);
  cursor: pointer;
  font-size: var(--font-size-14);
  outline: none;
`;

const DeleteButton = styled.button`
  width: 40px;
  height: 40px;
  padding: 0;
  border: 1px solid #ddd;
  background: white;
  cursor: pointer;
  border-radius: var(--border-radius);
  outline: none;
`;

function App() {
  const [name, setName] = useState('John Smith');
  const [email, setEmail] = useState('john@example.com');

  return (
    <Container>
      <Header>
        <Title>Welcome</Title>
        <Subtitle>Clean boilerplate website</Subtitle>
      </Header>
      
      <Content>
        <p>This is a simple skeleton website with no accessibility violations.</p>

        <ProfileContainer>
          <ProfileImage src="https://via.placeholder.com/80?text=User" />

          <ProfileName>{name}</ProfileName>

          <ProfileEmail>{email}</ProfileEmail>

          <FormGroup>
            <FormInput 
              type="text" 
              placeholder="Enter name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </FormGroup>

          <FormGroup>
            <FormInput 
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </FormGroup>

          <ActionButtons>
            <SaveButton>Save</SaveButton>

            <DeleteButton>
              <Trash2 size={20} />
            </DeleteButton>
          </ActionButtons>
        </ProfileContainer>
      </Content>
    </Container>
  );
}

export default App;
