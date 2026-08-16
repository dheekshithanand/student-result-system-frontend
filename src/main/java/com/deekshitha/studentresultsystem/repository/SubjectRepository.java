package com.deekshitha.studentresultsystem.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.deekshitha.studentresultsystem.entity.Subject;

@Repository
public interface SubjectRepository extends JpaRepository<Subject, Long> {
}