package com.truong2k4.toeic.modules.exam.repository;

import com.truong2k4.toeic.modules.exam.entity.*;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.*;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ExamRepository extends MongoRepository<Exam, String> {
  Page<Exam> findByStatus(ExamStatus status, Pageable pageable);
  Optional<Exam> findBySlug(String slug);
  boolean existsBySlug(String slug);
  long countByStatus(ExamStatus status);
  List<Exam> findTop5ByOrderByCreatedAtDesc();
}
