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
import { registerSchema } from "../validations/registerValidation";

interface RegisterForm {
  name: string;
  email: string;
  password: string;
}

function Register() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RegisterForm>();

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const onSubmit = async (
    data: RegisterForm
  ) => {
    const { error } =
      registerSchema.validate(
        data,
        {
          abortEarly: false,
        }
      );

    if (error) {
      error.details.forEach((err) => {
        toast.error(err.message);
      });

      return;
    }

    try {
      setLoading(true);

      await api.post(
        "/auth/register",
        data
      );

      toast.success(
        "Registration Successful"
      );

      reset();

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ||
          "Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      {/* LEFT SECTION */}

      <div className="auth-left">
        <div className="brand-content">
          <h1>Lead CRM</h1>

          <h4>
            Build Better Customer
            Relationships
          </h4>

          <p>
            Create, manage and track
            leads efficiently with a
            modern CRM platform
            designed for growing sales
            teams.
          </p>
        </div>
      </div>

      {/* RIGHT SECTION */}

      <div className="auth-right">
        <div className="auth-card">
          <h2>Create Account</h2>

          <p className="auth-subtitle">
            Register to get started
          </p>

          <Form
            onSubmit={handleSubmit(
              onSubmit
            )}
          >
            {/* NAME */}

            <Form.Group className="mb-3">
              <Form.Label>
                Full Name
              </Form.Label>

              <Form.Control
                type="text"
                placeholder="Enter Full Name"
                isInvalid={!!errors.name}
                {...register("name", {
                  required:
                    "Name is required",
                })}
              />

              <Form.Control.Feedback type="invalid">
                {errors.name?.message}
              </Form.Control.Feedback>
            </Form.Group>

            {/* EMAIL */}

            <Form.Group className="mb-3">
              <Form.Label>
                Email Address
              </Form.Label>

              <Form.Control
                type="email"
                placeholder="Enter Email"
                isInvalid={!!errors.email}
                {...register("email", {
                  required:
                    "Email is required",
                })}
              />

              <Form.Control.Feedback type="invalid">
                {errors.email?.message}
              </Form.Control.Feedback>
            </Form.Group>

            {/* PASSWORD */}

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
                  placeholder="Enter Password"
                  isInvalid={
                    !!errors.password
                  }
                  {...register(
                    "password",
                    {
                      required:
                        "Password is required",
                      minLength: {
                        value: 6,
                        message:
                          "Password must be at least 6 characters",
                      },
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

            {/* SUBMIT BUTTON */}

            <Button
              type="submit"
              className="auth-btn"
              disabled={loading}
            >
              {loading
                ? "Creating Account..."
                : "Register"}
            </Button>
          </Form>

          {/* FOOTER */}

          <div className="auth-footer">
            Already have an account?

            <Link to="/login">
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;