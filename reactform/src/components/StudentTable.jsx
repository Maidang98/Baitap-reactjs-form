import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { deleteStudent, editStudent } from '../redux/studentSlice';

const StudentTable = () => {
  const { studentList } = useSelector((state) => state.student);
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState('');

  const handleDelete = (maSV) => {
    if (window.confirm('Bạn có chắc muốn xóa sinh viên này?')) {
      dispatch(deleteStudent(maSV));
    }
  };

  const filteredList = studentList.filter(
    (s) =>
      s.hoTen.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.maSV.includes(searchTerm) ||
      s.email.toLowerCase().includes(searchTerm.toLowerCase())
  );


  return (
    <div>
      <input
        type="text"
        className="form-control mb-3 w-25"
        placeholder="Tìm kiếm sinh viên..."
        onChange={(e) => setSearchTerm(e.target.value)}
      />
  
      {studentList.length === 0 ? (
        <div className="alert alert-warning">
          Hiện tại chưa có dữ liệu sinh viên. Vui lòng thêm mới!
        </div>
      ) : (
        <table className="table">
          <thead className="bg-dark text-white">
            <tr>
              <th>Mã SV</th>
              <th>Họ tên</th>
              <th>Số điện thoại</th>
              <th>Email</th>
              <th></th>
            </tr>
          </thead>
  
          <tbody>
            {filteredList.map((s) => (
              <tr key={s.maSV}>
                <td>{s.maSV}</td>
                <td>{s.hoTen}</td>
                <td>{s.soDienThoai}</td>
                <td>{s.email}</td>
                <td>
                  <button
                    onClick={() => dispatch(editStudent(s))}
                    className="btn btn-info me-2 text-white"
                  >
                    Sửa
                  </button>
  
                  <button
                      onClick={() => handleDelete(s.maSV)}
                      className="btn btn-danger"
                    >
                      Xóa
                    </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default StudentTable;