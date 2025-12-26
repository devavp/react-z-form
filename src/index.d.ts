import * as React from "react";
import type { StoreApi, UseBoundStore } from "zustand";

// ------------------------------
// Form State Types
// ------------------------------
export interface ZFormState {
  values: Record<string, any>;
  touched: Record<string, boolean>;
  dirty: Record<string, boolean>;
  errors: Record<string, string | undefined>;
  submitCount: number;
  isSubmitting: boolean;
}

// ------------------------------
// FormStore
// ------------------------------
export interface ZFormStore {
  forms: Record<string, ZFormState>;

  registerForm: (form: string, initialValues?: Record<string, any>) => void;
  unregisterForm: (form: string) => void;
  resetForm: (form: string, initialValues?: Record<string, any>) => void;

  registerField: (form: string, field: string, initialValue?: any) => void;
  unregisterField: (form: string, field: string) => void;

  updateFieldValue: (form: string, field: string, value: any) => void;
  touchField: (form: string, field: string) => void;

  setFieldError: (form: string, field: string, error?: string) => void;
  setFormErrors: (form: string, errors: Record<string, string>) => void;

  startSubmit: (form: string) => void;
  endSubmit: (form: string, incrementCount?: boolean) => void;
}

// 👉 THE CORRECT TYPE FOR ZUSTAND STORE
export const useFormStore: UseBoundStore<StoreApi<ZFormStore>>;

// ------------------------------
// FormProvider
// ------------------------------
export interface FormProviderProps {
  form: string;
  initialValues?: Record<string, any>;
  keepOnUnmount?: boolean;
  children: React.ReactNode;
}

export const FormProvider: React.FC<FormProviderProps>;

// ------------------------------
// Field Component
// ------------------------------
export interface FieldRenderInputProps {
  name: string;
  value: any;
  onChange: (value: any) => void;
  onBlur: () => void;
}

export interface FieldRenderMetaProps {
  touched: boolean;
  dirty: boolean;
  error?: string;
}

export interface FieldProps {
  name: string;
  initialValue?: any;
  validate?: (value: any, allValues: Record<string, any>) => string | undefined;
  children: (props: {
    input: FieldRenderInputProps;
    meta: FieldRenderMetaProps;
  }) => React.ReactNode;
}

export const Field: React.FC<FieldProps>;

// ------------------------------
// FormSpy
// ------------------------------
export interface FormSpyProps {
  children: (state: ZFormState) => React.ReactNode;
}

export const FormSpy: React.FC<FormSpyProps>;

// ------------------------------
// Hooks
// ------------------------------
export interface UseFormResult extends ZFormState {
  formName: string;
  reset: (values?: Record<string, any>) => void;
  setErrors: (errors: Record<string, string>) => void;
  submitWith: (callback: (values: Record<string, any>) => Promise<any>) => void;
}

export const useForm: (formName?: string) => UseFormResult;

export interface UseFieldResult {
  input: FieldRenderInputProps;
  meta: FieldRenderMetaProps;
}

export const useField: (name: string, formName?: string) => UseFieldResult;

export const useFormState: (formName?: string) => ZFormState;

// ------------------------------
// Module Exports
// ------------------------------
declare const ZForm: {
  FormProvider: typeof FormProvider;
  Field: typeof Field;
  FormSpy: typeof FormSpy;
  useForm: typeof useForm;
  useField: typeof useField;
  useFormState: typeof useFormState;
  useFormStore: typeof useFormStore;
};

export default ZForm;
