import { useFormStore } from "../core/formStore.js";
import { useFormName } from "../core/FormContext.jsx";

export const useFormState = (explicitFormName) => {
  const ctxFormName = useFormName();
  const formName = explicitFormName || ctxFormName;

  // Individually subscribe — NEVER return whole object
  const values = useFormStore((s) => s.forms[formName]?.values);
  const touched = useFormStore((s) => s.forms[formName]?.touched);
  const dirty = useFormStore((s) => s.forms[formName]?.dirty);
  const errors = useFormStore((s) => s.forms[formName]?.errors);
  const submitCount = useFormStore((s) => s.forms[formName]?.submitCount);
  const isSubmitting = useFormStore((s) => s.forms[formName]?.isSubmitting);

  return {
    values,
    touched,
    dirty,
    errors,
    submitCount,
    isSubmitting,
  };
};
