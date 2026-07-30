package com.truong2k4.toeic.modules.exam.api;

import com.truong2k4.toeic.common.api.*;
import com.truong2k4.toeic.common.security.SecurityUser;
import com.truong2k4.toeic.modules.exam.dto.*;
import com.truong2k4.toeic.modules.exam.service.ExamService;
import com.truong2k4.toeic.modules.exam.service.EtsPackageImportService;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/v1/admin")
@RequiredArgsConstructor
public class AdminExamController {
  private final ExamService service;
  private final EtsPackageImportService etsImporter;
  private final ApiResponseFactory responses;

  @GetMapping("/dashboard")
  public ResponseEntity<ApiResponse<AdminDashboardResponse>> dashboard(HttpServletRequest request) {
    return ResponseEntity.ok(responses.success(HttpStatus.OK, ResponseCode.SUCCESS, service.adminDashboard(), request));
  }

  @PostMapping(value = "/exams/import", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
  public ResponseEntity<ApiResponse<ExamImportResponse>> importExams(@RequestParam("file") MultipartFile file, @AuthenticationPrincipal SecurityUser user, HttpServletRequest request) {
    ExamImportResponse result = service.importExams(file, user.id());
    return ResponseEntity.status(HttpStatus.CREATED).body(responses.success(HttpStatus.CREATED, ResponseCode.CREATED, result, request));
  }

  @PostMapping(value = "/exams/import-ets-package", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
  public ResponseEntity<ApiResponse<EtsPackageImportResponse>> importEtsPackage(
    @RequestParam("publicPackage") MultipartFile publicPackage,
    @RequestParam("adminPackage") MultipartFile adminPackage,
    @AuthenticationPrincipal SecurityUser user,
    HttpServletRequest request
  ) {
    EtsPackageImportResponse result = etsImporter.importPackage(publicPackage, adminPackage, user.id());
    return ResponseEntity.status(HttpStatus.CREATED).body(responses.success(HttpStatus.CREATED, ResponseCode.CREATED, result, request));
  }
}
