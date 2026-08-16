package com.deekshitha.studentresultsystem.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.deekshitha.studentresultsystem.entity.Result;
import com.deekshitha.studentresultsystem.entity.Student;

@Repository
public interface ResultRepository extends JpaRepository<Result, Long> {
    Result findByStudent(Student student);
}