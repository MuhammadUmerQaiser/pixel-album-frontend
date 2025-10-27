import React from "react";
import "@/styles/auth.css";
import { Link } from "react-router-dom";

interface AuthFormProps {
  mode:
    | "login"
    | "signup"
    | "verification"
    | "forgot-password"
    | "reset-password";
  title: string;
  tagline: string;
  formData: any;
  isFocused: any;
  isLoading: boolean;
  onSubmit: (e: React.FormEvent) => void;
  onSocialAuth: (provider: string) => void;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFocus: (field: string) => void;
  onBlur: (field: string) => void;
  children?: React.ReactNode;
}

const AuthForm: React.FC<AuthFormProps> = ({
  mode,
  title,
  tagline,
  isLoading,
  onSubmit,
  onSocialAuth,
  children,
}) => {
  const getButtonText = () => {
    switch (mode) {
      case "login":
        return "Sign In";
      case "signup":
        return "Create Account";
      case "verification":
        return "Verify Account";
      case "forgot-password":
        return "Send Reset Link";
      case "reset-password":
        return "Reset Password";
      default:
        return "Continue";
    }
  };

  const getLoadingText = () => {
    switch (mode) {
      case "login":
        return "Signing In...";
      case "signup":
        return "Creating Account...";
      case "verification":
        return "Verifying...";
      case "forgot-password":
        return "Sending Reset Link...";
      case "reset-password":
        return "Resetting Password...";
      default:
        return "Loading...";
    }
  };

  return (
    <div className="auth-container">
      <div className="background-animation">
        <div className="floating-bubble bubble-1"></div>
        <div className="floating-bubble bubble-2"></div>
        <div className="floating-bubble bubble-3"></div>
        <div className="floating-bubble bubble-4"></div>
      </div>

      <div className="auth-card">
        <div className="card-header">
          <div className="logo-container">
            <div className="camera-icon">
              <div className="lens">
                <div className="lens-inner"></div>
              </div>
              <div className="flash"></div>
              <div className="shutter"></div>
            </div>
            <div className="app-title">
              <h1>{title}</h1>
              <p className="tagline">{tagline}</p>
            </div>
          </div>
        </div>

        <form onSubmit={onSubmit} className="auth-form">
          {children}

          <button
            type="submit"
            className={`auth-btn ${isLoading ? "loading" : ""}`}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <div className="btn-spinner"></div>
                {getLoadingText()}
              </>
            ) : (
              <>
                <span className="btn-text">{getButtonText()}</span>
                <div className="btn-arrow">→</div>
              </>
            )}
          </button>
        </form>

        {mode !== "verification" &&
          mode !== "forgot-password" &&
          mode !== "reset-password" && (
            <>
              <div className="divider">
                <span>Or continue with</span>
              </div>

              <div className="social-auth">
                <button
                  className="social-btn google"
                  onClick={() => onSocialAuth("google")}
                  disabled={isLoading}
                >
                  <div className="social-icon">
                    <svg viewBox="0 0 24 24" width="20" height="20">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                  </div>
                  Google
                </button>
                <button
                  className="social-btn facebook"
                  onClick={() => onSocialAuth("facebook")}
                  disabled={isLoading}
                >
                  <div className="social-icon">
                    <svg viewBox="0 0 24 24" width="20" height="20">
                      <path
                        fill="#1877F2"
                        d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
                      />
                    </svg>
                  </div>
                  Facebook
                </button>
              </div>
            </>
          )}

        {mode !== "verification" && (
          <div className="auth-footer">
            {mode === "login" ? (
              <p>
                Don't have an account?{" "}
                <Link to="/sign-up" className="auth-link">
                  Create one now
                </Link>
              </p>
            ) : mode === "signup" ? (
              <p>
                Already have an account?{" "}
                <Link to="/login" className="auth-link">
                  Sign in here
                </Link>
              </p>
            ) : mode === "forgot-password" ? (
              <p>
                Remember your password?{" "}
                <Link to="/login" className="auth-link">
                  Back to login
                </Link>
              </p>
            ) : (
              <p>
                Back to{" "}
                <Link to="/login" className="auth-link">
                  Login
                </Link>
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthForm;
