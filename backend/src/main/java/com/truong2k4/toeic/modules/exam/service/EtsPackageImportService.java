package com.truong2k4.toeic.modules.exam.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.truong2k4.toeic.common.exception.BusinessException;
import com.truong2k4.toeic.modules.exam.dto.EtsPackageImportResponse;
import com.truong2k4.toeic.modules.exam.entity.*;
import com.truong2k4.toeic.modules.exam.repository.*;
import java.time.Instant;
import java.util.*;
import java.util.zip.ZipInputStream;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

/** Imports validated ETS ZIP packages without exposing the server-only solution data. */
@Service
@RequiredArgsConstructor
public class EtsPackageImportService {
  private final ObjectMapper objectMapper;
  private final ExamRepository exams;
  private final ExamCatalogRepository catalogs;
  private final ExamReleaseRepository releases;
  private final ExamQuestionRepository questionsRepository;
  private final ExamPassageSetRepository passageSetsRepository;
  private final ExamSolutionRepository solutionsRepository;

  public EtsPackageImportResponse importPackage(MultipartFile publicPackage, MultipartFile adminPackage, String importedBy) {
    assertZip(publicPackage, "publicPackage");
    assertZip(adminPackage, "adminPackage");
    Map<String, Object> test = zipJson(publicPackage, new TypeReference<>() {}, "data/test.json");
    List<Map<String, Object>> questions = zipJson(publicPackage, new TypeReference<>() {}, "data/questions.json");
    List<Map<String, Object>> passageSets = zipJson(publicPackage, new TypeReference<>() {}, "data/passage_sets.json");
    List<Map<String, Object>> solutions = zipJson(adminPackage, new TypeReference<>() {}, "data/solutions.json", "output/solutions.json");
    Map<String, Object> adminTest = zipJson(adminPackage, new TypeReference<>() {}, "data/test.json", "output/test.json");
    String testId = stringValue(test.get("id"));
    if (testId.isBlank() || !testId.equals(stringValue(adminTest.get("id")))) throw new BusinessException("ETS_PACKAGE_MISMATCH", "Hai file ZIP không thuộc cùng một đề thi");
    if (!"production_ready".equals(stringValue(test.get("review_status")))) throw new BusinessException("ETS_PUBLIC_NOT_READY", "Gói public chưa ở trạng thái production_ready");
    validateContent(testId, questions, passageSets, solutions);

    String releaseId = testId + ":" + UUID.randomUUID();
    Instant importedAt = Instant.now();
    releases.save(ExamRelease.builder().id(releaseId).testId(testId).test(test).status("ready").importedBy(importedBy).importedAt(importedAt).build());
    questionsRepository.saveAll(questions.stream().map(question -> ExamQuestion.builder().id(releaseId + ":" + stringValue(question.get("id"))).testId(testId).releaseId(releaseId).questionId(stringValue(question.get("id"))).number(intValue(question.get("number"))).part(intValue(question.get("part"))).question(question).importedAt(importedAt).build()).toList());
    passageSetsRepository.saveAll(passageSets.stream().map(passage -> ExamPassageSet.builder().id(releaseId + ":" + stringValue(passage.get("id"))).testId(testId).releaseId(releaseId).passageSet(passage).importedAt(importedAt).build()).toList());
    Map<String, Map<String, Object>> questionsById = new HashMap<>();
    questions.forEach(question -> questionsById.put(stringValue(question.get("id")), question));
    solutionsRepository.saveAll(solutions.stream().map(solution -> {
      Map<String, Object> question = questionsById.get(stringValue(solution.get("question_id")));
      return ExamSolution.builder().id(releaseId + ":" + stringValue(solution.get("question_id"))).testId(testId).releaseId(releaseId).questionId(stringValue(solution.get("question_id"))).number(intValue(solution.get("number"))).part(intValue(question.get("part"))).correctAnswer(stringValue(solution.get("correct_answer"))).solution(solution).importedAt(importedAt).build();
    }).toList());
    catalogs.save(ExamCatalog.builder().id(testId).activeReleaseId(releaseId).updatedAt(importedAt).build());
    Exam exam = upsertCatalogueExam(test, testId, questions.size(), importedAt, importedBy);
    return new EtsPackageImportResponse(testId, releaseId, exam.getId(), questions.size(), passageSets.size(), solutions.size());
  }

  private Exam upsertCatalogueExam(Map<String, Object> test, String testId, int questionCount, Instant importedAt, String importedBy) {
    Exam exam = exams.findBySlug(testId).orElseGet(Exam::new);
    exam.setTitle(stringValue(test.get("title"))); exam.setSlug(testId); exam.setDescription("ETS 2026 Reading · Part 5–7 · " + questionCount + " câu");
    exam.setExamType(ExamType.READING_TEST); exam.setDurationMinutes(75); exam.setTotalQuestions(questionCount); exam.setStatus(ExamStatus.PUBLISHED);
    exam.setCreatedBy(importedBy); exam.setPublishedAt(importedAt);
    return exams.save(exam);
  }

  private <T> T zipJson(MultipartFile file, TypeReference<T> target, String... acceptedPaths) {
    Set<String> expected = Set.of(acceptedPaths);
    try (ZipInputStream archive = new ZipInputStream(file.getInputStream())) {
      java.util.zip.ZipEntry entry;
      while ((entry = archive.getNextEntry()) != null) if (!entry.isDirectory() && expected.contains(entry.getName())) return objectMapper.readValue(archive, target);
    } catch (java.io.IOException exception) { throw new BusinessException("ETS_PACKAGE_READ_FAILED", "Không thể đọc nội dung file ZIP ETS"); }
    throw new BusinessException("ETS_PACKAGE_INVALID", "File ZIP không có dữ liệu yêu cầu: " + String.join(" hoặc ", acceptedPaths));
  }

  private void assertZip(MultipartFile file, String field) {
    if (file == null || file.isEmpty() || file.getOriginalFilename() == null || !file.getOriginalFilename().toLowerCase(Locale.ROOT).endsWith(".zip")) throw new BusinessException("ETS_PACKAGE_INVALID", field + " phải là file ZIP");
    if (file.getSize() > 55L * 1024 * 1024) throw new BusinessException("ETS_PACKAGE_TOO_LARGE", "Mỗi file ZIP ETS không được vượt quá 55 MB");
  }

  private void validateContent(String testId, List<Map<String, Object>> questions, List<Map<String, Object>> passageSets, List<Map<String, Object>> solutions) {
    if (questions.isEmpty() || passageSets.isEmpty() || solutions.isEmpty()) throw new BusinessException("ETS_PACKAGE_EMPTY", "Dữ liệu ETS không được để trống");
    Map<String, Map<String, Object>> byQuestionId = new HashMap<>();
    for (Map<String, Object> question : questions) { String id = stringValue(question.get("id")); if (id.isBlank() || byQuestionId.putIfAbsent(id, question) != null) throw new BusinessException("ETS_PACKAGE_INVALID", "Question ID bị thiếu hoặc trùng lặp"); }
    if (solutions.size() != questions.size()) throw new BusinessException("ETS_PACKAGE_MISMATCH", "Số đáp án không khớp số câu hỏi public");
    Set<String> solved = new HashSet<>();
    for (Map<String, Object> solution : solutions) {
      String questionId = stringValue(solution.get("question_id")); Map<String, Object> question = byQuestionId.get(questionId);
      if (question == null || !solved.add(questionId)) throw new BusinessException("ETS_PACKAGE_MISMATCH", "Đáp án không khớp với câu hỏi public");
      Object rawOptions = question.get("options");
      boolean answerExists = rawOptions instanceof List<?> options && options.stream().anyMatch(option -> option instanceof Map<?, ?> map && stringValue(map.get("label")).equals(stringValue(solution.get("correct_answer"))));
      if (!answerExists) throw new BusinessException("ETS_PACKAGE_INVALID", "Đáp án không hợp lệ cho " + questionId);
    }
    for (Map<String, Object> passage : passageSets) if (!testId.equals(stringValue(passage.get("test_id")))) throw new BusinessException("ETS_PACKAGE_MISMATCH", "Passage set không thuộc đề thi public");
  }

  private String stringValue(Object value) { return value instanceof String string ? string.trim() : ""; }
  private int intValue(Object value) { return value instanceof Number number ? number.intValue() : 0; }
}
