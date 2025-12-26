import React from "react";
import { useFormStore } from "../core/formStore.js";
import { useFormName } from "../core/FormContext.jsx";

const FormSpy = ({ children }) => {
  const formName = useFormName();

  // SAFE selectors: never return new objects!
  const valuesRaw = useFormStore((s) => s.forms[formName]?.values);
  const touchedRaw = useFormStore((s) => s.forms[formName]?.touched);
  const dirtyRaw = useFormStore((s) => s.forms[formName]?.dirty);
  const errorsRaw = useFormStore((s) => s.forms[formName]?.errors);
  const submitCount = useFormStore((s) => s.forms[formName]?.submitCount);
  const isSubmitting = useFormStore((s) => s.forms[formName]?.isSubmitting);

  // Hydrate missing objects OUTSIDE Zustand selector (SAFE)
  const values = valuesRaw ?? {};
  const touched = touchedRaw ?? {};
  const dirty = dirtyRaw ?? {};
  const errors = errorsRaw ?? {};

  return children({
    values,
    touched,
    dirty,
    errors,
    submitCount: submitCount ?? 0,
    isSubmitting: isSubmitting ?? false,
  });
};

export default FormSpy;
