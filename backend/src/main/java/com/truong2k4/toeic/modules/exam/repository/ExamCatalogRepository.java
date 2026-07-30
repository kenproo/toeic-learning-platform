package com.truong2k4.toeic.modules.exam.repository;

import com.truong2k4.toeic.modules.exam.entity.ExamCatalog;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ExamCatalogRepository extends MongoRepository<ExamCatalog, String> {}
