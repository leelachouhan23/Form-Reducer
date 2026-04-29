import  { useReducer } from "react";
import { reducer, initialState } from "./reducer/formReducer";

import Step1 from "./components/step1";
import Step2 from "./components/step2";
import Step3 from "./components/step3";

export default function FormWizard() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const { step, formData } = state;

  return (
    <div>
      <h1>Multi-Step Form</h1>

      {step === 1 && <Step1 data={formData} dispatch={dispatch} />}
      {step === 2 && <Step2 data={formData} dispatch={dispatch} />}
      {step === 3 && <Step3 data={formData} dispatch={dispatch} />}
    </div>
  );
}