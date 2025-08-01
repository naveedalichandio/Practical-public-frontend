import axios from 'axios';
import {
    getRequest,
    getSuccess,
    getFailed,
    getError,
} from './financialReportSlice';

export const getFinancialReport = (id) => async (dispatch) => {
    dispatch(getRequest());
    try {
        const result = await axios.get(`${process.env.REACT_APP_BASE_URL}/FinancialReport/${id}`);
        if (result.data.message) {
            dispatch(getFailed(result.data.message));
        } else {
            dispatch(getSuccess(result.data));
        }
    } catch (error) {
        dispatch(getError(error));
    }
};

export const downloadFinancialReport = (schoolID, year, month) => async (dispatch) => {
    try {
        const result = await axios.get(`${process.env.REACT_APP_BASE_URL}/FinancialReport/pdf/${schoolID}/${year}/${month}`, {
            responseType: 'blob',
        });
        const url = window.URL.createObjectURL(new Blob([result.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `expenses_${year}_${month}.pdf`);
        document.body.appendChild(link);
        link.click();
    } catch (error) {
        dispatch(getError(error));
    }
};
