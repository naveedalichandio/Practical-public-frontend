import { useEffect, useState } from "react";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom'
import { getClassDetails, getClassStudents, getSubjectList, updateClass, removeStudentFromClass, removeTeacherFromClass, removeAllStudentsFromClass } from "../../../redux/sclassRelated/sclassHandle";
import { deleteUser } from '../../../redux/userRelated/userHandle';
import {
    Box, Container, Typography, Tab, IconButton
} from '@mui/material';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { resetSubjects } from "../../../redux/sclassRelated/sclassSlice";
import { BlueButton, GreenButton, PurpleButton } from "../../../components/buttonStyles";
import TableTemplate from "../../../components/TableTemplate";
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import PersonRemoveIcon from '@mui/icons-material/PersonRemove';
import SpeedDialTemplate from "../../../components/SpeedDialTemplate";
import Popup from "../../../components/Popup";
import DeleteIcon from "@mui/icons-material/Delete";
import PostAddIcon from '@mui/icons-material/PostAdd';
import { getClassTeachers } from '../../../redux/sclassRelated/sclassHandle';

import {
  Table,
  TableBody,
  Collapse,
  TextField,
  Button
} from '@mui/material';
import { StyledTableCell, StyledTableRow } from '../../../components/styles';
import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';

const ClassDetails = () => {
    const params = useParams()
    const navigate = useNavigate()
    const dispatch = useDispatch();
    const { subjectsList, sclassStudents, sclassDetails, loading, error, response, getresponse, sclassTeachers } = useSelector((state) => state.sclass);

    const classID = params.id

    useEffect(() => {
        dispatch(getClassDetails(classID, "Sclass"));
        dispatch(getSubjectList(classID, "ClassSubjects"))
        dispatch(getClassStudents(classID));
        dispatch(getClassTeachers(classID));
    }, [dispatch, classID])

    if (error) {
        console.log(error)
    }

    const [value, setValue] = useState('1');

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");

    const subjectDeleteHandler = (deleteID) => {
        dispatch(deleteUser(deleteID, "Subject"))
            .then(() => {
                dispatch(getSubjectList(classID, "ClassSubjects"));
            });
    };

    const allSubjectsDeleteHandler = () => {
        dispatch(deleteUser(classID, "SubjectsClass"))
            .then(() => {
                dispatch(getSubjectList(classID, "ClassSubjects"));
                dispatch(resetSubjects());
            });
    };

    const studentRemoveHandler = (studentID) => {
        dispatch(removeStudentFromClass(classID, studentID))
            .then(() => {
                dispatch(getClassStudents(classID));
            });
    };

    const teacherRemoveHandler = (teacherID) => {
        dispatch(removeTeacherFromClass(classID, teacherID))
            .then(() => {
                dispatch(getClassTeachers(classID));
            });
    };

    const allStudentsRemoveHandler = () => {
        dispatch(removeAllStudentsFromClass(classID))
            .then(() => {
                dispatch(getClassStudents(classID));
            });
    };

    const subjectColumns = [
        { id: 'name', label: 'Subject Name', minWidth: 170 },
        { id: 'code', label: 'Subject Code', minWidth: 100 },
    ]

    const teacherColumns = [
        { id: 'name', label: 'Name', minWidth: 170 },
        { id: 'email', label: 'Email', minWidth: 170 },
        { id: 'phone', label: 'Phone', minWidth: 120 },
    ];

    const teacherRows = sclassTeachers?.map((teacher) => ({
        name: teacher.name,
        email: teacher.email,
        phone: teacher.phone,
        id: teacher._id,
    })) || [];

    const subjectRows = subjectsList && subjectsList.length > 0 && subjectsList.map((subject) => {
        return {
            name: subject.subName,
            code: subject.subCode,
            id: subject._id,
        };
    })

    const SubjectsButtonHaver = ({ row }) => {
        return (
            <>
                <IconButton onClick={() => subjectDeleteHandler(row.id)}>
                    <DeleteIcon color="error" />
                </IconButton>
                <BlueButton
                    variant="contained"
                    onClick={() => {
                        navigate(`/Admin/class/subject/${classID}/${row.id}`)
                    }}
                >
                    View
                </BlueButton >
            </>
        );
    };

    const subjectActions = [
        {
            icon: <PostAddIcon color="primary" />, name: 'Add New Subject',
            action: () => navigate("/Admin/addsubject/" + classID)
        },
        {
            icon: <DeleteIcon color="error" />, name: 'Delete All Subjects',
            action: () => allSubjectsDeleteHandler()
        }
    ];

    const ClassSubjectsSection = () => {
        return (
            <>
                {response ?
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
                        <GreenButton
                            variant="contained"
                            onClick={() => navigate("/Admin/addsubject/" + classID)}
                        >
                            Add Subjects
                        </GreenButton>
                    </Box>
                    :
                    <>
                        <Typography variant="h5" gutterBottom>
                            Subjects List:
                        </Typography>

                        <TableTemplate buttonHaver={SubjectsButtonHaver} columns={subjectColumns} rows={subjectRows} />
                        <SpeedDialTemplate actions={subjectActions} />
                    </>
                }
            </>
        )
    }

    const studentColumns = [
        { id: 'name', label: 'Name', minWidth: 170 },
        { id: 'rollNum', label: 'Roll Number', minWidth: 100 },
    ]

    const studentRows = sclassStudents.map((student) => {
        return {
            name: student.name,
            rollNum: student.rollNum,
            id: student._id,
        };
    })

    const StudentsButtonHaver = ({ row }) => {
        return (
            <>
                <IconButton onClick={() => studentRemoveHandler(row.id)}>
                    <PersonRemoveIcon color="error" />
                </IconButton>
                <BlueButton
                    variant="contained"
                    onClick={() => navigate("/Admin/students/student/" + row.id)}
                >
                    View
                </BlueButton>
                <PurpleButton
                    variant="contained"
                    onClick={() =>
                        navigate("/Admin/students/student/attendance/" + row.id)
                    }
                >
                    Attendance
                </PurpleButton>
            </>
        );
    };

    const studentActions = [
        {
            icon: <PersonAddAlt1Icon color="primary" />, name: 'Add New Student',
            action: () => navigate("/Admin/class/addstudents/" + classID)
        },
        {
            icon: <PersonRemoveIcon color="error" />, name: 'Delete All Students',
            action: () => allStudentsRemoveHandler()
        },
    ];

    const ClassStudentsSection = () => {
        return (
            <>
                {getresponse ? (
                    <>
                        <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
                            <GreenButton
                                variant="contained"
                                onClick={() => navigate("/Admin/class/addstudents/" + classID)}
                            >
                                Add Students
                            </GreenButton>
                        </Box>
                    </>
                ) : (
                    <>
                        <Typography variant="h5" gutterBottom>
                            Students List:
                        </Typography>

                        <TableTemplate buttonHaver={StudentsButtonHaver} columns={studentColumns} rows={studentRows} />
                        <SpeedDialTemplate actions={studentActions} />
                    </>
                )}
            </>
        )
    }

    const TeachersButtonHaver = ({ row }) => (
        <>  
        <IconButton onClick={() => teacherRemoveHandler(row.id)}>
                    <PersonRemoveIcon color="error" />
        </IconButton>
        <BlueButton
            variant="contained"
            onClick={() => navigate("/Admin/teachers/teacher/" + row.id)}
        >
            View
        </BlueButton>
        </>
        
    );

    const ClassTeachersSection = () => (
        <>
            <Typography variant="h5" gutterBottom>
                Teachers List:
            </Typography>
            {Array.isArray(teacherRows) && teacherRows.length > 0 ? (
                <TableTemplate buttonHaver={TeachersButtonHaver} columns={teacherColumns} rows={teacherRows} />
            ) : (
                <Typography>No teachers assigned to this class.</Typography>
            )}
        </>
    );

    const ClassDetailsSection = () => {
        const numberOfSubjects = subjectsList?.length;
        const numberOfStudents = sclassStudents?.length;
        const numberOfTeachers = sclassTeachers?.length;

         const [editOpen, setEditOpen] = useState(false);
        const [sclassName, setSclassName] = useState('');

        const identifier = 'Sclass'

        useEffect(() => {
            if (sclassDetails) {
            setSclassName(sclassDetails.sclassName || '');
            }
        }, [sclassDetails]);

        const handleSubmit = (e) => {
            e.preventDefault();

            dispatch(updateClass(classID, { sclassName }))
            .then(() => {
                dispatch(getClassDetails(classID, identifier)); // Refresh details
                setEditOpen(false);
            });
        };

        return (
            <>
            <Typography variant="h4" align="center" gutterBottom>
                Class Details
            </Typography>

            <Table>
                <TableBody>
                <StyledTableRow>
                    <StyledTableCell>Class Name</StyledTableCell>
                    <StyledTableCell>{sclassDetails?.sclassName}</StyledTableCell>
                </StyledTableRow>
                <StyledTableRow>
                    <StyledTableCell>Number of Subjects</StyledTableCell>
                    <StyledTableCell>{numberOfSubjects}</StyledTableCell>
                </StyledTableRow>
                <StyledTableRow>
                    <StyledTableCell>Number of Students</StyledTableCell>
                    <StyledTableCell>{numberOfStudents}</StyledTableCell>
                </StyledTableRow>
                <StyledTableRow>
                    <StyledTableCell>Number of Teachers</StyledTableCell>
                    <StyledTableCell>{numberOfTeachers}</StyledTableCell>
                </StyledTableRow>
                </TableBody>
            </Table>

            {/* Action Buttons */}
            <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
                {getresponse && (
                <GreenButton
                    variant="contained"
                    onClick={() => navigate("/Admin/class/addstudents/" + classID)}
                >
                    Add Students
                </GreenButton>
                )}

                {response && (
                <GreenButton
                    variant="contained"
                    onClick={() => navigate("/Admin/addsubject/" + classID)}
                >
                    Add Subjects
                </GreenButton>
                )}

                <Button
                variant="contained"
                sx={{ backgroundColor: '#270843', '&:hover': { backgroundColor: '#3f1068' } }}
                onClick={() => setEditOpen(!editOpen)}
                >
                {editOpen ? <KeyboardArrowUp /> : <KeyboardArrowDown />} Edit Class
                </Button>
            </Box>

            {/* Edit Form */}
            <Collapse in={editOpen} timeout="auto" unmountOnExit>
                <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField
                    fullWidth
                    label="Class Name"
                    value={sclassName}
                    onChange={(e) => setSclassName(e.target.value)}
                    required
                />

                <Button
                    type="submit"
                    variant="contained"
                    sx={{ backgroundColor: '#007f5f', '&:hover': { backgroundColor: '#005f46' } }}
                >
                    Update Class
                </Button>
                </Box>
            </Collapse>
            </>
        );
    }

    return (
        <>
            {loading ? (
                <div>Loading...</div>
            ) : (
                <>
                    <Box sx={{ width: '100%', typography: 'body1', }} >
                        <TabContext value={value}>
                            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                                <TabList onChange={handleChange} sx={{ position: 'fixed', width: '100%', bgcolor: 'background.paper', zIndex: 1 }}>
                                    <Tab label="Details" value="1" />
                                    <Tab label="Subjects" value="2" />
                                    <Tab label="Students" value="3" />
                                    <Tab label="Teachers" value="4" />
                                </TabList>
                            </Box>
                            <Container sx={{ marginTop: "3rem", marginBottom: "4rem" }}>
                                <TabPanel value="1">
                                    <ClassDetailsSection />
                                </TabPanel>
                                <TabPanel value="2">
                                    <ClassSubjectsSection />
                                </TabPanel>
                                <TabPanel value="3">
                                    <ClassStudentsSection />
                                </TabPanel>
                                <TabPanel value="4">
                                    <ClassTeachersSection />
                                </TabPanel>
                            </Container>
                        </TabContext>
                    </Box>
                </>
            )}
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </>
    );
};

export default ClassDetails;
