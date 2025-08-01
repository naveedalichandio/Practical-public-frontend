import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getFinancialReport, downloadFinancialReport } from '../../../redux/financialReportRelated/financialReportHandle';
import { Paper, Typography, Grid, Button } from '@mui/material';

const FinancialReport = () => {
    const dispatch = useDispatch();
    const { currentUser } = useSelector((state) => state.user);
    const { report, loading, error } = useSelector((state) => state.financialReport);

    useEffect(() => {
        if (currentUser) {
            dispatch(getFinancialReport(currentUser._id));
        }
    }, [dispatch, currentUser]);

    const handleDownload = () => {
        if (report) {
            dispatch(downloadFinancialReport(currentUser._id, report.year, report.month));
        }
    };

    return (
        <Paper elevation={3} sx={{ p: 3, mt: 4 }}>
            <Grid container justifyContent="space-between" alignItems="center">
                <Grid item>
                    <Typography variant="h5" gutterBottom>
                        Monthly Financial Report
                    </Typography>
                </Grid>
                <Grid item>
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={handleDownload}
                        disabled={!report}
                    >
                        Download PDF
                    </Button>
                </Grid>
            </Grid>
            {loading ? (
                <Typography>Loading...</Typography>
            ) : error ? (
                <Typography color="error">{error}</Typography>
            ) : report ? (
                <Grid container spacing={2} sx={{ mt: 2 }}>
                    <Grid item xs={12} sm={4}>
                        <Typography variant="h6">Total Income:</Typography>
                        <Typography variant="h5" color="green">{report.totalIncome}</Typography>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                        <Typography variant="h6">Total Spending:</Typography>
                        <Typography variant="h5" color="red">{report.totalSpending}</Typography>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                        <Typography variant="h6">Net Income:</Typography>
                        <Typography variant="h5" color={report.netIncome >= 0 ? 'green' : 'red'}>
                            {report.netIncome}
                        </Typography>
                    </Grid>
                </Grid>
            ) : (
                <Typography>No financial report available for this month.</Typography>
            )}
        </Paper>
    );
};

export default FinancialReport;
