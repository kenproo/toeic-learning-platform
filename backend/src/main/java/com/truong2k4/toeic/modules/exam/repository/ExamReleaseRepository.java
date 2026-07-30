package com.truong2k4.toeic.modules.exam.repository;

import com.truong2k4.toeic.modules.exam.entity.ExamRelease;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ExamReleaseRepository extends MongoRepository<ExamRelease, String> {}
