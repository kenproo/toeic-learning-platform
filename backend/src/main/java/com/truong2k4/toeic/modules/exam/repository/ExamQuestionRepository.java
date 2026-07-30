package com.truong2k4.toeic.modules.exam.repository;

import com.truong2k4.toeic.modules.exam.entity.ExamQuestion;
import java.util.List;
import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ExamQuestionRepository extends MongoRepository<ExamQuestion, String> {
  long countByReleaseId(String releaseId);
  List<ExamQuestion> findByReleaseIdOrderByNumberAsc(String releaseId);
  Optional<ExamQuestion> findByReleaseIdAndQuestionId(String releaseId, String questionId);
}
