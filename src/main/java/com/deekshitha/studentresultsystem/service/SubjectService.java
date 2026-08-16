package com.deekshitha.studentresultsystem.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.deekshitha.studentresultsystem.entity.Subject;
import com.deekshitha.studentresultsystem.repository.SubjectRepository;

@Service
public class SubjectService {

    @Autowired
    private SubjectRepository subjectRepository;

    public List<Subject> getAllSubjects() {
        return subjectRepository.findAll();
    }

    public Subject getSubjectById(Long id) {
        return subjectRepository.findById(id).orElse(null);
    }

    public Subject createSubject(Subject subject) {
        return subjectRepository.save(subject);
    }

    public Subject updateSubject(Long id, Subject subject) {
        Subject existing = subjectRepository.findById(id).orElse(null);
        if (existing != null) {
            existing.setCode(subject.getCode());
            existing.setName(subject.getName());
            existing.setMaxMarks(subject.getMaxMarks());
            existing.setPassingMarks(subject.getPassingMarks());
            return subjectRepository.save(existing);
        }
        return null;
    }

    public boolean deleteSubject(Long id) {
        if (subjectRepository.existsById(id)) {
            subjectRepository.deleteById(id);
            return true;
        }
        return false;
    }
}