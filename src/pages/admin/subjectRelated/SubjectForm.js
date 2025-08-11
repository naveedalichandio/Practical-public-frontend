import React, { useEffect, useState } from "react";
import {
  Button, TextField, Grid, Box, Typography, CircularProgress, MenuItem
} from "@mui/material";
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addStuff, getAllTeachers } from '../../../redux/userRelated/userHandle';
import { underControl } from '../../../redux/userRelated/userSlice';
import Popup from '../../../components/Popup';

const SubjectForm = () => {
  const [subjects, setSubjects] = useState([
    { subName: "", subCode: "", sessions: "", teacher: "" }
  ]);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id: sclassName } = useParams();

  const { status, currentUser, response, error } = useSelector(state => state.user);
  const { teachersList } = useSelector(state => state.teacher);

  console.log("Teachers List:", teachersList);

  const adminID = currentUser._id;
  const address = "Subject";

  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    dispatch(getAllTeachers(adminID));
  }, [dispatch, adminID]);

  const updateSubjectField = (index, field, value) => {
    const updated = [...subjects];
    updated[index][field] = value;
    setSubjects(updated);
  };

  const handleAddSubject = () => {
    setSubjects([...subjects, { subName: "", subCode: "", sessions: "", teacher: "" }]);
  };

  const handleRemoveSubject = (index) => () => {
    const updated = [...subjects];
    updated.splice(index, 1);
    setSubjects(updated);
  };

  const fields = {
    sclassName,
    adminID,
    subjects: subjects.map((subject) => ({
      subName: subject.subName,
      subCode: subject.subCode,
      sessions: subject.sessions || 0,
      teacher: subject.teacher
    })),
  };

  const submitHandler = (event) => {
    event.preventDefault();
    setLoader(true);
    dispatch(addStuff(fields, address));
  };

  useEffect(() => {
    if (status === 'added') {
      dispatch(underControl());
      navigate("/Admin/subjects");
      setLoader(false);
    } else if (status === 'failed') {
      setMessage(response);
      setShowPopup(true);
      setLoader(false);
    } else if (status === 'error') {
      setMessage("Network Error");
      setShowPopup(true);
      setLoader(false);
    }
  }, [status, navigate, error, response, dispatch]);

  return (
    <Box sx={{ maxWidth: 900, mx: "auto", mt: 4, px: 2 }}>
      <Typography variant="h4" gutterBottom textAlign="center">
        Add Subjects to Class
      </Typography>

      <form onSubmit={submitHandler}>
        <Grid container spacing={3}>
          {subjects.map((subject, index) => (
            <React.Fragment key={index}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Subject Name"
                  variant="outlined"
                  value={subject.subName}
                  onChange={(e) => updateSubjectField(index, 'subName', e.target.value)}
                  sx={styles.inputField}
                  required
                />
              </Grid>

              <Grid item xs={12} sm={3}>
                <TextField
                  fullWidth
                  label="Subject Code"
                  variant="outlined"
                  value={subject.subCode}
                  onChange={(e) => updateSubjectField(index, 'subCode', e.target.value)}
                  sx={styles.inputField}
                  required
                />
              </Grid>

              <Grid item xs={12} sm={3}>
                <TextField
                  fullWidth
                  label="Session"
                  variant="outlined"
                  type="number"
                  inputProps={{ min: 0 }}
                  value={subject.sessions}
                  onChange={(e) => updateSubjectField(index, 'sessions', e.target.value)}
                  sx={styles.inputField}
                  required
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  select
                  label="Assign Teacher"
                  value={subject.teacher}
                  onChange={(e) => updateSubjectField(index, 'teacher', e.target.value)}
                  sx={styles.inputField}
                >
                  <MenuItem value="">Select Teacher</MenuItem>
                  {teachersList.length && teachersList.map((teacher) => (
                    <MenuItem key={teacher._id} value={teacher._id}>
                      {teacher.name}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Box display="flex" justifyContent="flex-end" height="100%">
                  {index === 0 ? (
                    <Button variant="outlined" onClick={handleAddSubject}>
                      + Add Subject
                    </Button>
                  ) : (
                    <Button variant="outlined" color="error" onClick={handleRemoveSubject(index)}>
                      - Remove
                    </Button>
                  )}
                </Box>
              </Grid>
            </React.Fragment>
          ))}

          <Grid item xs={12}>
            <Box display="flex" justifyContent="flex-end" mt={2}>
              <Button
                type="submit"
                variant="contained"
                sx={{
                  bgcolor: '#1976d2',
                  '&:hover': { bgcolor: '#115293' },
                  minWidth: 120
                }}
                disabled={loader}
              >
                {loader ? <CircularProgress size={24} color="inherit" /> : "Save"}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </form>

      <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
    </Box>
  );
};

export default SubjectForm;

const styles = {
  inputField: {
    '& .MuiInputLabel-root': {
      color: '#555',
    },
    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: '#ccc',
    },
  },
};
