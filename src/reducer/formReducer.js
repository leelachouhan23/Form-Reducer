export const initialState = {
  step: 1,
  formData: {
    name: "",
    email: "",
    age: ""
  }
};

export function reducer(state, action) {
  switch (action.type) {
    case "NEXT":
      return { ...state, step: state.step + 1 };

    case "PREV":
      return { ...state, step: state.step - 1 };

    case "UPDATE":
      return {
        ...state,
        formData: { ...state.formData, ...action.payload }
      };

    default:
      return state;
  }
}