import { useFormStore } from "../core/formStore.js";
import { useFormName } from "../core/FormContext.jsx";

export const useForm = (explicitFormName) => {
  const ctx = useFormName();
  const formName = explicitFormName || ctx;

  // SAFE SELECTORS — return primitives or stable references
  const valuesRaw = useFormStore((s) => s.forms[formName]?.values);
  const touchedRaw = useFormStore((s) => s.forms[formName]?.touched);
  const dirtyRaw = useFormStore((s) => s.forms[formName]?.dirty);
  const errorsRaw = useFormStore((s) => s.forms[formName]?.errors);
  const submitCount = useFormStore((s) => s.forms[formName]?.submitCount || 0);
  const isSubmitting = useFormStore((s) => s.forms[formName]?.isSubmitting || false);

  // Hydrate missing values OUTSIDE Zustand selector
  const values = valuesRaw ?? {};
  const touched = touchedRaw ?? {};
  const dirty = dirtyRaw ?? {};
  const errors = errorsRaw ?? {};

  const store = useFormStore.getState();

  const reset = (vals) => {
    store.resetForm(formName, vals);
  };

  const setErrors = (err) => {
    store.setFormErrors(formName, err);
  };

  const submitWith = async (callback) => {
    const { startSubmit, endSubmit, forms } = store;
    const vals = forms[formName]?.values || {};

    try {
      startSubmit(formName);
      await callback(vals);
      endSubmit(formName);
    } catch (e) {
      endSubmit(formName, false);
      throw e;
    }
  };

  return {
    values,
    touched,
    dirty,
    errors,
    submitCount,
    isSubmitting,
    formName,
    reset,
    setErrors,
    submitWith,
  };
};
