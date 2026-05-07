package com.sau.backend.controller;

import com.sau.backend.model.Student;
import com.sau.backend.repository.StudentRepository;
import net.sf.jasperreports.engine.*;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.util.ResourceUtils;
import org.springframework.web.bind.annotation.*;

import java.io.File;
import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/student")
public class StudentController {
    @Autowired
    private StudentRepository studentRepository;


    @GetMapping("/student-pdf")
    public ResponseEntity<String> stdPdf() {
        try {
            List<Student> list = studentRepository.findAll();
            String path = "C:/Users/merto/OneDrive/Masaüstü";
            JRBeanCollectionDataSource dataSource = new JRBeanCollectionDataSource(list);
            File file = ResourceUtils.getFile("classpath:std.jrxml");
            JasperReport jasperReport = JasperCompileManager.compileReport(file.getAbsolutePath());
            JasperPrint jasperPrint = JasperFillManager.fillReport(jasperReport, null, dataSource);
            JasperExportManager.exportReportToPdfFile(jasperPrint, path + "/student_raporu.pdf");
            return ResponseEntity.ok("PDF olusturuldu: " + path + "/student_raporu.pdf");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("PDF olusturma hatasi: " + e.getMessage());
        }
    }


    @GetMapping(value="", produces = "application/json")
    public ResponseEntity<List<Student>> getStudents(){
        List<Student> students = studentRepository.findAll();
        return new ResponseEntity<>(students, HttpStatus.OK);
    }

    @GetMapping(value="/get/{id}", produces = "application/json")
    public ResponseEntity<Student> getStudent(@PathVariable Long id){
        if(id == null || id == 0){
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found with id: " + id));

        return new ResponseEntity<>(student, HttpStatus.OK);
    }

    @PostMapping(value="/add", consumes = "application/json", produces = "application/json")
    public ResponseEntity<Student> addStudent(@RequestBody Student student){
        return new ResponseEntity<>(studentRepository.save(student), HttpStatus.CREATED);
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<Student> updateStudent(@PathVariable Long id, @RequestBody Student student){

        if(id == null || id == 0 || student == null){
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
        Student s = studentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found with id: " + id));

        s.setId(id);
        s.setName(student.getName());
        s.setDepartment(student.getDepartment());

        Student updatedStudent = studentRepository.save(s);
        return new ResponseEntity<>(updatedStudent, HttpStatus.OK);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Student> deleteStudent(@PathVariable Long id){
        if(id == null || id == 0){
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
        Student s = studentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found with id: " + id));
        studentRepository.deleteById(id);
        return new ResponseEntity<>(HttpStatus.OK);
    }
}
