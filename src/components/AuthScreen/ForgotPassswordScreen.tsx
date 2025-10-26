import React, { useState } from "react";
import AuthForm from "./AuthForm";
import InputField from "@/components/common/InputField";

interface ForgotPasswordForm {
  email: string;
}

const ForgotPasswordScreen: React.FC = () => {
  const [formData, setFormData] = useState<ForgotPasswordForm>({
    email: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isFocused, setIsFocused] = useState({
    email: false,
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
      console.log("Password reset requested for:", formData.email);
      setIsLoading(false);
      // Here you would typically show a success message or redirect
      alert("Password reset link has been sent to your email!");
    }, 1500);
  };

  const handleSocialAuth = (provider: string) => {
    // Not used in forgot password flow
    console.log(
      `Social auth with ${provider} - not available for password reset`
    );
  };

  return (
    <AuthForm
      mode="forgot-password"
      title="Forgot Your Password"
      tagline="Enter your email to receive a reset link"
      formData={formData}
      isFocused={isFocused}
      isLoading={isLoading}
      onSubmit={handleSubmit}
      onSocialAuth={handleSocialAuth}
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

      <div className="forgot-password-instructions">
        <p>
          Enter the email address associated with your account, and we'll send
          you a link to reset your password.
        </p>
      </div>
    </AuthForm>
  );
};

export default ForgotPasswordScreen;
