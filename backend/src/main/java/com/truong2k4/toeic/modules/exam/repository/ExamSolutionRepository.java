package com.truong2k4.toeic.modules.exam.repository;

import com.truong2k4.toeic.modules.exam.entity.ExamSolution;
import java.util.List;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ExamSolutionRepository extends MongoRepository<ExamSolution, String> {
  List<ExamSolution> findByReleaseId(String releaseId);
}
