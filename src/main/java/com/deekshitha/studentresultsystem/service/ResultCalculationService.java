package com.deekshitha.studentresultsystem.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.deekshitha.studentresultsystem.entity.Marks;
import com.deekshitha.studentresultsystem.entity.Result;
import com.deekshitha.studentresultsystem.entity.Student;
import com.deekshitha.studentresultsystem.repository.MarksRepository;
import com.deekshitha.studentresultsystem.repository.ResultRepository;

@Service
public class ResultCalculationService {

    @Autowired
    private MarksRepository marksRepository;

    @Autowired
    private ResultRepository resultRepository;

    public Result calculateResult(Student student) {
        List<Marks> marksList = marksRepository.findByStudent(student);

        if (marksList == null || marksList.isEmpty()) {
            return null;
        }

        int totalMarks = 0;
        int maxMarks = 0;
        int passedSubjects = 0;

        for (Marks m : marksList) {
            totalMarks += m.getMarksObtained();
            maxMarks += m.getSubject().getMaxMarks();
            if (m.getMarksObtained() >= m.getSubject().getPassingMarks()) {
                passedSubjects++;
            }
        }

        double percentage = (totalMarks * 100.0) / maxMarks;
        String grade = calculateGrade(percentage);
        String status = (passedSubjects == marksList.size()) ? "PASS" : "FAIL";

        Result result = resultRepository.findByStudent(student);
        if (result == null) {
            result = new Result();
            result.setStudent(student);
        }
        result.setTotalMarks(totalMarks);
        result.setMaxMarks(maxMarks);
        result.setPercentage(percentage);
        result.setGrade(grade);
        result.setStatus(status);

        return resultRepository.save(result);
    }

    private String calculateGrade(double percentage) {
        if (percentage >= 90) return "A";
        if (percentage >= 80) return "B";
        if (percentage >= 70) return "C";
        if (percentage >= 60) return "D";
        return "F";
    }
}