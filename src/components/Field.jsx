import React, { useEffect, useRef } from "react";
import { useFormStore } from "../core/formStore.js";
import { useFormName } from "../core/FormContext.jsx";

const Field = ({ name, initialValue, validate, children }) => {
  const formName = useFormName();

  // -----------------------------
  // SAFE: selectors for field slices
  // -----------------------------
  const value = useFormStore((s) => s.forms[formName]?.values?.[name]);
  const touched = useFormStore((s) => s.forms[formName]?.touched?.[name]);
  const dirty = useFormStore((s) => s.forms[formName]?.dirty?.[name]);
  const error = useFormStore((s) => s.forms[formName]?.errors?.[name]);

  // -----------------------------
  // SAFE: extract actions only once
  // -----------------------------
  const {
    registerField,
    unregisterField,
    updateFieldValue,
    touchField,
    setFieldError,
  } = useFormStore.getState();

  // -----------------------------
  // Stable validate ref
  // -----------------------------
  const validateRef = useRef(validate);
  validateRef.current = validate;

  // -----------------------------
  // Register field (once)
  // -----------------------------
  useEffect(() => {
    registerField(formName, name, initialValue);
    return () => unregisterField(formName, name);
  }, [formName, name]);

  // -----------------------------
  // Validation (must not read store directly!)
  // -----------------------------
  const runValidation = (nextValue) => {
    if (!validateRef.current) return;

    // SAFE: instead of reading store.forms directly:
    const allValues = useFormStore.getState().forms[formName]?.values || {};

    const err = validateRef.current(nextValue, allValues);
    setFieldError(formName, name, err);
  };

  const handleChange = (e) => {
    const next = e?.target ? e.target.value : e;
    updateFieldValue(formName, name, next);
    runValidation(next);
  };

  const handleBlur = () => {
    touchField(formName, name);
    runValidation(value);
  };

  return children({
    input: {
      name,
      value: value ?? "",
      onChange: handleChange,
      onBlur: handleBlur,
    },
    meta: {
      touched: !!touched,
      dirty: !!dirty,
      error,
    },
  });
};

export default Field;
