# 🧩 react-z-form

A lightweight, React-18-safe form engine powered by Zustand — no Redux, no Formik, no Controllers.

`react-z-form` is a small, powerful, high-performance form library inspired by Final-Form and Redux-Form — built on top of **Zustand** and optimized for **React 18 concurrent mode**.

  * ✔ Ultra-fast (fine-grained subscriptions)
  * ✔ Zero re-renders on unrelated field changes
  * ✔ No reducers, no Redux
  * ✔ No context re-renders
  * ✔ Fully React-18 `useSyncExternalStore` compliant
  * ✔ Works with **ANY UI components** (MUI, Chakra, Headless UI, custom inputs)

-----

## 📦 Installation

```bash
npm install react-z-form zustand immer
```

**or**

```bash
yarn add react-z-form zustand immer
```

-----

## ⚡ Quick Start

```javascript
import { FormProvider, Field, useForm, FormSpy } from "react-z-form";

export default function MyForm() {
  return (
    <FormProvider form="login" initialValues={{ email: "" }}>
      <FormContent />
    </FormProvider>
  );
}

function FormContent() {
  const { submitWith, isSubmitting } = useForm("login");

  const handleSubmit = async (values) => {
    console.log("Submitted:", values);
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submitWith(handleSubmit);
      }}
    >
      <Field name="email" validate={(v) => (!v ? "Email required" : undefined)}>
        {({ input, meta }) => (
          <>
            <input {...input} placeholder="Email" />
            {meta.touched && meta.error && <p>{meta.error}</p>}
          </>
        )}
      </Field>

      <button type="submit">
        {isSubmitting ? "Submitting..." : "Submit"}
      </button>

      <FormSpy>
        {(state) => <pre>{JSON.stringify(state, null, 2)}</pre>}
      </FormSpy>
    </form>
  );
}
```

-----

## 🧱 Architecture Overview

| Feature | Description |
| :--- | :--- |
| **FormProvider** | Registers a form + provides context |
| **Field** | Controls value, touched, dirty, validation |
| **useField** | Hook version of Field |
| **useForm** | Entire form API: submit, reset, errors |
| **FormSpy** | Watches full form state |
| **useFormState** | Hook version of FormSpy |
| **Zustand Store** | Centralized state engine |

-----

## 🧩 Components & Hooks API

### 🔹 FormProvider

```jsx
<FormProvider form="profile" initialValues={{ name: "" }}>
  {/* ... */}
</FormProvider>
```

#### Props

| Prop | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `form` | `string` | ✔ | Unique form name |
| `initialValues` | `object` | ✖ | Initial values |
| `keepOnUnmount` | `boolean` | ✖ | Persist form on unmount |

### 🔹 Field Component

The Field component uses the render-prop pattern.

```jsx
<Field name="email">
  {({ input, meta }) => (
    <>
      <input {...input} />
      {meta.error && meta.touched && <span>{meta.error}</span>}
    </>
  )}
</Field>
```

#### `input` Props

| Prop | Description |
| :--- | :--- |
| `value` | Field value |
| `onChange` | Updates value |
| `onBlur` | Marks touched |

#### `meta` Props

| Prop | Description |
| :--- | :--- |
| `touched` | User blurred |
| `dirty` | Value changed |
| `error` | Validation error |

### 🔹 useField(name)

Hook version of the Field component.

```javascript
const { input, meta } = useField("email");

return <input {...input} />;
```

### 🔹 useForm(formName)

Accesses the entire form API for control and status.

```javascript
const { values, errors, reset, submitWith } = useForm("profile");
```

#### Returned API

| Key | Description |
| :--- | :--- |
| `values` | Form values |
| `touched` | Touched fields |
| `dirty` | Dirty fields |
| `errors` | Error map |
| `submitCount` | Number of submits |
| `isSubmitting` | Submit in progress |
| `reset(values?)` | Reset form (optional new values) |
| `setErrors(map)` | Manually set errors |
| `submitWith(asyncFn)` | Wraps submission logic |

### 🔹 useFormState()

Subscribe to the entire form state.

```javascript
const state = useFormState("profile");
```

### 🔹 FormSpy

A component to watch the full form state.

```jsx
<FormSpy>
  {(state) => <pre>{JSON.stringify(state, null, 2)}</pre>}
</FormSpy>
```

-----

## 🧪 Validation

Validation is done via a `validate` prop on the `Field` component.

```jsx
<Field
  name="email"
  validate={(v) => (!v ? "Required" : undefined)}
>
  {/* ... */}
</Field>
```

-----

## 🔁 Submitting

Use `submitWith` to handle asynchronous submission logic.

```javascript
submitWith(async (values) => {
  await api.save(values);
});
```

-----

## 🧼 Resetting

Call `reset()` to restore the initial values.

```javascript
reset();         // restore initial values
reset({ email: "new value" }); // restore with new values
```

-----

## 🧠 Why react-z-form?

| Feature | `react-z-form` | React Hook Form | Formik |
| :--- | :--- | :--- | :--- |
| **Rerenders** | 🔥 Minimal | Moderate | High |
| **Validation** | ✔ Any | ✔ Any | ✔ Yup |
| **Store** | Zustand | Local refs | Local state |
| **React 18 Safe** | ✔ Yes | ⚠ Partial | ❌ No |
| **Field subscriptions** | ✔ Yes | ✔ Yes | ❌ No |

-----

## 📝 License

MIT License.
