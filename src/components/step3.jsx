function Step3({ data, dispatch }) {
  return (
    <div>
      <h2>Step 3</h2>
      <input
        type="number"
        placeholder="Age"
        value={data.age}
        onChange={(e) =>
          dispatch({ type: "UPDATE", payload: { age: e.target.value } })
        }
      />
      <button onClick={() => dispatch({ type: "PREV" })}>Back</button>
      <button onClick={() => alert(JSON.stringify(data, null, 2))}>
        Submit
      </button>
    </div>
  );
}

export default Step3;