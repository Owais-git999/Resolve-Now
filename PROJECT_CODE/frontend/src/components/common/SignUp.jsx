import axios from 'axios';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Dropdown from 'react-bootstrap/Dropdown';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import Footer from './FooterC';

const SignUp = () => {
  const [title, setTitle] = useState("Select User");
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    userType: ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleTitle = (select) => {
    setTitle(select);
    setUser({ ...user, userType: select });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const updatedUser = { ...user, userType: title };

    axios.post("http://localhost:8000/SignUp", updatedUser)
      .then((res) => {
        alert("Registration Successful");
      })
      .catch((err) => console.log(err));

    setUser({
      name: "",
      email: "",
      password: "",
      phone: "",
      userType: ""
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

      {/* SignUp Form */}
      <section className="signup-section">
        <div className="signup-card">
          <h2 className="fw-bold mb-3 text-center">Create an Account</h2>
          <p className="text-center text-muted mb-4">
            Fill in your details to register
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-group mb-3">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                value={user.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group mb-3">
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

            <div className="form-group mb-3">
              <label>Password</label>
              <input
                type="password"
                name="password"
                className="form-control"
                value={user.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group mb-3">
              <label>Phone Number</label>
              <input
                type="text"
                name="phone"
                className="form-control"
                value={user.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group mb-4">
              <label className="mb-2">Select User Type</label>
              <Dropdown>
                <Dropdown.Toggle className="w-100 custom-dropdown">
                  {title}
                </Dropdown.Toggle>

                <Dropdown.Menu className="w-100">
                  <Dropdown.Item onClick={() => handleTitle("Ordinary")}>Ordinary</Dropdown.Item>
                  <Dropdown.Item onClick={() => handleTitle("Admin")}>Admin</Dropdown.Item>
                  <Dropdown.Item onClick={() => handleTitle("Agent")}>Agent</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>

            <button className="btn btn-primary w-100 py-2" type="submit">
              Register
            </button>
          </form>

          <p className="text-center mt-3">
            Already have an account?{" "}
            <Link to="/Login" className="text-primary">
              Login
            </Link>
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default SignUp;
