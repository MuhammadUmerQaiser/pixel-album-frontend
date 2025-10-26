import React, { useState } from "react";
import AuthForm from "./AuthForm";
import InputField from "@/components/common/InputField";
import { Link } from "react-router-dom";

interface LoginForm {
  email: string;
  password: string;
}

const LoginScreen: React.FC = () => {
  const [formData, setFormData] = useState<LoginForm>({
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isFocused, setIsFocused] = useState({
    email: false,
    password: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFocus = (field: string) => {
    setIsFocused((prev) => ({ ...prev, [field]: true }));
  };

  const handleBlur = (field: string) => {
    setIsFocused((prev) => ({ ...prev, [field]: false }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      console.log("Login attempted with:", formData);
      setIsLoading(false);
    }, 1500);
  };

  const handleSocialLogin = (provider: string) => {
    setIsLoading(true);
    setTimeout(() => {
      console.log(`Social login with ${provider}`);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <AuthForm
      mode="login"
      title="Welcome Back"
      tagline="Sign in to your PixelAlbum account"
      formData={formData}
      isFocused={isFocused}
      isLoading={isLoading}
      onSubmit={handleSubmit}
      onSocialAuth={handleSocialLogin}
      onChange={handleChange}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      <InputField
        type="email"
        name="email"
        value={formData.email}
        label="Email Address"
        isFocused={isFocused.email}
        hasValue={!!formData.email}
        onChange={handleChange}
        onFocus={() => handleFocus("email")}
        onBlur={() => handleBlur("email")}
      />

      <InputField
        type="password"
        name="password"
        value={formData.password}
        label="Password"
        isFocused={isFocused.password}
        hasValue={!!formData.password}
        onChange={handleChange}
        onFocus={() => handleFocus("password")}
        onBlur={() => handleBlur("password")}
      />

      <div className="forgot-password">
        <Link to="/forgot-password" className="forgot-link">
          Forgot your password?
        </Link>
      </div>
    </AuthForm>
  );
};

export default LoginScreen;
