/**
 * Zod Schema Adapter for react-z-form
 * Converts Zod schema validation to react-z-form compatible format
 */

/**
 * Create a field validator from a Zod schema
 * @param {import('zod').ZodSchema} schema - Zod schema for a single field
 * @returns {function} Validator function compatible with Field component
 *
 * @example
 * import { z } from 'zod';
 * import { zodField } from 'react-z-form';
 *
 * const emailSchema = z.string().email("Invalid email");
 *
 * <Field name="email" validate={zodField(emailSchema)}>
 *   {({ input, meta }) => <input {...input} />}
 * </Field>
 */
export const zodField = (schema) => {
  return (value) => {
    const result = schema.safeParse(value);
    if (result.success) return undefined;
    return result.error.errors[0]?.message || "Validation failed";
  };
};

/**
 * Create a form-level validator from a Zod object schema
 * @param {import('zod').ZodObject} schema - Zod object schema for entire form
 * @returns {function} Validator function that returns errors object
 *
 * @example
 * import { z } from 'zod';
 * import { zodForm } from 'react-z-form';
 *
 * const formSchema = z.object({
 *   email: z.string().email("Invalid email"),
 *   password: z.string().min(8, "Password must be at least 8 characters"),
 * });
 *
 * // In your submit handler:
 * const errors = zodForm(formSchema)(values);
 * if (Object.keys(errors).length > 0) {
 *   setErrors(errors);
 *   return;
 * }
 */
export const zodForm = (schema) => {
  return (values) => {
    const result = schema.safeParse(values);
    if (result.success) return {};

    const errors = {};
    result.error.errors.forEach((err) => {
      const path = err.path.join(".");
      if (!errors[path]) {
        errors[path] = err.message;
      }
    });
    return errors;
  };
};

/**
 * Validate form values against a Zod schema and return boolean
 * @param {import('zod').ZodSchema} schema - Zod schema
 * @param {object} values - Form values to validate
 * @returns {boolean} Whether validation passed
 */
export const zodValidate = (schema, values) => {
  return schema.safeParse(values).success;
};

/**
 * Parse form values with Zod schema, throwing on error
 * @param {import('zod').ZodSchema} schema - Zod schema
 * @param {object} values - Form values to parse
 * @returns {object} Parsed and validated values
 * @throws {Error} If validation fails
 */
export const zodParse = (schema, values) => {
  return schema.parse(values);
};
