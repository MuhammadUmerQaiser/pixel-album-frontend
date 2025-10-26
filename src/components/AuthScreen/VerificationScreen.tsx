import React, { useState, useRef, useEffect } from "react";
import AuthForm from "./AuthForm";
import "@/styles/auth.css";

const VerificationScreen: React.FC = () => {
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Initialize refs array
  useEffect(() => {
    inputRefs.current = inputRefs.current.slice(0, 6);
  }, []);

  useEffect(() => {
    if (timeLeft > 0 && !canResend) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      setCanResend(true);
    }
  }, [timeLeft, canResend]);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Auto-focus next input
      if (value && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData("text").slice(0, 6);
    if (/^\d+$/.test(pasteData)) {
      const newOtp = [...otp];
      pasteData.split("").forEach((char, index) => {
        if (index < 6) {
          newOtp[index] = char;
        }
      });
      setOtp(newOtp);

      // Focus the next empty input or the last one
      const nextIndex = Math.min(pasteData.length, 5);
      inputRefs.current[nextIndex]?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const verificationCode = otp.join("");
    if (verificationCode.length !== 6) {
      return;
    }

    setIsLoading(true);
    console.log("Verification code:", verificationCode);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Handle verification logic here
      alert(`Account verified successfully with code: ${verificationCode}`);
    }, 2000);
  };

  const handleSocialAuth = (provider: string) => {
    // Not used in verification, but required by AuthForm
    console.log(
      `Social auth with ${provider} - not available during verification`
    );
  };

  const handleResendCode = () => {
    if (canResend) {
      setTimeLeft(60);
      setCanResend(false);
      setOtp(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();

      // Simulate resend code API call
      console.log("Resending verification code...");
      alert("Verification code has been resent to your email!");
    }
  };

  const isOtpComplete = otp.every((digit) => digit !== "");

  // Proper ref callback function
  const setInputRef = (index: number) => (el: HTMLInputElement | null) => {
    inputRefs.current[index] = el;
  };

  // Dummy functions for AuthForm props that aren't used in verification
  const dummyFunction = () => {};

  return (
    <AuthForm
      mode="verification" 
      title="Verify Your Account"
      tagline="Enter the 6-digit code sent to your email"
      formData={{}}
      isFocused={{}}
      isLoading={isLoading}
      onSubmit={handleSubmit}
      onSocialAuth={handleSocialAuth}
      onChange={dummyFunction}
      onFocus={dummyFunction}
      onBlur={dummyFunction}
    >
      {/* Custom Verification Content */}
      <div className="verification-instructions">
        <p>
          We've sent a verification code to your email address. Please enter it
          below to complete your registration.
        </p>
      </div>

      <div className="otp-container" onPaste={handlePaste}>
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={setInputRef(index)}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={1}
            value={digit}
            onChange={(e) => handleOtpChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            className="otp-input"
            autoFocus={index === 0}
            placeholder="0"
          />
        ))}
      </div>

      <div className="timer-section">
        {!canResend ? (
          <p className="timer-text">
            Resend code in <span className="timer">{timeLeft}s</span>
          </p>
        ) : (
          <button
            type="button"
            className="resend-btn"
            onClick={handleResendCode}
          >
            Resend Verification Code
          </button>
        )}
      </div>

      <style>{`
        .auth-form .auth-btn {
          display: none;
        }
        .verification-btn {
          width: 100%;
          padding: 14px 24px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          border: none;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          position: relative;
          overflow: hidden;
          margin-top: 20px;
        }
        .verification-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(102, 126, 234, 0.4);
        }
        .verification-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
      `}</style>

      <button
        type="submit"
        className={`verification-btn ${isLoading ? "loading" : ""}`}
        disabled={isLoading || !isOtpComplete}
      >
        {isLoading ? (
          <>
            <div className="btn-spinner"></div>
            Verifying...
          </>
        ) : (
          <>
            <span className="btn-text">Verify Account</span>
            <div className="btn-arrow">→</div>
          </>
        )}
      </button>

      {/* Custom footer for verification */}
      <div className="verification-footer">
        <p>
          Didn't receive the code? <br />
          Check your spam folder or{" "}
          <button type="button" className="text-btn" onClick={handleResendCode}>
            request a new code
          </button>
        </p>
      </div>
    </AuthForm>
  );
};

export default VerificationScreen;
