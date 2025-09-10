import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../../../services/operations/authAPI";
import CustomButton from "../../common/CustomButton";
import CustomInputField from "../../common/CustomInputField";
import Checkbox from "../../common/CheckBox";
import toast from "react-hot-toast";

function LoginForm() {
  const { loading: authLoading } = useSelector((state) => state.auth);
  const savedInfo = localStorage.getItem("savedInfo")
    ? JSON.parse(localStorage.getItem("savedInfo"))
    : "";
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    Email: savedInfo.Email ?? "",
    Password: savedInfo.Password ?? "",
    RememberMe: savedInfo.RememberMe ?? false,
  });
  const [errors, setErrors] = useState({});

  // const { loading: googleLoading, continueWithGoogle } = useGoogleAuth();

  const handleOnChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    let isValid = true;
    let errors = {};

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.Email) {
      errors.Email = "Email is required";
      isValid = false;
    } else if (!emailRegex.test(formData.Email)) {
      errors.Email = "Invalid Email";
      isValid = false;
    }
    if (!formData.Password) {
      errors.Password = "Password is required";
      isValid = false;
    }

    setErrors(errors);
    return isValid;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    dispatch(login(formData.Email, formData.Password, formData.RememberMe));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back!</h1>
        <p className="text-gray-500">Please sign in using your credentials.</p>
      </div>

      <div className="space-y-4">
        {/* Social Login Buttons */}
        <div className="w-full">
          <button
            // onClick={continueWithGoogle}
            // disabled={googleLoading}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-300 rounded-2xl hover:bg-gray-50 transition-colors"
          >
            <img
              src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%234285f4' d='M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z'/%3E%3Cpath fill='%2334a853' d='M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z'/%3E%3Cpath fill='%23fbbc05' d='M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z'/%3E%3Cpath fill='%23ea4335' d='M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z'/%3E%3C/svg%3E"
              alt="Google"
              className="size-5"
            />
            <span className="text-gray-700">Continue with Google</span>
          </button>
        </div>

        <div className="flex items-center">
          <div className="flex-1 h-px bg-gray-300"></div>
          <span className="px-4 text-gray-500 text-sm">or</span>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        {/* Login Form */}
        <div className="space-y-6 select-none">
          {[
            {
              leftIconName: "Mail",
              label: "Email",
              name: "Email",
              value: formData.Email,
              error: errors.Email,
              onChange: handleOnChange,
              placeholder: "Enter your email",
            },
            {
              leftIconName: "Lock",
              label: "Password",
              name: "Password",
              value: formData.Password,
              error: errors.Password,
              secureTextEntry: true,
              onChange: handleOnChange,
              placeholder: "Enter your password",
            },
          ].map((field) => (
            <CustomInputField key={field.name} {...field} />
          ))}

          <div className="flex items-center justify-between">
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={formData.RememberMe}
                onChange={(e) =>
                  setFormData({ ...formData, RememberMe: e.target.checked })
                }
                className="hidden"
              />
              <Checkbox checked={formData.RememberMe} />
              <span className="ml-2 text-sm text-gray-700">Remember me</span>
            </label>
            <Link
              to="/forgot-password"
              className="text-sm text-emerald-600 hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          <CustomButton
            title="Login"
            loading={authLoading}
            disabled={authLoading}
            className="w-full py-3 px-4"
            onClick={handleLogin}
          />

          <div className="text-center text-sm text-gray-600">
            Don't have an account?{" "}
            <Link to="/signup" className="text-emerald-600 hover:underline">
              Sign up
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginForm;
