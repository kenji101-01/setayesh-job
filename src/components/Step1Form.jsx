import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const validationSchema = Yup.object({
  username: Yup.string()
    .required("Username is required")
    .min(3, "Username must be at least 3 characters"),
  phone: Yup.string()
    .required("Phone number is required")
    .matches(/^[0-9]{10,}$/, "Phone number must be at least 10 digits"),
});

const Step1Form = ({ onSubmit }) => {
  return (
    <div>
      <h2 className="form-title">Step 1</h2>
      <Formik
        initialValues={{
          username: "",
          phone: "",
        }}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        {({ isSubmitting }) => (
          <Form>
            <div className="form-group">
              <label htmlFor="username" className="form-label">
                Username
              </label>
              <Field
                type="text"
                name="username"
                id="username"
                className="form-input"
                placeholder="Enter your username"
              />
              <ErrorMessage
                name="username"
                component="div"
                className="error-message"
              />
            </div>

            <div className="form-group-large">
              <label htmlFor="phone" className="form-label">
                Phone Number
              </label>
              <Field
                type="tel"
                name="phone"
                id="phone"
                className="form-input"
                placeholder="Enter your phone number"
              />
              <ErrorMessage
                name="phone"
                component="div"
                className="error-message"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary"
            >
              Next
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Step1Form;
