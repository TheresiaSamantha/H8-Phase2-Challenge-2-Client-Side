import Navbar from "../components/Navbar";
import { phase2Api } from "../helpers/http-client";
import { Navigate, useNavigate } from "react-router";
import { useState } from "react";

import Alert from "../helpers/Alert";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("budi.santoso@example.com");
  const [password, setPassword] = useState("budi123");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await phase2Api.post("login", {
        email,
        password,
      });
      localStorage.setItem("access_token", response.data.access_token);
      navigate("/cuisines");
    } catch (error) {
      const dataErr = error.response.data.message;
      console.log("🚀 ~ handleLogin ~ error:", dataErr);
      // <Alert />;
      Alert(dataErr);
    }
  };

  if (localStorage.getItem("access_token")) {
    return <Navigate to="/cuisines" />;
  }

  return (
    <>
      <Navbar />
      {/* Login Section */}
      <section className="container" id="login-section">
        <div className="row">
          <div className="col-12 text-center">
            <h1 className="mb-3 mt-5">Login Options</h1>
            <span>
              Log in and autocomplete your order with your personal data, or
              sign up to enjoy all the benefits of an Cozy Dish account.
            </span>
          </div>
          <div className="col-12 col-lg-8 offset-lg-2 my-5">
            <div className="row">
              <div className="col-12 col-md-6 border-end p-5 text-left">
                <img
                  src="https://theasiacollective.com/wp-content/uploads/2022/10/instasave-2-1.jpg"
                  width="350px"
                  alt="sofa"
                />
              </div>
              <div className="col-12 col-md-6 p-5 text-left">
                <div className="form-signin m-auto">
                  <form onSubmit={handleLogin}>
                    <h1 className="h3 mb-3 display-1">
                      Log in to your account
                    </h1>
                    <span>
                      Log in on your profile to autocomplete your purchase order
                      with your personal data.
                    </span>
                    <div className="mb-3 mt-3">
                      <div className="d-flex justify-content-between">
                        <label htmlFor="login-email">Email</label>
                        <label className="text-danger text-end fw-bold">
                          *
                        </label>
                      </div>
                      <input
                        type="email"
                        className="form-control"
                        id="login-email"
                        placeholder="Enter email address ..."
                        autoComplete="off"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div className="mb-4">
                      <div className="d-flex justify-content-between">
                        <label htmlFor="login-password">Password</label>
                        <label className="text-danger text-end fw-bold">
                          *
                        </label>
                      </div>
                      <input
                        type="password"
                        className="form-control"
                        id="login-password"
                        placeholder="Enter your password ..."
                        autoComplete="off"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>
                    <button
                      className="btn btn-lg btn-primary rounded-pill w-100 p-2"
                      type="submit"
                    >
                      Log In
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End Login Section */}
    </>
  );
}
