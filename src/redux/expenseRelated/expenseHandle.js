import axios from 'axios';
import {
    getRequest,
    getSuccess,
    getFailed,
    getError,
    postDone,
} from './expenseSlice';

export const addExpense = (expenseData) => async (dispatch) => {
    dispatch(getRequest());
    try {
        const result = await axios.post(`${process.env.REACT_APP_BASE_URL}/AddExpense`, expenseData, {
            headers: { 'Content-Type': 'application/json' },
        });
        if (result.data.message) {
            dispatch(getFailed(result.data.message));
        } else {
            dispatch(postDone(result.data));
        }
    } catch (error) {
        dispatch(getError(error));
    }
};

export const getExpenses = (id) => async (dispatch) => {
    dispatch(getRequest());
    try {
        const result = await axios.get(`${process.env.REACT_APP_BASE_URL}/Expenses/${id}`);
        if (result.data.message) {
            dispatch(getFailed(result.data.message));
        } else {
            dispatch(getSuccess(result.data));
        }
    } catch (error) {
        dispatch(getError(error));
    }
};

export const getExpensesByMonth = (schoolID, year, month) => async (dispatch) => {
    dispatch(getRequest());
    try {
        const result = await axios.get(`${process.env.REACT_APP_BASE_URL}/ExpensesByMonth/${schoolID}/${year}/${month}`);
        if (result.data.message) {
            dispatch(getFailed(result.data.message));
            return false
        } else {
            dispatch(getSuccess(result.data));
            return true;
        }
    } catch (error) {
        dispatch(getError(error));
    }
}
