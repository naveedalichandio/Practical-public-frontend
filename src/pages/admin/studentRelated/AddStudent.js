import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  MenuItem,
  Button,
  CircularProgress,
  Paper
} from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../../../redux/userRelated/userHandle';
import Popup from '../../../components/Popup';
import { underControl } from '../../../redux/userRelated/userSlice';
import { getAllSclasses } from '../../../redux/sclassRelated/sclassHandle';

const AddStudent = ({ situation }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const params = useParams();

  const { status, currentUser, response, error } = useSelector((state) => state.user);
  const { sclassesList } = useSelector((state) => state.sclass);

  const [name, setName] = useState('');
  const [rollNum, setRollNum] = useState('');
  const [password, setPassword] = useState('');
  const [className, setClassName] = useState('');
  const [sclassName, setSclassName] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [phone, setPhone] = useState('');
  const [fees, setFees] = useState('');
  const [age, setAge] = useState('');
  const [dob, setDob] = useState('');
  const [address, setAddress] = useState('');

  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState('');
  const [loader, setLoader] = useState(false);

  const adminID = currentUser._id;
  const role = 'Student';
  const attendance = [];

  useEffect(() => {
    if (situation === 'Class') {
      setSclassName(params.id);
    }
  }, [params.id, situation]);

  useEffect(() => {
    dispatch(getAllSclasses(adminID, 'Sclass'));
  }, [adminID, dispatch]);

  const changeHandler = (event) => {
    const selectedClassName = event.target.value;
    setClassName(selectedClassName);
    const selectedClass = sclassesList.find(
      (cls) => cls.sclassName === selectedClassName
    );
    setSclassName(selectedClass ? selectedClass._id : '');
  };

  const fields = {
    name, rollNum, password, sclassName, adminID, role, attendance,
    fatherName, phone, fees, age, dob, address
  };

  const submitHandler = (event) => {
    event.preventDefault();
    if (!sclassName) {
      setMessage('Please select a class name');
      setShowPopup(true);
    } else {
      setLoader(true);
      dispatch(registerUser(fields, role));
    }
  };

  useEffect(() => {
    if (status === 'added') {
      dispatch(underControl());
      navigate(-1);
    } else if (status === 'failed' || status === 'error') {
      setMessage(status === 'failed' ? response : 'Network Error');
      setShowPopup(true);
      setLoader(false);
    }
  }, [status, navigate, error, response, dispatch]);

  return (
    <>
      <Paper elevation={3} sx={{ maxWidth: 600, mx: 'auto', mt: 5, p: 4 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Add Student
        </Typography>

        <Box
          component="form"
          onSubmit={submitHandler}
          sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
        >
          <TextField
            label="Name"
            variant="outlined"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          {situation === 'Student' && (
            <TextField
              select
              label="Class"
              value={className}
              onChange={changeHandler}
              required
            >
              <MenuItem value="">Select Class</MenuItem>
              {sclassesList.map((cls) => (
                <MenuItem key={cls._id} value={cls.sclassName}>
                  {cls.sclassName}
                </MenuItem>
              ))}
            </TextField>
          )}

          <TextField
            label="Roll Number"
            type="number"
            value={rollNum}
            onChange={(e) => setRollNum(e.target.value)}
            required
          />

          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <TextField
            label="Father's Name"
            value={fatherName}
            onChange={(e) => setFatherName(e.target.value)}
            required
          />

          <TextField
            label="Phone Number"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            // inputProps={{ pattern: '[0-9]{10}' }}
            required
          />

          <TextField
            label="Fees"
            type="number"
            value={fees}
            onChange={(e) => setFees(e.target.value)}
            required
          />

          <TextField
            label="Age"
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
          />

          <TextField
            label="Date of Birth"
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            InputLabelProps={{ shrink: true }}
            required
          />

          <TextField
            label="Address"
            multiline
            rows={3}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />

          <Button
            variant="contained"
            type="submit"
            disabled={loader}
            sx={{ mt: 2, backgroundColor: '#007f5f', '&:hover': { backgroundColor: '#005f46' } }}
          >
            {loader ? <CircularProgress size={24} color="inherit" /> : 'Add Student'}
          </Button>
        </Box>
      </Paper>

      <Popup message={message} showPopup={showPopup} setShowPopup={setShowPopup} />
    </>
  );
};

export default AddStudent;
