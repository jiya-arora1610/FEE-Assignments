import {configureStore} from "@reduxjs/toolkit";
import CounterReducer from "./features/CountSlice"
// singular store to register all the reducers of each slice

export const store = configureStore({
    reducer:{
        counter: CounterReducer
    }
})