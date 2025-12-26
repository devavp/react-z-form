import React, { useEffect, useRef } from "react";
import { useFormStore } from "../core/formStore.js";
import { FormProviderContext } from "../core/FormContext.jsx";

/**
 * <FormProvider form="myForm" initialValues={{...}}>
 */
const FormProvider = ({
  form,
  initialValues = {},
  keepOnUnmount = false,
  children,
}) => {
  const initialRef = useRef(initialValues);

  useEffect(() => {
    const store = useFormStore.getState();

    // Register ONCE when mounted
    store.registerForm(form, initialRef.current);

    return () => {
      // unregister ONCE when unmounted
      if (!keepOnUnmount) {
        store.unregisterForm(form);
      }
    };
  }, [form, keepOnUnmount]);

  return (
    <FormProviderContext formName={form}>
      {children}
    </FormProviderContext>
  );
};

export default FormProvider;
