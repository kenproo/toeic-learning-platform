package com.truong2k4.toeic.modules.result.repository;

import com.truong2k4.toeic.modules.result.entity.ExamResult;
import java.util.List;
import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ExamResultRepository extends MongoRepository<ExamResult, String> {
  Optional<ExamResult> findByAttemptId(String attemptId);
  List<ExamResult> findByUserIdOrderByCreatedAtDesc(String userId);
}
