function Step1({ data, dispatch }) {
  return (
    <div>
      <h2>Step 1</h2>
      <input
        type="text"
        placeholder="Name"
        value={data.name}
        onChange={(e) =>
          dispatch({ type: "UPDATE", payload: { name: e.target.value } })
        }
      />
      <button onClick={() => dispatch({ type: "NEXT" })}>Next</button>
    </div>
  );
}

export default Step1;