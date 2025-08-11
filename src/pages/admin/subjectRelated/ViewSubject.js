import React, { useEffect, useState } from 'react';
import { getClassStudents, getSubjectDetails, updateSubject } from '../../../redux/sclassRelated/sclassHandle';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Tab, Container, Typography, BottomNavigation, BottomNavigationAction, Paper, Collapse, Grid, MenuItem, TextField, Table, TableBody } from '@mui/material';
import { BlueButton, GreenButton, PurpleButton } from '../../../components/buttonStyles';
import { getAllTeachers } from '../../../redux/userRelated/userHandle';
import TableTemplate from '../../../components/TableTemplate';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { StyledTableCell, StyledTableRow } from '../../../components/styles';
import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';

import InsertChartIcon from '@mui/icons-material/InsertChart';
import InsertChartOutlinedIcon from '@mui/icons-material/InsertChartOutlined';
import TableChartIcon from '@mui/icons-material/TableChart';
import TableChartOutlinedIcon from '@mui/icons-material/TableChartOutlined';

const ViewSubject = () => {
  const navigate = useNavigate()
  const params = useParams()
  const dispatch = useDispatch();
  const { subloading, subjectDetails, sclassStudents, getresponse, error } = useSelector((state) => state.sclass);
  const { teachersList } = useSelector((state) => state.teacher);
  const { currentUser } = useSelector(state => state.user);

  const { classID, subjectID } = params;

  const [editOpen, setEditOpen] = useState(false);
  const [subName, setSubName] = useState('');
  const [subCode, setSubCode] = useState('');
  const [sessions, setSessions] = useState('');
  const [teacher, setTeacher] = useState('');

  useEffect(() => {
    dispatch(getSubjectDetails(subjectID, "Subject"));
    dispatch(getClassStudents(classID));
    dispatch(getAllTeachers(currentUser._id));
  }, [dispatch, subjectID, classID, currentUser._id]);

  if (error) {
    console.log(error)
  }


  useEffect(() => {
    if (subjectDetails) {
      setSubName(subjectDetails.subName || '');
      setSubCode(subjectDetails.subCode || '');
      setSessions(subjectDetails.sessions || '');
      setTeacher(subjectDetails.teacher?._id || '');
    }
  }, [subjectDetails]);

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(updateSubject(subjectID, {
      subName,
      subCode,
      sessions,
      teacher,
    })).then(() => {
      dispatch(getSubjectDetails(subjectID, "Subject"));
      setEditOpen(false);
    });
  };

  const [value, setValue] = useState('1');

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const [selectedSection, setSelectedSection] = useState('attendance');
  const handleSectionChange = (event, newSection) => {
    setSelectedSection(newSection);
  };

  const studentColumns = [
    { id: 'rollNum', label: 'Roll No.', minWidth: 100 },
    { id: 'name', label: 'Name', minWidth: 170 },
  ]

  const studentRows = sclassStudents.map((student) => {
    return {
      rollNum: student.rollNum,
      name: student.name,
      id: student._id,
    };
  })

  const StudentsAttendanceButtonHaver = ({ row }) => {
    return (
      <>
        <BlueButton
          variant="contained"
          onClick={() => navigate("/Admin/students/student/" + row.id)}
        >
          View
        </BlueButton>
        <PurpleButton
          variant="contained"
          onClick={() =>
            navigate(`/Admin/subject/student/attendance/${row.id}/${subjectID}`)
          }
        >
          Take Attendance
        </PurpleButton>
      </>
    );
  };

  const StudentsMarksButtonHaver = ({ row }) => {
    return (
      <>
        <BlueButton
          variant="contained"
          onClick={() => navigate("/Admin/students/student/" + row.id)}
        >
          View
        </BlueButton>
        <PurpleButton variant="contained"
          onClick={() => navigate(`/Admin/subject/student/marks/${row.id}/${subjectID}`)}>
          Provide Marks
        </PurpleButton>
      </>
    );
  };

  const SubjectStudentsSection = () => {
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

            {selectedSection === 'attendance' &&
              <TableTemplate buttonHaver={StudentsAttendanceButtonHaver} columns={studentColumns} rows={studentRows} />
            }
            {selectedSection === 'marks' &&
              <TableTemplate buttonHaver={StudentsMarksButtonHaver} columns={studentColumns} rows={studentRows} />
            }

            <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0 }} elevation={3}>
              <BottomNavigation value={selectedSection} onChange={handleSectionChange} showLabels>
                <BottomNavigationAction
                  label="Attendance"
                  value="attendance"
                  icon={selectedSection === 'attendance' ? <TableChartIcon /> : <TableChartOutlinedIcon />}
                />
                <BottomNavigationAction
                  label="Marks"
                  value="marks"
                  icon={selectedSection === 'marks' ? <InsertChartIcon /> : <InsertChartOutlinedIcon />}
                />
              </BottomNavigation>
            </Paper>

          </>
        )}
      </>
    )
  }

  const SubjectDetailsSection = () => {
    const numberOfStudents = sclassStudents.length;

     return (
    <>
      <Typography variant="h4" align="center" gutterBottom>
        Subject Details
      </Typography>
      <Table>
        <TableBody>
          <StyledTableRow>
            <StyledTableCell>Subject Name</StyledTableCell>
            <StyledTableCell>{subjectDetails?.subName}</StyledTableCell>
          </StyledTableRow>
          <StyledTableRow>
            <StyledTableCell>Subject Code</StyledTableCell>
            <StyledTableCell>{subjectDetails?.subCode}</StyledTableCell>
          </StyledTableRow>
          <StyledTableRow>
            <StyledTableCell>Sessions</StyledTableCell>
            <StyledTableCell>{subjectDetails?.sessions}</StyledTableCell>
          </StyledTableRow>
          <StyledTableRow>
            <StyledTableCell>Number of Students</StyledTableCell>
            <StyledTableCell>{numberOfStudents}</StyledTableCell>
          </StyledTableRow>
          <StyledTableRow>
            <StyledTableCell>Class Name</StyledTableCell>
            <StyledTableCell>{subjectDetails?.sclassName?.sclassName}</StyledTableCell>
          </StyledTableRow>
          <StyledTableRow>
            <StyledTableCell>Teacher</StyledTableCell>
            <StyledTableCell>
              {subjectDetails?.teacher?.name || (
                <GreenButton variant="contained"
                  onClick={() => navigate("/Admin/teachers/addteacher/" + subjectDetails._id)}>
                  Add Subject Teacher
                </GreenButton>
              )}
            </StyledTableCell>
          </StyledTableRow>
        </TableBody>
      </Table>

      <BlueButton sx={{ mt: 2 }} onClick={() => setEditOpen(!editOpen)}>
        {editOpen ? <KeyboardArrowUp /> : <KeyboardArrowDown />} Edit Subject
      </BlueButton>

      <Collapse in={editOpen} timeout="auto" unmountOnExit>
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
          <TextField
            fullWidth
            label="Subject Name"
            value={subName}
            onChange={(e) => setSubName(e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Subject Code"
            value={subCode}
            onChange={(e) => setSubCode(e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Total Sessions"
            type="number"
            value={sessions}
            onChange={(e) => setSessions(e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            select
            label="Assign Teacher"
            value={teacher}
            onChange={(e) => setTeacher(e.target.value)}
            sx={{ mb: 2 }}
          >
            <MenuItem value="">Select Teacher</MenuItem>
            {teachersList.length && teachersList?.map((teacherItem) => (
              <MenuItem key={teacherItem._id} value={teacherItem._id}>
                {teacherItem.name}
              </MenuItem>
            ))}
          </TextField>

          <GreenButton type="submit" variant="contained">
            Update Subject
          </GreenButton>
        </Box>
      </Collapse>
    </>
  );
  }

  return (
    <>
      {subloading ?
        < div > Loading...</div >
        :
        <>
          <Box sx={{ width: '100%', typography: 'body1', }} >
            <TabContext value={value}>
              <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <TabList onChange={handleChange} sx={{ position: 'fixed', width: '100%', bgcolor: 'background.paper', zIndex: 1 }}>
                  <Tab label="Details" value="1" />
                  <Tab label="Students" value="2" />
                </TabList>
              </Box>
              <Container sx={{ marginTop: "3rem", marginBottom: "4rem" }}>
                <TabPanel value="1">
                  <SubjectDetailsSection />
                </TabPanel>
                <TabPanel value="2">
                  <SubjectStudentsSection />
                </TabPanel>
              </Container>
            </TabContext>
          </Box>
        </>
      }
    </>
  )
}

export default ViewSubject
