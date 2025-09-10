import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import CustomInputField from "../../common/CustomInputField";
import CustomButton from "../../common/CustomButton";

function ForgotForm() {
  const { loading: authLoading } = useSelector((state) => state.auth);
  const savedInfo = localStorage.getItem("savedInfo")
    ? JSON.parse(localStorage.getItem("savedInfo"))
    : "";
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [Email, setEmail] = useState(savedInfo.Email ?? "");
  const [error, setError] = useState("");

  const handleOnChange = (event) => {
    const { value } = event.target;
    setEmail(value);
    setError("");
  };

  const handleOnSubmit = (e) => {
    e.preventDefault();

    if (!Email.includes("@")) {
      toast.error(t("validEmailError"));
      return;
    }

    const body = {
      Email,
    };

    dispatch(forgotPassword(body, navigate));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Forgot your password?
        </h1>
        <p className="text-gray-500"></p>
      </div>

      <div className="space-y-6 select-none">
        <CustomInputField
          leftIconName="Mail"
          label="Email"
          name="Email"
          value={Email}
          error={error}
          onChange={handleOnChange}
          placeholder="Enter your email"
        />

        <div>
          <Link
            to="/login"
            className="text-sm text-emerald-500 hover:underline"
          >
            Back to Login
          </Link>
        </div>

        <CustomButton
          title="Submit"
          loading={authLoading}
          disabled={authLoading}
          className="w-full py-3 px-4 bg-emerald-500 hover:bg-emerald-600 transition-colors"
          onClick={handleOnSubmit}
        />
      </div>
    </div>
  );
}

export default ForgotForm;
