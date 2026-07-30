package com.truong2k4.toeic.modules.attempt.repository;

import com.truong2k4.toeic.modules.attempt.entity.ExamAttempt;
import java.util.List;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ExamAttemptRepository extends MongoRepository<ExamAttempt, String> {
  List<ExamAttempt> findByUserIdOrderByCreatedAtDesc(String userId);
}
