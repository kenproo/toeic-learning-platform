package com.truong2k4.toeic.modules.exam.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.truong2k4.toeic.common.exception.BusinessException;
import com.truong2k4.toeic.common.exception.ResourceNotFoundException;
import com.truong2k4.toeic.modules.exam.dto.*;
import com.truong2k4.toeic.modules.exam.entity.*;
import com.truong2k4.toeic.modules.exam.repository.ExamRepository;
import java.text.Normalizer;
import java.time.Instant;
import java.util.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

/** Owns the exam catalogue and its simple JSON metadata import. */
@Service
@RequiredArgsConstructor
public class ExamService {
  private static final long MAX_IMPORT_BYTES = 5 * 1024 * 1024;
  private final ExamRepository exams;
  private final ObjectMapper objectMapper;

  public Page<ExamResponse> listPublished(int page, int size) {
    return exams.findByStatus(ExamStatus.PUBLISHED, PageRequest.of(page, Math.min(Math.max(size, 1), 100), Sort.by("publishedAt").descending()))
      .map(ExamResponse::from);
  }

  public ExamResponse published(String id) {
    Exam exam = exams.findById(id).filter(value -> value.getStatus() == ExamStatus.PUBLISHED)
      .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy đề thi"));
    return ExamResponse.from(exam);
  }

  public AdminDashboardResponse adminDashboard() {
    return new AdminDashboardResponse(exams.count(), exams.countByStatus(ExamStatus.PUBLISHED), exams.countByStatus(ExamStatus.DRAFT),
      exams.findTop5ByOrderByCreatedAtDesc().stream().map(ExamResponse::from).toList());
  }

  public ExamImportResponse importExams(MultipartFile file, String importedBy) {
    if (file == null || file.isEmpty()) throw new BusinessException("IMPORT_FILE_REQUIRED", "Vui lòng chọn file JSON chứa dữ liệu");
    if (file.getSize() > MAX_IMPORT_BYTES) throw new BusinessException("IMPORT_FILE_TOO_LARGE", "File import không được vượt quá 5 MB");
    if (file.getOriginalFilename() == null || !file.getOriginalFilename().toLowerCase(Locale.ROOT).endsWith(".json")) throw new BusinessException("IMPORT_FILE_INVALID", "Chỉ hỗ trợ file .json");
    List<ExamImportItem> items = parseImport(file);
    if (items.isEmpty()) throw new BusinessException("IMPORT_EMPTY", "File JSON chưa có đề thi để import");
    if (items.size() > 100) throw new BusinessException("IMPORT_TOO_MANY_EXAMS", "Mỗi lần chỉ có thể import tối đa 100 đề thi");

    List<Exam> imported = new ArrayList<>();
    Set<String> importedSlugs = new HashSet<>();
    for (int index = 0; index < items.size(); index++) {
      ExamImportItem item = items.get(index);
      String label = "Đề thi dòng " + (index + 1);
      if (item == null || item.title() == null || item.title().isBlank()) throw new BusinessException("IMPORT_INVALID_EXAM", label + " cần có title");
      if (item.durationMinutes() == null || item.durationMinutes() < 1 || item.totalQuestions() == null || item.totalQuestions() < 1) throw new BusinessException("IMPORT_INVALID_EXAM", label + " cần có durationMinutes và totalQuestions lớn hơn 0");
      String slug = slugify(item.slug() == null || item.slug().isBlank() ? item.title() : item.slug());
      if (slug.isBlank()) throw new BusinessException("IMPORT_INVALID_EXAM", label + " có slug không hợp lệ");
      if (!importedSlugs.add(slug) || exams.existsBySlug(slug)) throw new BusinessException("IMPORT_DUPLICATE_SLUG", "Slug '" + slug + "' đã tồn tại");
      ExamStatus status = item.status() == null ? ExamStatus.DRAFT : item.status();
      imported.add(Exam.builder().title(item.title().trim()).slug(slug).description(blankToNull(item.description()))
        .examType(item.examType() == null ? ExamType.FULL_TEST : item.examType()).durationMinutes(item.durationMinutes()).totalQuestions(item.totalQuestions())
        .status(status).thumbnailUrl(blankToNull(item.thumbnailUrl())).questionGroupIds(item.questionGroupIds() == null ? List.of() : item.questionGroupIds().stream().filter(Objects::nonNull).toList())
        .createdBy(importedBy).publishedAt(status == ExamStatus.PUBLISHED ? Instant.now() : null).build());
    }
    List<ExamResponse> saved = exams.saveAll(imported).stream().map(ExamResponse::from).toList();
    return new ExamImportResponse(saved.size(), saved);
  }

  private List<ExamImportItem> parseImport(MultipartFile file) {
    try {
      JsonNode root = objectMapper.readTree(file.getBytes());
      JsonNode entries = root != null && root.isArray() ? root : root == null ? null : root.get("exams");
      if (entries == null || !entries.isArray()) throw new BusinessException("IMPORT_INVALID_FORMAT", "JSON phải là mảng đề thi hoặc object có thuộc tính exams");
      List<ExamImportItem> items = new ArrayList<>();
      for (JsonNode entry : entries) items.add(objectMapper.treeToValue(entry, ExamImportItem.class));
      return items;
    } catch (JsonProcessingException exception) {
      throw new BusinessException("IMPORT_INVALID_JSON", "Không đọc được file JSON. Vui lòng kiểm tra lại định dạng");
    } catch (java.io.IOException exception) {
      throw new BusinessException("IMPORT_READ_FAILED", "Không thể đọc file import");
    }
  }

  private String slugify(String value) {
    String normalized = Normalizer.normalize(value, Normalizer.Form.NFD).replaceAll("\\p{M}", "").toLowerCase(Locale.ROOT).replace('đ', 'd');
    return normalized.replaceAll("[^a-z0-9]+", "-").replaceAll("(^-|-$)", "");
  }

  private String blankToNull(String value) { return value == null || value.isBlank() ? null : value.trim(); }
}
