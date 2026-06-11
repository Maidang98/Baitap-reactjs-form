import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    studentList: JSON.parse(localStorage.getItem('students')) || [],
    studentEdit: null,
  };

const studentSlice = createSlice({
  name: 'student',
  initialState,
  reducers: {
    addStudent: (state, action) => {
        state.studentList.push(action.payload);
      
        localStorage.setItem(
          'students',
          JSON.stringify(state.studentList)
        );
      },
    deleteStudent: (state, action) => {
        state.studentList = state.studentList.filter(
          (s) => s.maSV !== action.payload
        );
      
        localStorage.setItem(
          'students',
          JSON.stringify(state.studentList)
        );
      },
    editStudent: (state, action) => {
      state.studentEdit = action.payload;
    },
    updateStudent: (state, action) => {
        const index = state.studentList.findIndex(
          (s) => s.maSV === action.payload.maSV
        );
      
        if (index !== -1) {
          state.studentList[index] = action.payload;
        }
      
        localStorage.setItem(
          'students',
          JSON.stringify(state.studentList)
        );
      
        state.studentEdit = null;
      },
  }
});

export const { addStudent, deleteStudent, editStudent, updateStudent } = studentSlice.actions;
export default studentSlice.reducer;