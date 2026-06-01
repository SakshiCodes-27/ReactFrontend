import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { loginUser, registerUser } from "./Store";
import { useNavigate } from "react-router-dom";

const AuthForm = ({ closeModal }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      if (isLogin) {
        const result = await dispatch(loginUser(data));

        if (loginUser.fulfilled.match(result)) {

          // ✅ ADDED: store logged-in user in localStorage
          localStorage.setItem("user", JSON.stringify(result.payload.user));

          Swal.fire({
            icon: "success",
            title: `Welcome, ${result.payload.user.username}!`,
            timer: 1800,
            showConfirmButton: false,
          }).then(() => {
            closeModal?.();
            navigate("/");
          });
        } else {
          Swal.fire({
            icon: "error",
            title: "Login Failed",
            text: result.payload || "Invalid Email or Password",
          });
        }
      } else {
        const result = await dispatch(registerUser(data));

        if (registerUser.fulfilled.match(result)) {
          Swal.fire({
            icon: "success",
            title: "Registration Successful!",
            text: "You can now login.",
            confirmButtonColor: "#28a745",
          }).then(() => setIsLogin(true));
        } else {
          Swal.fire({
            icon: "error",
            title: "Registration Failed",
            text: result.payload || "Check all fields properly!",
          });
        }
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Operation Failed",
        text: err.message || "Something went wrong!",
      });
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        position: "relative",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: `url("/loginbg.jpg") no-repeat center center`,
        backgroundSize: "cover",
        padding: "20px",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backdropFilter: "blur(8px)",
          backgroundColor: "rgba(0, 0, 0, 0.3)",
          zIndex: 1,
        }}
      ></div>

      <div
        style={{
          width: "400px",
          background: "rgba(255, 255, 255, 0.9)",
          padding: "35px",
          borderRadius: "18px",
          boxShadow: "0 10px 35px rgba(0,0,0,0.15)",
          position: "relative",
          zIndex: 2,
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#333" }}>
          {isLogin ? "Login" : "Create Account"}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          {!isLogin && (
            <input
              className="form-control"
              placeholder="Full Name"
              {...register("username", { required: true, minLength: 3 })}
              style={{ padding: "12px", marginBottom: "10px", borderRadius: "8px" }}
            />
          )}

          <input
            type="email"
            className="form-control"
            placeholder="Email"
            {...register("email", { required: true })}
            style={{ padding: "12px", marginBottom: "10px", borderRadius: "8px" }}
          />

          <input
            type="password"
            className="form-control"
            placeholder="Password"
            {...register("password", { required: true, minLength: 6 })}
            style={{ padding: "12px", marginBottom: "10px", borderRadius: "8px" }}
          />

          {!isLogin && (
            <>
              <input
                className="form-control"
                placeholder="Phone Number"
                {...register("phone", { required: true, pattern: /^[0-9]{10}$/ })}
                style={{ padding: "12px", marginBottom: "10px", borderRadius: "8px" }}
              />

              <textarea
                className="form-control"
                placeholder="Address"
                rows={3}
                {...register("address", { required: true })}
                style={{ padding: "12px", marginBottom: "10px", borderRadius: "8px" }}
              />
            </>
          )}

          <button
            type="submit"
            className="btn w-100 mt-2"
            style={{
              padding: "12px",
              fontWeight: "bold",
              borderRadius: "8px",
              background: isLogin ? "#007bff" : "#28a745",
              color: "#fff",
            }}
          >
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

        <p
          style={{
            textAlign: "center",
            marginTop: "15px",
            cursor: "pointer",
            color: "#007bff",
          }}
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin
            ? "Don't have an account? Register"
            : "Already have an account? Login"}
        </p>
      </div>
    </div>
  );
};

export default AuthForm;