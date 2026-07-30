package com.truong2k4.toeic.modules.exam.repository;

import com.truong2k4.toeic.modules.exam.entity.ExamPassageSet;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ExamPassageSetRepository extends MongoRepository<ExamPassageSet, String> {}
