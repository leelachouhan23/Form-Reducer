function Step2({ data, dispatch }) {
  return (
    <div>
      <h2>Step 2</h2>
      <input
        type="email"
        placeholder="Email"
        value={data.email}
        onChange={(e) =>
          dispatch({ type: "UPDATE", payload: { email: e.target.value } })
        }
      />
      <button onClick={() => dispatch({ type: "PREV" })}>Back</button>
      <button onClick={() => dispatch({ type: "NEXT" })}>Next</button>
    </div>
  );
}

export default Step2;