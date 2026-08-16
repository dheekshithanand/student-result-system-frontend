package com.deekshitha.studentresultsystem.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.deekshitha.studentresultsystem.entity.Marks;
import com.deekshitha.studentresultsystem.entity.Student;
import com.deekshitha.studentresultsystem.entity.Subject;

@Repository
public interface MarksRepository extends JpaRepository<Marks, Long> {
    List<Marks> findByStudent(Student student);
    List<Marks> findBySubject(Subject subject);
}