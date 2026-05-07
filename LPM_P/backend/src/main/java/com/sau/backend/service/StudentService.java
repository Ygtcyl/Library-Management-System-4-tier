package com.sau.backend.service;

import com.sau.backend.dtos.StudentDTO;
import com.sau.backend.model.Student;

import java.util.List;

public interface StudentService {
    public List<StudentDTO> getAllStudents();
    public StudentDTO getStudentById(Long id);
    public Student getStudentEntityById(Long id);
    public StudentDTO createStudent(Student student);
    public StudentDTO updateStudent(Long id, Student student);
    public void deleteStudent(Long id);
}