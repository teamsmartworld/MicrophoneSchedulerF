import React, { useState } from "react";
import { Button, Form, Container, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useGlobalContext } from "./context";
import { useAuth } from "../hooks/useAuth.js";
import { authService } from "../services/api.js";

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { bgColor } = useGlobalContext();
  const { userName } = useGlobalContext();
  const { registerTranslation } = useGlobalContext();
  const { passwordTranslation } = useGlobalContext();
  const { registerloginTranslation } = useGlobalContext();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    const credentials = {
      userName: event.currentTarget.elements.formUserName.value,
      password: event.currentTarget.elements.formPassword.value,
    };

    try {
      // First register the user
      await authService.register(credentials);

      // Then log them in immediately
      const response = await authService.login(credentials);
      login(
        response.data.jwtToken,
        response.data.userName,
        response.data.userRole
      );
      navigate("/");
    } catch (err) {
      if (err.response?.status === 492) {
        setError("User with the requested username already exists.");
      } else {
        setError("Registration failed. Please try again.");
      }
      console.error("Error registering user:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        backgroundColor: '#0A1C2E',
        width: "100vw",
        height: "100%",
        overflow: "hidden",
        paddingBottom: "120px",
      }}
    >
      <Container
        style={{ width: "50%", alignItems: "center", justifyContent: "center" }}
      >
        <h1 style={{ marginTop: "20px" }}>{registerTranslation}</h1>
        <br />
        <br />
        {error && <Alert variant="danger">{error}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="formUserName">
            <Form.Label>
              <b>{userName}</b>
            </Form.Label>
            <Form.Control type="text" placeholder="Enter username" />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formPassword">
            <Form.Label>
              <b>{passwordTranslation}</b>
            </Form.Label>
            <Form.Control type="password" placeholder="Enter password" />
          </Form.Group>
          <Button
            variant="primary"
            type="submit"
            className="extButton"
            disabled={loading}
          >
            {loading ? "Registering..." : registerloginTranslation}
          </Button>
        </Form>
      </Container>
    </div>
  );
};

export default Register;
