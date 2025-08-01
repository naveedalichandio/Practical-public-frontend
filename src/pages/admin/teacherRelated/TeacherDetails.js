import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, Button, Collapse, Container, Tab, Table, TableBody, TableHead, Typography, TextField } from '@mui/material';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { getTeacherDetails, updateTeacher } from '../../../redux/teacherRelated/teacherHandle';
import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';
import { StyledTableCell, StyledTableRow } from '../../../components/styles';
import Popup from '../../../components/Popup';

const TeacherDetails = () => {
    const navigate = useNavigate();
    const params = useParams();
    const dispatch = useDispatch();

    const teacherID = params.id;
    const { loading, teacherDetails, error } = useSelector((state) => state.teacher);

    const [value, setValue] = useState('1');
    const [salaryStatus, setSalaryStatus] = useState('');
    const [showEditForm, setShowEditForm] = useState(false);
    const [message, setMessage] = useState("");
    const [showPopup, setShowPopup] = useState(false);

    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [dob, setDob] = useState('');
    const [addressText, setAddressText] = useState('');
    const [salary, setSalary] = useState('');

    useEffect(() => {
        dispatch(getTeacherDetails(teacherID));
    }, [dispatch, teacherID]);

    useEffect(() => {
        if (teacherDetails) {
            setName(teacherDetails.name || '');
            setPhone(teacherDetails.phone || '');
            setEmail(teacherDetails.email || '');
            setDob(teacherDetails.dateOfBirth ? teacherDetails.dateOfBirth.substring(0, 10) : '');
            setAddressText(teacherDetails.address || '');
            setSalaryStatus(teacherDetails.salaryStatus || 'Unpaid');
            setSalary(teacherDetails.salary || '');
        }
    }, [teacherDetails]);

    const handleTabChange = (event, newValue) => {
        setValue(newValue);
    };

    const handleSalaryAmountUpdate = () => {
        const fields = {
            salary: salary,
        }
        dispatch(updateTeacher(fields, teacherID)).then(() => {
            dispatch(getTeacherDetails(teacherID));
            setMessage("Salary updated successfully.");
            setShowPopup(true);
        }).catch((err) => {
            console.error(err);
            setMessage("Something went wrong.");
            setShowPopup(true);
        });
    };

    const handleSalaryStatusChange = () => {
        const newStatus = salaryStatus === 'Paid' ? 'Unpaid' : 'Paid';
        const fields = {
            salaryStatus: newStatus,
        }
        dispatch(updateTeacher(fields, teacherID)).then(() => {
            dispatch(getTeacherDetails(teacherID));
            setMessage("Salary status updated successfully.");
            setShowPopup(true);
        }).catch((err) => {
            console.error(err);
            setMessage("Something went wrong.");
            setShowPopup(true);
        });
    };

    const submitHandler = (e) => {
        e.preventDefault();
        const fields = {
            name,
            phone,
            email,
            dateOfBirth:dob,
            address: addressText,
            school: teacherDetails?.school?._id,
            teachSclass: teacherDetails?.teachSclass?._id,
            teachSubject: teacherDetails?.teachSubject?._id
        };
        dispatch(updateTeacher(fields, teacherID)).then(() => {
            dispatch(getTeacherDetails(teacherID));
            setMessage("Details updated successfully.");
            setShowPopup(true);
        }).catch((err) => {
            console.error(err);
            setMessage("Something went wrong.");
            setShowPopup(true);
        });
    };

    const handleAddSubject = () => {
        navigate(`/Admin/teachers/choosesubject/${teacherDetails?.teachSclass?._id}/${teacherID}`);
    };

    return (
        <>
            {loading ? (
                <div>Loading...</div>
            ) : (
                <Box sx={{ width: '100%', typography: 'body1' }}>
                    <TabContext value={value}>
                        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                            <TabList onChange={handleTabChange}>
                                <Tab label="Details" value="1" />
                                <Tab label="Subject Info" value="2" />
                                <Tab label="Salary" value="3" />
                            </TabList>
                        </Box>
                        <Container sx={{ mt: 4 }}>
                            <TabPanel value="1">
                                <Typography variant="h5" gutterBottom>Teacher Details</Typography>
                                <Table>
                                    <TableBody>
                                        <StyledTableRow>
                                            <StyledTableCell>Name</StyledTableCell>
                                            <StyledTableCell>{teacherDetails?.name}</StyledTableCell>
                                        </StyledTableRow>
                                        <StyledTableRow>
                                            <StyledTableCell>Phone</StyledTableCell>
                                            <StyledTableCell>{teacherDetails?.phone || 'N/A'}</StyledTableCell>
                                        </StyledTableRow>
                                        <StyledTableRow>
                                            <StyledTableCell>Salary</StyledTableCell>
                                            <StyledTableCell>{teacherDetails?.salary || 'N/A'}</StyledTableCell>
                                        </StyledTableRow>
                                        <StyledTableRow>
                                            <StyledTableCell>Salary status</StyledTableCell>
                                            <StyledTableCell>{teacherDetails?.salaryStatus || 'N/A'}</StyledTableCell>
                                        </StyledTableRow>
                                        <StyledTableRow>
                                            <StyledTableCell>Email</StyledTableCell>
                                            <StyledTableCell>{teacherDetails?.email || 'N/A'}</StyledTableCell>
                                        </StyledTableRow>
                                        <StyledTableRow>
                                            <StyledTableCell>Date of Birth</StyledTableCell>
                                            <StyledTableCell>{teacherDetails?.dateOfBirth ? new Date(teacherDetails.dateOfBirth).toISOString().split('T')[0] : 'N/A'}</StyledTableCell>
                                        </StyledTableRow>
                                        <StyledTableRow>
                                            <StyledTableCell>Address</StyledTableCell>
                                            <StyledTableCell>{teacherDetails?.address || 'N/A'}</StyledTableCell>
                                        </StyledTableRow>
                                    </TableBody>
                                </Table>
                                <br />
                                <Button variant="contained" sx={styles.styledButton} onClick={() => setShowEditForm(!showEditForm)}>
                                    {showEditForm ? <KeyboardArrowUp /> : <KeyboardArrowDown />} Edit Details
                                </Button>
                                <Collapse in={showEditForm} timeout="auto" unmountOnExit>
                                    <Box component="form" onSubmit={submitHandler} sx={{ mt: 2 }}>
                                        <TextField fullWidth label="Name" value={name} onChange={(e) => setName(e.target.value)} required sx={{ mb: 2 }} />
                                        <TextField fullWidth label="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} sx={{ mb: 2 }} />
                                        <TextField fullWidth label="Email" value={email} onChange={(e) => setEmail(e.target.value)} sx={{ mb: 2 }} />
                                        <TextField fullWidth label="DOB" type="date" value={dob} onChange={(e) => setDob(e.target.value)} sx={{ mb: 2 }} InputLabelProps={{ shrink: true }} />
                                        <TextField fullWidth multiline rows={3} label="Address" value={addressText} onChange={(e) => setAddressText(e.target.value)} sx={{ mb: 2 }} />
                                        <Button variant="contained" type="submit" sx={styles.attendanceButton}>Update</Button>
                                    </Box>
                                </Collapse>
                            </TabPanel>

                            <TabPanel value="2">
                                <Typography variant="h5" gutterBottom>Teaching Info</Typography>
                                <Table>
                                    <TableHead>
                                        <StyledTableRow>
                                            <StyledTableCell>Class</StyledTableCell>
                                            <StyledTableCell>Subject</StyledTableCell>
                                            <StyledTableCell>Sessions</StyledTableCell>
                                        </StyledTableRow>
                                    </TableHead>
                                    <TableBody>
                                        <StyledTableRow>
                                            <StyledTableCell>{teacherDetails?.teachSclass?.sclassName || 'N/A'}</StyledTableCell>
                                            <StyledTableCell>{teacherDetails?.teachSubject?.subName || 'Not Assigned'}</StyledTableCell>
                                            <StyledTableCell>{teacherDetails?.teachSubject?.sessions ?? 'N/A'}</StyledTableCell>
                                        </StyledTableRow>
                                    </TableBody>
                                </Table>
                                {!teacherDetails?.teachSubject?.subName && (
                                    <Button variant="contained" sx={styles.styledButton} onClick={handleAddSubject}>
                                        Add Subject
                                    </Button>
                                )}
                            </TabPanel>
                            <TabPanel value="3">
                                <Typography variant="h5" gutterBottom>Salary Information</Typography>
                                <Table>
                                    <TableBody>
                                        <StyledTableRow>
                                            <StyledTableCell>Salary</StyledTableCell>
                                            <StyledTableCell>
                                                <TextField
                                                    value={salary}
                                                    onChange={(e) => setSalary(e.target.value)}
                                                    type="number"
                                                    InputLabelProps={{
                                                        shrink: true,
                                                    }}
                                                />
                                            </StyledTableCell>
                                        </StyledTableRow>
                                        <StyledTableRow>
                                            <StyledTableCell>Salary Status</StyledTableCell>
                                            <StyledTableCell>{teacherDetails?.salaryStatus}</StyledTableCell>
                                        </StyledTableRow>
                                    </TableBody>
                                </Table>
                                <Button variant="contained" sx={styles.styledButton} onClick={handleSalaryAmountUpdate}>
                                    Update Salary
                                </Button>
                                <Button variant="contained" sx={styles.styledButton} onClick={handleSalaryStatusChange}>
                                    Change Status to {teacherDetails?.salaryStatus === 'Paid' ? 'Unpaid' : 'Paid'}
                                </Button>
                            </TabPanel>
                        </Container>
                    </TabContext>
                </Box>
            )}
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </>
    );
};

export default TeacherDetails;

const styles = {
    styledButton: {
        margin: "20px 0",
        backgroundColor: "#02250b",
        "&:hover": {
            backgroundColor: "#106312",
        }
    },
    attendanceButton: {
        backgroundColor: "#270843",
        "&:hover": {
            backgroundColor: "#3f1068",
        }
    }
};
