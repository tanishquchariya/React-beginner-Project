import { useForm } from "react-hook-form";

const Login = () => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting, isDirty, isValid },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },

    mode: "onChange",
  });

  // watch() observes form field values and allows React to update the rendered UI when those values change.
  const emailValue = watch("email");
  const passwordValue = watch("password");

  // getValues() retrieves current form values without subscribing to changes or triggering re-renders.
  //   const email = getValues("email");

  
  const onSubmit = async () => {
    // Simulate a backend API request
    await new Promise((resolve) => {
      setTimeout(resolve, 2000);
    });

    // Show success message
    alert("Login form submitted successfully!");

    // Clear form fields
    reset();
  };
  return (
    <div className="register-container">
      <div className="register-card">
        <h1>Login</h1>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>

            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              autoComplete="email"
              {...register("email", {
                required: "Email is required",

                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address",
                },
              })}
            />

            {errors.email && (
              <p className="error-message">{errors.email.message}</p>
            )}
          </div>
          <p>Your email is {emailValue}</p>
          <div className="form-group">
            <label htmlFor="password">Password</label>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              {...register("password", {
                required: "Password is required",

                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters",
                },
              })}
            />

            {errors.password && (
              <p className="error-message">{errors.password.message}</p>
            )}
            <p
              style={{
                color: passwordValue.length >= 8 ? "green" : "gray",
                fontSize: "13px",
              }}
            >
              {passwordValue.length >= 8
                ? "Minimum password length reached ✓"
                : `${passwordValue.length} / 8 characters`}
            </p>
          </div>
          <button type="submit" className="register-btn">
            Login
          </button>
          <button
            type="button"
            className="register-btn"
            onClick={() => reset()}
          >
            Clear Form
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
