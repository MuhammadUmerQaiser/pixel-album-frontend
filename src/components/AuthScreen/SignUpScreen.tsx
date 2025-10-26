import React, { useState } from "react";
import AuthForm from "./AuthForm";
import InputField from "@/components/common/InputField";

interface SignUpForm {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const SignUpScreen: React.FC = () => {
  const [formData, setFormData] = useState<SignUpForm>({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isFocused, setIsFocused] = useState({
    fullName: false,
    email: false,
    password: false,
    confirmPassword: false,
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
      console.log("Sign up attempted with:", formData);
      setIsLoading(false);
    }, 1500);
  };

  const handleSocialSignUp = (provider: string) => {
    setIsLoading(true);
    setTimeout(() => {
      console.log(`Social sign up with ${provider}`);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <AuthForm
      mode="signup"
      title="Join PixelAlbum"
      tagline="Create your account and start sharing moments"
      formData={formData}
      isFocused={isFocused}
      isLoading={isLoading}
      onSubmit={handleSubmit}
      onSocialAuth={handleSocialSignUp}
      onChange={handleChange}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      <InputField
        type="text"
        name="fullName"
        value={formData.fullName}
        label="Full Name"
        isFocused={isFocused.fullName}
        hasValue={!!formData.fullName}
        onChange={handleChange}
        onFocus={() => handleFocus("fullName")}
        onBlur={() => handleBlur("fullName")}
      />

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

      <InputField
        type="password"
        name="confirmPassword"
        value={formData.confirmPassword}
        label="Confirm Password"
        isFocused={isFocused.confirmPassword}
        hasValue={!!formData.confirmPassword}
        onChange={handleChange}
        onFocus={() => handleFocus("confirmPassword")}
        onBlur={() => handleBlur("confirmPassword")}
      />
    </AuthForm>
  );
};

export default SignUpScreen;
