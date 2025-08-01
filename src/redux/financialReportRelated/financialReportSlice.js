import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    report: null,
    loading: false,
    error: null,
    response: null,
};

const financialReportSlice = createSlice({
    name: 'financialReport',
    initialState,
    reducers: {
        getRequest: (state) => {
            state.loading = true;
        },
        getSuccess: (state, action) => {
            state.report = action.payload;
            state.loading = false;
            state.error = null;
            state.response = null;
        },
        getFailed: (state, action) => {
            state.response = action.payload;
            state.loading = false;
            state.error = null;
        },
        getError: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});

export const {
    getRequest,
    getSuccess,
    getFailed,
    getError,
} = financialReportSlice.actions;

export const financialReportReducer = financialReportSlice.reducer;
