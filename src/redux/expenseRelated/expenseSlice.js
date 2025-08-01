import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    expenses: [],
    loading: false,
    error: null,
    response: null,
};

const expenseSlice = createSlice({
    name: 'expense',
    initialState,
    reducers: {
        getRequest: (state) => {
            state.loading = true;
        },
        getSuccess: (state, action) => {
            state.expenses = action.payload;
            state.loading = false;
            state.error = null;
            state.response = null;
        },
        getFailed: (state, action) => {
            state.expenses = [];
            state.response = action.payload;
            state.loading = false;
            state.error = null;
        },
        getError: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        postDone: (state, action) => {
            state.expenses.push(action.payload);
            state.loading = false;
            state.error = null;
            state.response = null;
        }
    },
});

export const {
    getRequest,
    getSuccess,
    getFailed,
    getError,
    postDone,
} = expenseSlice.actions;

export const expenseReducer = expenseSlice.reducer;
