import { useState, useEffect } from "react";
//import axios from "axios";
import { useNavigate } from "react-router-dom";

import { setToken } from "../../service/tokenService";
import { loginApi } from "../../api/login.api";
//import { useAuth } from "../../context/authContext";

type Errors = {
  email?: string;
  password?: string;
};

type Touched = {
  email: boolean;
  password: boolean;
};

//const { login } = useAuth();

const Login = () => {

  const [email, setEmail] = useState("lavanya@gmail.com");
  const [password, setPassword] = useState("123456");
  const [errors, setErrors] = useState<Errors>({});
  const [isFormValid, setIsFormValid] = useState(false);
  const [touched, setTouched] = useState<Touched>({
    email: false,
    password: false,
  });
  const [apiError, setApiError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const newErrors: Errors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = "Invalid email format";
    }

    if (!password.trim()) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    setIsFormValid(Object.keys(newErrors).length === 0);
  }, [email, password]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError("");

    setTouched({ email: true, password: true });

    if (!isFormValid) return; // safety guard

    try {
       const res = await loginApi({
      email,
      password,
    });

      if (res.data.status === 'success') {
        setToken(res.data.accessToken);
        navigate("/dashboard");
      } else {
        setApiError(
          res.data.message || "Invalid email or password"
        );
      }

    } catch (err: any) {
      setApiError(
        err.response?.data?.message || "Invalid email or password"
      );
    }
  };

  return (
    <div className="form_container">
      <form className="form" onSubmit={handleLogin}>
        <h2>Login</h2>

        {apiError && <p className="error">{apiError}</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
        />
        {touched.password && errors.email && <p className="error">{errors.email}</p>}

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, password: true }))}
        />
        {touched.password && errors.password && <p className="error">{errors.password}</p>}

        <button type="submit" disabled={!isFormValid}>
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
