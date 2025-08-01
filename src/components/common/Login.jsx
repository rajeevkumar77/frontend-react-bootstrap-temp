import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { authenticateUser } from "../../redux/reducers/authSlice";
import { Link } from "react-router-dom";

const loginSchema = Yup.object().shape({
  username: Yup.string().required("Username is required"),
  password: Yup.string().required("Password is required"),
});

function Login({ role, registerLink }) {
  const dispatch = useDispatch();
  const auth = useSelector((state) => state?.auth);

  const handleSubmit = (values) => {
    dispatch(
      authenticateUser({
        endpoint: role === "admin" ? "/api/admin/login" : "/auth/login",
        data: values,
      })
    );
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <div className="card p-4 shadow" style={{ maxWidth: "400px", width: "100%" }}>
        <h2 className="text-center fw-semibold mb-4">
          <span className="text-capitalize">{role || "User"}</span> Login
        </h2>

        <Formik
          initialValues={{ username: "", password: "" }}
          validationSchema={loginSchema}
          onSubmit={handleSubmit}
        >
          {() => (
            <Form>
              {/* Username Field */}
              <div className="mb-3">
                <label htmlFor="username" className="form-label">
                  Username
                </label>
                <Field type="text" name="username" id="username" className="form-control" />
                <ErrorMessage name="username" component="div" className="text-danger small mt-1" />
              </div>

              {/* Password Field */}
              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <Field type="password" name="password" id="password" className="form-control" />
                <ErrorMessage name="password" component="div" className="text-danger small mt-1" />
              </div>

              {/* Register Link */}
              {registerLink && (
                <div className="text-center mb-3">
                  <Link to={registerLink} className="text-primary text-decoration-underline">
                    Don't have an account? Register
                  </Link>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={auth?.loading}
                className="btn btn-primary w-100"
              >
                {auth?.loading ? "Logging in..." : "Login"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}

export default Login;
