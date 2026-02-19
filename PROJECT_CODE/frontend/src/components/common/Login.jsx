import axios from 'axios';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import Footer from './FooterC';

const Login = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:8000/Login", user)
      .then((res) => {
        alert("Login Successful");
        localStorage.setItem("user", JSON.stringify(res.data));

        const { userType } = res.data;

        switch (userType) {
          case "Admin":
            navigate("/AdminHome");
            break;
          case "Ordinary":
            navigate("/HomePage");
            break;
          case "Agent":
            navigate("/AgentHome");
            break;
          default:
            navigate("/Login");
        }
      })
      .catch((err) => {
        if (err.response && err.response.status === 401) {
          alert("Invalid Credentials");
        }
        navigate("/Login");
      });
  };

  return (
    <>
      {/* Navbar */}
      <Navbar bg="dark" variant="dark" expand="lg" className="shadow-sm py-3">
        <Container>
          <Navbar.Brand className="fw-bold fs-4">ResolveNow</Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link as={Link} to="/" className="px-3 text-light">Home</Nav.Link>
              <Nav.Link as={Link} to="/signup" className="px-3 text-light">SignUp</Nav.Link>
              <Nav.Link as={Link} to="/login" className="px-3 text-light">Login</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Login Form Section */}
      <section className="login-section">
        <div className="login-card">
          <h2 className="fw-bold mb-3 text-center">Login to Continue</h2>
          <p className="text-center text-muted mb-4">Enter your account credentials</p>

          <form onSubmit={handleSubmit}>
            <div className="form-group mb-4">
              <label>Email</label>
              <input 
                type="email"
                name="email"
                className="form-control"
                value={user.email}
                onChange={handleChange}
                required 
              />
            </div>

            <div className="form-group mb-4">
              <label>Password</label>
              <input 
                type="password"
                name="password"
                className="form-control"
                autoComplete="off"
                value={user.password}
                onChange={handleChange}
                required 
              />
            </div>

            <button className="btn btn-primary w-100 py-2 mt-2" type="submit">
              Login
            </button>
          </form>

          <p className="text-center mt-3">
            Don't have an account? <Link to="/SignUp" className="text-primary">SignUp</Link>
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Login;
