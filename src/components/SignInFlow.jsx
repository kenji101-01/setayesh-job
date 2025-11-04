import { useState } from "react";
import { useDispatch } from "react-redux";
import { setRegistrationData } from "../store/slices/authSlice";
import Step1Form from "./Step1Form";
import Step2Form from "./Step2Form";
import LoginForm from "./LoginForm";
import "../styles.css";

const SignInFlow = () => {
  const [currentRegistrationStep, setCurrentRegistrationStep] = useState(1);
  const dispatch = useDispatch();

  const handleUsernameAndPhoneSubmit = (formValues) => {
    dispatch(
      setRegistrationData({
        username: formValues.username,
        phone: formValues.phone,
      })
    );
    setCurrentRegistrationStep(2);
  };

  const handleEmailAndPasswordSubmit = (formValues) => {
    dispatch(
      setRegistrationData({
        email: formValues.email,
        password: formValues.password,
      })
    );
    setCurrentRegistrationStep(3);
  };

  return (
    <div className="sign-in-container">
      <div className="sign-in-card">
        {currentRegistrationStep === 1 && (
          <Step1Form onSubmit={handleUsernameAndPhoneSubmit} />
        )}
        {currentRegistrationStep === 2 && (
          <Step2Form onSubmit={handleEmailAndPasswordSubmit} />
        )}
        {currentRegistrationStep === 3 && <LoginForm />}
      </div>
    </div>
  );
};

export default SignInFlow;
