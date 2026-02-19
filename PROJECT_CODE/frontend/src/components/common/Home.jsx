import React from 'react';
import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';
import Image1 from '../../Images/Image1.png';
import { Link } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import Footer from './FooterC';
import Nav from 'react-bootstrap/Nav';

const Home = () => {
  return (
    <>
      {/* Navbar */}
      <Navbar bg="dark" variant="dark" expand="lg" className="shadow-sm py-3">
        <Container>
          <Navbar.Brand className="fw-bold fs-4">ResolveNow</Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link as={Link} to="/" className="px-3 text-light">
                Home
              </Nav.Link>
              <Nav.Link as={Link} to="/signup" className="px-3 text-light">
                SignUp
              </Nav.Link>
              <Nav.Link as={Link} to="/login" className="px-3 text-light">
                Login
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Hero Section */}
      <Container className="home-container d-flex align-items-center justify-content-between">
        <div className="left-side">
          <img src={Image1} alt="illustration" className="hero-image" />
        </div>

        <div className="right-side">
          <p className="hero-text">
            <span className="f-letter">Empower Your Team,</span><br />
            <span className="s-letter">Exceed Customer Expectations with</span> <br />
            <span className="t-letter">Smart Complaint Management</span><br />

            <Link to="/login">
              <Button className="mt-4 hero-button">
                Register Your Complaint
              </Button>
            </Link>
          </p>
        </div>
      </Container>

      <Footer />
    </>
  );
};

export default Home;
