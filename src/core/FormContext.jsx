import React, { createContext, useContext } from "react";

const FormContext = createContext(null);

export const FormProviderContext = ({ formName, children }) => (
  <FormContext.Provider value={formName}>{children}</FormContext.Provider>
);

export const useFormName = () => {
  const form = useContext(FormContext);
  if (!form) {
    throw new Error(
      "useFormName must be used inside <FormProvider>. Wrap your form with <FormProvider formName='myForm'>"
    );
  }
  return form;
};
