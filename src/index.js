// Core store
export { useFormStore } from "./core/formStore.js";

// Correct FormProvider
export { default as FormProvider } from "./components/FormProvider.jsx";

// Context (only hook!)
export { useFormName } from "./core/FormContext.jsx";

// Hooks
export { useForm } from "./hooks/useForm.js";
export { useField } from "./hooks/useField.js";
export { useFormState } from "./hooks/useFormState.js";

// Components
export { default as Field } from "./components/Field.jsx";
export { default as FormSpy } from "./components/FormSpy.jsx";

// v1.1.0: Validation adapters
export { zodField, zodForm, zodValidate, zodParse } from "./validation/zodAdapter.js";
