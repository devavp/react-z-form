import { create } from "zustand";
import { produce } from "immer";

export const useFormStore = create((set, get) => ({
  forms: {},

  registerForm: (formName, initialValues = {}) =>
    set(
      produce((state) => {
        if (!state.forms[formName]) {
          state.forms[formName] = {
            values: { ...initialValues },
            touched: Object.fromEntries(
              Object.keys(initialValues).map((k) => [k, false])
            ),
            dirty: Object.fromEntries(
              Object.keys(initialValues).map((k) => [k, false])
            ),
            errors: {},
            submitCount: 0,
            isSubmitting: false,
          };
        }
      })
    ),

  unregisterForm: (formName) =>
    set(
      produce((state) => {
        delete state.forms[formName];
      })
    ),

  resetForm: (formName, nextInitialValues) =>
    set(
      produce((state) => {
        const form = state.forms[formName];
        if (!form) return;
        const v = nextInitialValues || form.values;

        form.values = { ...v };
        form.touched = Object.fromEntries(Object.keys(v).map((k) => [k, false]));
        form.dirty = Object.fromEntries(Object.keys(v).map((k) => [k, false]));
        form.errors = {};
        form.submitCount = 0;
        form.isSubmitting = false;
      })
    ),

  registerField: (formName, field, initialValue) =>
    set(
      produce((state) => {
        const form = state.forms[formName];
        if (!form) return;
        if (!(field in form.values)) {
          form.values[field] = initialValue ?? "";
          form.touched[field] = false;
          form.dirty[field] = false;
        }
      })
    ),

  unregisterField: (formName, field) =>
    set(
      produce((state) => {
        const form = state.forms[formName];
        if (!form) return;
        delete form.values[field];
        delete form.touched[field];
        delete form.dirty[field];
        delete form.errors[field];
      })
    ),

  updateFieldValue: (formName, field, value) =>
    set(
      produce((state) => {
        const form = state.forms[formName];
        if (!form) return;
        form.values[field] = value;
        form.dirty[field] = true;
      })
    ),

  touchField: (formName, field) =>
    set(
      produce((state) => {
        const form = state.forms[formName];
        if (!form) return;
        form.touched[field] = true;
      })
    ),

  setFieldError: (formName, field, error) =>
    set(
      produce((state) => {
        const form = state.forms[formName];
        if (!form) return;
        if (error) form.errors[field] = error;
        else delete form.errors[field];
      })
    ),

  setFormErrors: (formName, errors) =>
    set(
      produce((state) => {
        const form = state.forms[formName];
        if (form) form.errors = { ...errors };
      })
    ),

  // v1.1.0: Set field value programmatically
  setFieldValue: (formName, field, value, shouldDirty = true) =>
    set(
      produce((state) => {
        const form = state.forms[formName];
        if (!form) return;
        form.values[field] = value;
        if (shouldDirty) form.dirty[field] = true;
      })
    ),

  // v1.1.0: Set field touched programmatically
  setFieldTouched: (formName, field, isTouched = true) =>
    set(
      produce((state) => {
        const form = state.forms[formName];
        if (!form) return;
        form.touched[field] = isTouched;
      })
    ),

  // v1.1.0: Set multiple values at once
  setValues: (formName, values, shouldDirty = true) =>
    set(
      produce((state) => {
        const form = state.forms[formName];
        if (!form) return;
        Object.entries(values).forEach(([field, value]) => {
          form.values[field] = value;
          if (shouldDirty) form.dirty[field] = true;
        });
      })
    ),

  startSubmit: (formName) =>
    set(
      produce((state) => {
        const form = state.forms[formName];
        if (form) form.isSubmitting = true;
      })
    ),

  endSubmit: (formName, inc = true) =>
    set(
      produce((state) => {
        const form = state.forms[formName];
        if (!form) return;
        form.isSubmitting = false;
        if (inc) form.submitCount++;
      })
    ),
}));
