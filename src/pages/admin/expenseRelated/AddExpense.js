import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addExpense, getExpensesByMonth } from '../../../redux/expenseRelated/expenseHandle';
import {
    Button,
    TextField,
    MenuItem,
    Grid,
    Paper,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow
} from '@mui/material';
import Popup from '../../../components/Popup';

const AddExpense = () => {
    const dispatch = useDispatch();
    const { currentUser } = useSelector((state) => state.user);
    const { expenses } = useSelector((state) => state.expense);

    const [category, setCategory] = useState('');
    const [amount, setAmount] = useState('');
    const [comments, setComments] = useState('');
    const [date, setDate] = useState('');
    const [message, setMessage] = useState("");
    const [showPopup, setShowPopup] = useState(false);

    const [searchMonth, setSearchMonth] = useState(new Date().getMonth() + 1);
    const [searchYear, setSearchYear] = useState(new Date().getFullYear());

    const categories = [
        'Administrative & General expenses',
        'Marketing & Admission',
        'Maintenance & Repairs',
        'Facilities & operations',
        'Others'
    ];

    useEffect(() => {
        dispatch(getExpensesByMonth(currentUser._id, searchYear, searchMonth));
    }, [dispatch, currentUser._id]);

    const handleSearch = () => {
        dispatch(getExpensesByMonth(currentUser._id, searchYear, searchMonth));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const expenseData = {
            category,
            amount,
            comments,
            date,
            school: currentUser._id
        };
        dispatch(addExpense(expenseData)).then(() => {
            setMessage("Expense added successfully!");
            setShowPopup(true);
            setCategory('');
            setAmount('');
            setComments('');
            setDate('');
            dispatch(getExpensesByMonth(currentUser._id, searchYear, searchMonth));
        }).catch(() => {
            setMessage("Failed to add expense. Please try again.");
            setShowPopup(true);
        });
    };

    return (
        <Grid container spacing={3} sx={{ p: 3 }}>
            <Grid item xs={12} md={4}>
                <Paper elevation={3} sx={{ p: 2 }}>
                    <Typography variant="h6" gutterBottom>
                        Add Expense
                    </Typography>
                    <form onSubmit={handleSubmit}>
                        <TextField
                            fullWidth
                            select
                            label="Category"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            required
                            sx={{ mb: 2 }}
                        >
                            {categories.map((option) => (
                                <MenuItem key={option} value={option}>
                                    {option}
                                </MenuItem>
                            ))}
                        </TextField>
                        <TextField
                            fullWidth
                            label="Amount"
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            required
                            sx={{ mb: 2 }}
                        />
                        <TextField
                            fullWidth
                            label="Comments"
                            multiline
                            rows={4}
                            value={comments}
                            onChange={(e) => setComments(e.target.value)}
                            sx={{ mb: 2 }}
                        />
                        <TextField
                            fullWidth
                            label="Date"
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            InputLabelProps={{
                                shrink: true,
                            }}
                            required
                            sx={{ mb: 2 }}
                        />
                        <Button
                            fullWidth
                            variant="contained"
                            color="primary"
                            type="submit"
                        >
                            Add Expense
                        </Button>
                    </form>
                </Paper>
            </Grid>
            <Grid item xs={12} md={8}>
                <Paper elevation={3} sx={{ p: 2 }}>
                    <Typography variant="h6" gutterBottom>
                        Monthly Expenses
                    </Typography>
                    <Grid container spacing={2} sx={{ mb: 2 }}>
                        <Grid item xs={5}>
                            <TextField
                                fullWidth
                                select
                                label="Month"
                                value={searchMonth}
                                onChange={(e) => setSearchMonth(e.target.value)}
                            >
                                {[...Array(12).keys()].map(m => (
                                    <MenuItem key={m + 1} value={m + 1}>
                                        {new Date(0, m).toLocaleString('default', { month: 'long' })}
                                    </MenuItem>
                                ))}
                            </TextField>
                        </Grid>
                        <Grid item xs={5}>
                            <TextField
                                fullWidth
                                label="Year"
                                type="number"
                                value={searchYear}
                                onChange={(e) => setSearchYear(e.target.value)}
                            />
                        </Grid>
                        <Grid item xs={2}>
                            <Button
                                fullWidth
                                variant="contained"
                                onClick={handleSearch}
                                sx={{ height: '100%' }}
                            >
                                Search
                            </Button>
                        </Grid>
                    </Grid>
                    <TableContainer>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Category</TableCell>
                                    <TableCell>Amount</TableCell>
                                    <TableCell>Date</TableCell>
                                    <TableCell>Comments</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {expenses && expenses.length > 0 ? (
                                    expenses.map((expense) => (
                                        <TableRow key={expense._id}>
                                            <TableCell>{expense.category}</TableCell>
                                            <TableCell>{expense.amount}</TableCell>
                                            <TableCell>{new Date(expense.date).toLocaleDateString()}</TableCell>
                                            <TableCell>{expense.comments}</TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={4} align="center">
                                            No expenses found for this month.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Paper>
            </Grid>
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Grid>
    );
};

export default AddExpense;
