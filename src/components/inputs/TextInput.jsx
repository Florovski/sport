import React from "react";
import { useFormContext } from "react-hook-form";

const TextInput = ({ name, label, type = "text", placeholder }) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div className="input-group">
      {label && <label htmlFor={name}>{label}</label>}
      <input
        id={name}
        type={type}
        placeholder={placeholder}
        {...register(name)}
      />
      {errors[name] && (
        <span className="error-message">{errors[name]?.message}</span>
      )}
    </div>
  );
};

export default TextInput;
