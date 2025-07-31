import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addExpense } from '../../../redux/expenseRelated/expenseHandle';
import {
    Button,
    TextField,
    MenuItem,
    Grid,
    Paper,
    Typography
} from '@mui/material';
import Popup from '../../../components/Popup';

const AddExpense = () => {
    const dispatch = useDispatch();
    const { currentUser } = useSelector((state) => state.user);

    const [category, setCategory] = useState('');
    const [amount, setAmount] = useState('');
    const [comments, setComments] = useState('');
    const [date, setDate] = useState('');
    const [message, setMessage] = useState("");
    const [showPopup, setShowPopup] = useState(false);

    const categories = [
        'Administrative & General expenses',
        'Marketing & Admission',
        'Maintenance & Repairs',
        'Facilities & operations',
        'Others'
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        const expenseData = {
            category,
            amount,
            comments,
            date,
            school: currentUser._id
        };
        dispatch(addExpense(expenseData)).then((response) => {
            setMessage("Expense added successfully!");
            setShowPopup(true);
            setCategory('');
            setAmount('');
            setComments('');
            setDate('');
        }).catch((error) => {
            setMessage("Failed to add expense. Please try again.");
            setShowPopup(true);
        });
    };

    return (
        <Grid container justifyContent="center" spacing={3}>
            <Grid item xs={12} sm={8} md={6}>
                <Paper elevation={3} sx={{ p: 4 }}>
                    <Typography variant="h4" align="center" gutterBottom>
                        Add Expense
                    </Typography>
                    <form onSubmit={handleSubmit}>
                        <Grid container spacing={2}>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    select
                                    label="Category"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    required
                                >
                                    {categories.map((option) => (
                                        <MenuItem key={option} value={option}>
                                            {option}
                                        </MenuItem>
                                    ))}
                                </TextField>
                            </Grid>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Amount"
                                    type="number"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    required
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Comments"
                                    multiline
                                    rows={4}
                                    value={comments}
                                    onChange={(e) => setComments(e.target.value)}
                                />
                            </Grid>
                            <Grid item xs={12}>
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
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <Button
                                    fullWidth
                                    variant="contained"
                                    color="primary"
                                    type="submit"
                                >
                                    Add Expense
                                </Button>
                            </Grid>
                        </Grid>
                    </form>
                </Paper>
            </Grid>
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Grid>
    );
};

export default AddExpense;
