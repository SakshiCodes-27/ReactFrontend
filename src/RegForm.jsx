
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { registerUser } from "./Store";

function RegistrationForm() {
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitted },
  } = useForm({ mode: "onSubmit" });

  const submitLogics = async (data) => {
    try {
      await dispatch(registerUser(data));
      alert("Registration Successful!");
    } catch (error) {
      alert("Registration Failed: " + (error.message || "Try again"));
    }
  };

  return (
    <div className="d-flex justify-content-center mt-5">
      <div
        className="card p-4 shadow"
        style={{ width: "420px", borderRadius: "12px" }}
      >
        <h3 className="text-center mb-4">Create Account</h3>

        <form onSubmit={handleSubmit(submitLogics)}>
          {/* NAME */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Full Name</label>
            <input
              className="form-control"
              placeholder="Enter full name"
              {...register("username", {
                required: "Name is required",
                minLength: { value: 3, message: "Name too short" },
              })}
            />
            {isSubmitted && errors.username && (
              <small className="text-danger">{errors.username.message}</small>
            )}
          </div>

          {/* EMAIL */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Email Address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter the E-mail"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email format",
                },
              })}
            />
            {isSubmitted && errors.email && (
              <small className="text-danger">{errors.email.message}</small>
            )}
          </div>

          {/* PASSWORD */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter the password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Must be at least 6 characters",
                },
              })}
            />
            {isSubmitted && errors.password && (
              <small className="text-danger">{errors.password.message}</small>
            )}
          </div>

          {/* PHONE */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Phone Number</label>
            <input
              className="form-control"
              placeholder="Enter the phone number"
              {...register("phone", {
                required: "Phone number is required",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Enter valid 10-digit number",
                },
              })}
            />
            {isSubmitted && errors.phone && (
              <small className="text-danger">{errors.phone.message}</small>
            )}
          </div>

          {/* ADDRESS */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Full Address</label>
            <textarea
              className="form-control"
              rows="3"
              placeholder="Enter your address"
              {...register("address", {
                required: "Address is required",
                minLength: { value: 5, message: "Address too short" },
              })}
            ></textarea>
            {isSubmitted && errors.address && (
              <small className="text-danger">{errors.address.message}</small>
            )}
          </div>

          {/* BUTTON */}
          <button className="btn btn-primary w-100 mt-2">Register</button>
        </form>
      </div>
    </div>
  );
}

export default RegistrationForm;
