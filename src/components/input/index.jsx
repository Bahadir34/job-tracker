import React from "react";
import style from "./input.module.scss";

const Input = ({ label, name, value, options, handleChange, type }) => {
   return (
    <div className={style.field}>
      <label htmlFor={name}>{label}</label>
      {options ? (
        <select
          id={name}
          name={name}
          onChange={handleChange}
          defaultValue={value || ""}
        >
          {options.map((item, key) => (
            <option key={key} selected={item === value ? true : false}>
              {item}
            </option>
          ))}
        </select>
      ) : (
        <input
          defaultValue={value || ""}
          id={name}
          name={name}
          onChange={handleChange}
          type={type || "text"}
          placeholder={`Enter ${name}`}
          required
        />
      )}
    </div>
  );
};

export default Input;
