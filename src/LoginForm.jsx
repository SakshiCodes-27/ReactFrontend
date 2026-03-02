import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { loginUser } from "./Store";

function LoginForm() {
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "onSubmit" });

  const submitLogics = async (data) => {
    try {
      // Dispatch loginUser and wait for the result
      const resultAction = await dispatch(loginUser(data));

      if (loginUser.fulfilled.match(resultAction)) {
        //  Login successful
        alert(resultAction.payload.message || "Login Successful");
      } else {
        //  Login failed
        alert(resultAction.payload || "Login Failed");
      }
    } catch (err) {
      alert("Login Failed");
    }
  };

  return (
    <div className="d-flex justify-content-center mt-5">
      <div className="card p-4 shadow" style={{ width: "400px", borderRadius: "12px" }}>
        <h3 className="text-center mb-4">Login</h3>

        <form onSubmit={handleSubmit(submitLogics)}>
          {/* EMAIL */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Email Address</label>
            <input
              type="email"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email format",
                },
              })}
            />
            {errors.email && <small className="text-danger">{errors.email.message}</small>}
          </div>

          {/* PASSWORD */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className={`form-control ${errors.password ? "is-invalid" : ""}`}
              placeholder="Enter your password"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Password must be at least 6 characters" },
              })}
            />
            {errors.password && <small className="text-danger">{errors.password.message}</small>}
          </div>

          {/* BUTTON */}
          <button type="submit" className="btn btn-primary w-100 mt-2">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;
