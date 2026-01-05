import React, { useReducer } from "react"

let initialState = {
    name: "",
    email: "",
    age: "",
}

function reducer(state, action) {
    switch (action.type) {
        case "SET_FIELD":
            return { ...state, [action.field]: action.value }
        case "RESET":
            return initialState
        default:
            return state
    }
}

function FormGo() {
    let [state, dispatch] = useReducer(reducer, initialState)

    let handleChange = (e) => {
        dispatch({
            type: "SET_FIELD",
            field: e.target.name,
            value: e.target.value,
        })
    }

    return (
        <div>
            <h3>Registration form</h3>
            <input name="name" value={state.name} onChange={handleChange} placeholder="Name" />
            <input name="email" value={state.email} onChange={handleChange} placeholder="Email" />
            <input name="age" value={state.age} onChange={handleChange} placeholder="Age" />
            <button onClick={() => dispatch({ type: "RESET" })}>Reset</button>
            <div
                style={{
                    background: "#f0f0f0",
                    padding: "10px",
                    borderRadius: "8px",
                    fontFamily: "monospace",
                }}
            >
                {JSON.stringify(state, null, 2)}
            </div>
        </div>
    )
}

export default FormGo