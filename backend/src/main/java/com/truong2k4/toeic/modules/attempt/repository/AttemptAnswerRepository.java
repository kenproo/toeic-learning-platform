package com.truong2k4.toeic.modules.attempt.repository;

import com.truong2k4.toeic.modules.attempt.entity.AttemptAnswer;
import java.util.List;
import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface AttemptAnswerRepository extends MongoRepository<AttemptAnswer, String> {
  List<AttemptAnswer> findByAttemptId(String attemptId);
  long countByAttemptId(String attemptId);
  Optional<AttemptAnswer> findByAttemptIdAndQuestionId(String attemptId, String questionId);
}
