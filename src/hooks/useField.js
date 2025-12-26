import { useFormStore } from "../core/formStore.js";
import { useFormName } from "../core/FormContext.jsx";

export const useField = (name, explicitFormName) => {
  const ctx = useFormName();
  const formName = explicitFormName || ctx;

  // SAFE: Each selector returns a primitive, not an object
  const value = useFormStore((s) => s.forms[formName]?.values?.[name]);
  const touched = useFormStore((s) => s.forms[formName]?.touched?.[name]);
  const dirty = useFormStore((s) => s.forms[formName]?.dirty?.[name]);
  const error = useFormStore((s) => s.forms[formName]?.errors?.[name]);

  const { updateFieldValue, touchField } = useFormStore.getState();

  return {
    input: {
      name,
      value: value ?? "",
      onChange: (e) => {
        const v = e?.target ? e.target.value : e;
        updateFieldValue(formName, name, v);
      },
      onBlur: () => {
        touchField(formName, name);
      }
    },
    meta: {
      touched: !!touched,
      dirty: !!dirty,
      error
    }
  };
};
