package com.deekshitha.studentresultsystem.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.deekshitha.studentresultsystem.entity.Marks;
import com.deekshitha.studentresultsystem.entity.Student;
import com.deekshitha.studentresultsystem.repository.MarksRepository;
import com.deekshitha.studentresultsystem.repository.StudentRepository;

@Service
public class MarksService {

    @Autowired
    private MarksRepository marksRepository;

    @Autowired
    private StudentRepository studentRepository;

    public List<Marks> getAllMarks() {
        return marksRepository.findAll();
    }

    public List<Marks> getMarksByStudentId(Long studentId) {
        Student student = studentRepository.findById(studentId).orElse(null);
        if (student != null) {
            return marksRepository.findByStudent(student);
        }
        return null;
    }

    public Marks addMarks(Marks marks) {
        return marksRepository.save(marks);
    }

    public Marks updateMarks(Long id, Marks marks) {
        Marks existing = marksRepository.findById(id).orElse(null);
        if (existing != null) {
            existing.setMarksObtained(marks.getMarksObtained());
            return marksRepository.save(existing);
        }
        return null;
    }

    public boolean deleteMarks(Long id) {
        if (marksRepository.existsById(id)) {
            marksRepository.deleteById(id);
            return true;
        }
        return false;
    }
}