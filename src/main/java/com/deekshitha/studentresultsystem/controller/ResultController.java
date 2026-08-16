package com.deekshitha.studentresultsystem.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.deekshitha.studentresultsystem.entity.Result;
import com.deekshitha.studentresultsystem.entity.Student;
import com.deekshitha.studentresultsystem.repository.ResultRepository;
import com.deekshitha.studentresultsystem.repository.StudentRepository;
import com.deekshitha.studentresultsystem.service.ResultCalculationService;

@RestController
@RequestMapping("/api/results")
@CrossOrigin(origins = "http://localhost:5173")
public class ResultController {

    @Autowired
    private ResultCalculationService resultCalculationService;

    @Autowired
    private ResultRepository resultRepository;

    @Autowired
    private StudentRepository studentRepository;

    @PostMapping("/calculate/{studentId}")
    public Result calculateResult(@PathVariable Long studentId) {
        Student student = studentRepository.findById(studentId).orElse(null);
        if (student != null) {
            return resultCalculationService.calculateResult(student);
        }
        return null;
    }

    @GetMapping("/{studentId}")
    public Result getResult(@PathVariable Long studentId) {
        Student student = studentRepository.findById(studentId).orElse(null);
        if (student != null) {
            return resultRepository.findByStudent(student);
        }
        return null;
    }
}