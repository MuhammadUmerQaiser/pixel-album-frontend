import React, { useState } from "react";
import AuthForm from "./AuthForm";
import InputField from "@/components/common/InputField";

interface ResetPasswordForm {
  newPassword: string;
  confirmPassword: string;
}

const ResetPasswordScreen: React.FC = () => {
  const [formData, setFormData] = useState<ResetPasswordForm>({
    newPassword: "",
    confirmPassword: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isFocused, setIsFocused] = useState({
    newPassword: false,
    confirmPassword: false,
  });
  const [passwordError, setPasswordError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (passwordError) {
      setPasswordError("");
    }
  };

  const handleFocus = (field: string) => {
    setIsFocused((prev) => ({ ...prev, [field]: true }));
  };

  const handleBlur = (field: string) => {
    setIsFocused((prev) => ({ ...prev, [field]: false }));
  };

  const validatePasswords = () => {
    if (formData.newPassword.length < 8) {
      setPasswordError("Password must be at least 8 characters long");
      return false;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setPasswordError("Passwords do not match");
      return false;
    }

    setPasswordError("");
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validatePasswords()) {
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      console.log("Password reset successfully for new password");
      setIsLoading(false);
      // Here you would typically show a success message or redirect to login
      alert(
        "Password has been reset successfully! You can now login with your new password."
      );
    }, 1500);
  };

  const handleSocialAuth = (provider: string) => {
    // Not used in reset password flow
    console.log(
      `Social auth with ${provider} - not available for password reset`
    );
  };

  return (
    <AuthForm
      mode="reset-password"
      title="Create New Password"
      tagline="Enter your new password below"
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
        type="password"
        name="newPassword"
        value={formData.newPassword}
        label="New Password"
        isFocused={isFocused.newPassword}
        hasValue={!!formData.newPassword}
        onChange={handleChange}
        onFocus={() => handleFocus("newPassword")}
        onBlur={() => handleBlur("newPassword")}
      />

      <InputField
        type="password"
        name="confirmPassword"
        value={formData.confirmPassword}
        label="Confirm New Password"
        isFocused={isFocused.confirmPassword}
        hasValue={!!formData.confirmPassword}
        onChange={handleChange}
        onFocus={() => handleFocus("confirmPassword")}
        onBlur={() => handleBlur("confirmPassword")}
      />

      {passwordError && (
        <div className="password-error">
          <p>{passwordError}</p>
        </div>
      )}

      <div className="password-requirements">
        <p className="requirements-title">Password must contain:</p>
        <ul>
          <li className={formData.newPassword.length >= 8 ? "met" : ""}>
            At least 8 characters
          </li>
          <li className={/(?=.*[a-z])/.test(formData.newPassword) ? "met" : ""}>
            One lowercase letter
          </li>
          <li className={/(?=.*[A-Z])/.test(formData.newPassword) ? "met" : ""}>
            One uppercase letter
          </li>
          <li className={/(?=.*\d)/.test(formData.newPassword) ? "met" : ""}>
            One number
          </li>
        </ul>
      </div>
    </AuthForm>
  );
};

export default ResetPasswordScreen;
