import React from "react";

interface InputFieldProps {
  type: string;
  name: string;
  value: string;
  label: string;
  isFocused: boolean;
  hasValue: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFocus: () => void;
  onBlur: () => void;
  required?: boolean;
}

const InputField: React.FC<InputFieldProps> = ({
  type,
  name,
  value,
  label,
  isFocused,
  hasValue,
  onChange,
  onFocus,
  onBlur,
  required = true,
}) => {
  return (
    <div className="input-group">
      <div
        className={`input-container ${isFocused ? "focused" : ""} ${
          hasValue ? "has-value" : ""
        }`}
      >
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          onFocus={onFocus}
          onBlur={onBlur}
          required={required}
          className="form-input"
        />
        <label className="input-label">{label}</label>
        <div className="input-underline"></div>
      </div>
    </div>
  );
};

export default InputField;
