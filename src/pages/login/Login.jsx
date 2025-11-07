import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { FaUser, FaLock, FaEnvelope, FaUserPlus } from "react-icons/fa";
import "./Login.css";
import MyNavbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const toggleForm = () => setIsLogin(!isLogin);
  window.scrollTo(0, 0);

  return (
    <div>
      <MyNavbar />
        <div className="login-wrapper d-flex align-items-center justify-content-center">
          <Container>
            <Row className="justify-content-center">
              <Col md={5}>
                <Card className="login-card p-4 shadow-lg border-0">
                  <div className="text-center mb-4">
                    <h3 className="fw-bold">{isLogin ? "ورود به حساب" : "ایجاد حساب جدید"}</h3>
                    <p className="text-muted small">
                      {isLogin ? "به گام خوش آمدید 👟" : "به جمع کتونی‌بازها بپیوندید!"}
                    </p>
                  </div>

                  <Form dir="rtl" className="text-end">
                    {!isLogin && (
                      <Form.Group className="mb-3">
                        <Form.Label className="form-label" >نام و نام خانوادگی</Form.Label>
                        <div className="input-group">
                          <span className="input-group-text bg-light">
                            <FaUserPlus />
                          </span>
                          <Form.Control type="text" placeholder="مثلاً امیر رضایی" />
                        </div>
                      </Form.Group>
                    )}

                    <Form.Group className="mb-3">
                      <Form.Label>ایمیل</Form.Label>
                      <div className="input-group">
                        <span className="input-group-text bg-light">
                          <FaEnvelope />
                        </span>
                        <Form.Control type="email" placeholder="ایمیل خود را وارد کنید" />
                      </div>
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>رمز عبور</Form.Label>
                      <div className="input-group">
                        <span className="input-group-text bg-light">
                          <FaLock />
                        </span>
                        <Form.Control type="password" placeholder="رمز عبور را وارد کنید" />
                      </div>
                    </Form.Group>

                    <Button className="w-100 fw-bold mt-3 login-btn">
                      {isLogin ? "ورود" : "ثبت‌نام"}
                    </Button>

                    <p className="text-center mt-3 mb-0">
                      {isLogin ? "حساب ندارید؟" : "از قبل حساب دارید؟"}{" "}
                      <span className="toggle-link" onClick={toggleForm}>
                        {isLogin ? "ثبت‌نام کنید" : "وارد شوید"}
                      </span>
                    </p>
                  </Form>
                </Card>
              </Col>
            </Row>
          </Container>
        </div>
      <Footer />
    </div>
  );
}

export default Login;
