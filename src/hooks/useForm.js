import { useMemo } from "react";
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

  // v1.1.0: Computed form-level states
  const isValid = useMemo(() => Object.keys(errors).length === 0, [errors]);
  const isDirty = useMemo(() => Object.values(dirty).some(Boolean), [dirty]);
  const isTouched = useMemo(() => Object.values(touched).some(Boolean), [touched]);

  const store = useFormStore.getState();

  const reset = (vals) => {
    store.resetForm(formName, vals);
  };

  const setErrors = (err) => {
    store.setFormErrors(formName, err);
  };

  // v1.1.0: Set single field value
  const setFieldValue = (field, value, shouldDirty = true) => {
    store.setFieldValue(formName, field, value, shouldDirty);
  };

  // v1.1.0: Set single field touched
  const setFieldTouched = (field, isTouched = true) => {
    store.setFieldTouched(formName, field, isTouched);
  };

  // v1.1.0: Set multiple values at once
  const setValues = (vals, shouldDirty = true) => {
    store.setValues(formName, vals, shouldDirty);
  };

  // v1.1.0: Set single field error
  const setFieldError = (field, error) => {
    store.setFieldError(formName, field, error);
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
    // State
    values,
    touched,
    dirty,
    errors,
    submitCount,
    isSubmitting,
    // v1.1.0: Computed states
    isValid,
    isDirty,
    isTouched,
    // Metadata
    formName,
    // Actions
    reset,
    setErrors,
    setFieldValue,
    setFieldTouched,
    setValues,
    setFieldError,
    submitWith,
  };
};
