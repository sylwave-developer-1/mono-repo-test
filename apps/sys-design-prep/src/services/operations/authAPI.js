import toast from "react-hot-toast";
import { setLoading, setToken } from "../../slices/authSlice";
import { setUser } from "../../slices/profileSlice";
import { apiConnector } from "../apiconnector";
import { authEndpoints } from "../apis";

const {
  SENDOTP_API,
  SIGNUP_API,
  LOGIN_API,
  RESETPASSTOKEN_API,
  RESETPASSWORD_API,
} = authEndpoints;

// LOGIN
export function login(Email, Password, RememberMe) {
  return async (dispatch) => {
    dispatch(setLoading(true));
    try {
      const response = await apiConnector("POST", LOGIN_API, {
        email: Email,
        password: Password,
      });

      if (!response?.status === 200) {
        throw new Error(response?.data?.message);
      }

      if (RememberMe) {
        localStorage.setItem(
          "savedInfo",
          JSON.stringify({ Email, Password, RememberMe })
        );
      } else {
        localStorage.removeItem("savedInfo");
      }

      // dispatch(setToken(response?.data?.AccessToken));
      // const userImage = response?.data?.user?.ProfileImageUrl
      //   ? await getBucketURL(response?.data?.user?.ProfileImageUrl)
      //   : `https://api.dicebear.com/5.x/initials/svg?seed=${response.data.user.Name}`;
      // dispatch(
      //   setUser({
      //     ...response?.data?.user,
      //     image: userImage,
      //   })
      // );
    } catch (error) {
      console.log("LOGIN API ERROR :", error);
      toast.error(error?.response?.data?.message || "Login Failed");
    }
    dispatch(setLoading(false));
  };
}

export function sendOtp(email, navigate) {
  return async (dispatch) => {
    dispatch(setLoading(true));
    try {
      const response = await apiConnector("POST", SENDOTP_API, {
        email: email,
      });
      console.log("SENDOTP API RESPONSE............", response);
      if (!response?.status === 200) {
        throw new Error(response.data.message);
      }

      // toast.success("OTP Sent Successfully")
      navigate("/verify-email");
    } catch (error) {
      console.log("SENDOTP API ERROR............", error);
      // toast.error("Could Not Send OTP")
    }
    dispatch(setLoading(false));
    // toast.dismiss(toastId)
  };
}

export function signUp(
  accountType,
  firstName,
  lastName,
  email,
  password,
  confirmPassword,
  otp,
  navigate
) {
  return async (dispatch) => {
    // const toastId = toast.loading("Loading...")
    dispatch(setLoading(true));
    try {
      const response = await apiConnector("POST", SIGNUP_API, {
        accountType,
        firstName,
        lastName,
        email,
        password,
        confirmPassword,
        otp,
      });

      console.log("SIGNUP API RESPONSE............", response);

      if (!response.data.success) {
        throw new Error(response.data.message);
      }
      // toast.success("Signup Successful")
      navigate("/login");
    } catch (error) {
      console.log("SIGNUP API ERROR............", error);
      // toast.error("Signup Failed")
      navigate("/signup");
    }
    dispatch(setLoading(false));
    // toast.dismiss(toastId)
  };
}

export function logout(navigate) {
  return (dispatch) => {
    dispatch(setToken(null));
    dispatch(setUser(null));
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    // toast.success("Logged Out")
    navigate("/");
  };
}

export function getPasswordResetToken(email, setEmailSent) {
  return async (dispatch) => {
    dispatch(setLoading(true));
    try {
      const response = await apiConnector("POST", RESETPASSTOKEN_API, {
        email,
      });

      console.log("RESET PASSWORD TOKEN RESPONSE....", response);

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      // toast.success("Reset Email Sent");
      setEmailSent(true);
    } catch (error) {
      console.log("RESET PASSWORD TOKEN Error", error);
      // toast.error("Failed to send email for resetting password");
    }
    dispatch(setLoading(false));
  };
}

export function resetPassword(password, confirmPassword, token) {
  return async (dispatch) => {
    dispatch(setLoading(true));
    try {
      const response = await apiConnector("POST", RESETPASSWORD_API, {
        password,
        confirmPassword,
        token,
      });

      console.log("RESET Password RESPONSE ... ", response);

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      // toast.success("Password has been reset successfully");
    } catch (error) {
      console.log("RESET PASSWORD TOKEN Error", error);
      // toast.error("Unable to reset password");
    }
    dispatch(setLoading(false));
  };
}
