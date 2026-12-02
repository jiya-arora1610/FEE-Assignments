// redux logic for a particular functioning = slice, inital state defined, redux functions creation right here
// redux toolkit is used to create slice, which is a combination of actions and reducers
// redux means a state management library, which is used to manage the state of the application in a predictable way
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    count:0
}

const CounterSlice = createSlice({
    name: "counter",
    initialState: initialState,

    reducers:{
        increment:(state) => {
            state.count += 1;
        },
        decrement: (state) => {
            if (state.count > 0 ){
            state.count -= 1;
            }
        },
        reset: (state) => {
            state.count = 0;
        },
        incrementbyvalue: (state, action) => {
            state.count += action.payload;
        }
    }
})

export const {increment, decrement, reset, incrementbyvalue} = CounterSlice.actions;
export default CounterSlice.reducer;