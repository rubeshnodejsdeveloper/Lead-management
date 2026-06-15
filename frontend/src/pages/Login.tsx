import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Form,
  Button,
  InputGroup,
} from "react-bootstrap";
import {
  Link,
  useNavigate,
} from "react-router-dom";
import {
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import { toast } from "react-toastify";

import api from "../api/axios";
import { loginSchema } from "../validations/loginValidation";

interface LoginForm {
  email: string;
  password: string;
}

function Login() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>();

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const onSubmit = async (
    data: LoginForm
  ) => {
    const { error } =
      loginSchema.validate(data, {
        abortEarly: false,
      });

    if (error) {
      error.details.forEach((err) => {
        toast.error(err.message);
      });

      return;
    }

    try {
      setLoading(true);

      const response =
        await api.post(
          "/auth/login",
          data
        );

      localStorage.setItem(
        "token",
        response.data.token
      );

      toast.success(
        "Login Successful"
      );

      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ||
          "Invalid Credentials"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="brand-content">
          <h1>Lead CRM</h1>

          <h4>
            Manage Sales Leads Smarter
          </h4>

          <p>
            Track prospects,
            monitor conversions,
            and grow revenue.
          </p>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-card">
          <h2>Welcome Back</h2>

          <p className="auth-subtitle">
            Login to continue
          </p>

          <Form
            onSubmit={handleSubmit(
              onSubmit
            )}
          >
            <Form.Group className="mb-3">
              <Form.Label>
                Email
              </Form.Label>

              <Form.Control
                type="email"
                placeholder="Enter Email"
                isInvalid={
                  !!errors.email
                }
                {...register(
                  "email",
                  {
                    required:
                      "Email is required",
                  }
                )}
              />

              <Form.Control.Feedback type="invalid">
                {errors.email?.message}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>
                Password
              </Form.Label>

              <InputGroup>
                <Form.Control
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Password"
                  isInvalid={
                    !!errors.password
                  }
                  {...register(
                    "password",
                    {
                      required:
                        "Password is required",
                    }
                  )}
                />

                <InputGroup.Text
                  className="password-eye"
                  style={{
                    cursor: "pointer",
                  }}
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                >
                  {showPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </InputGroup.Text>
              </InputGroup>

              {errors.password && (
                <div className="text-danger mt-1">
                  {
                    errors.password
                      .message
                  }
                </div>
              )}
            </Form.Group>

            <Button
              type="submit"
              className="auth-btn"
              disabled={loading}
            >
              {loading
                ? "Logging In..."
                : "Login"}
            </Button>
          </Form>

          <div className="auth-footer">
            Don't have an account?

            <Link to="/register">
              Register
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;