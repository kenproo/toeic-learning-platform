package com.truong2k4.toeic.modules.result.api;

import com.truong2k4.toeic.common.api.*;
import com.truong2k4.toeic.common.security.SecurityUser;
import com.truong2k4.toeic.modules.attempt.service.AttemptService;
import com.truong2k4.toeic.modules.result.dto.ExamResultResponse;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/api/v1/results") @RequiredArgsConstructor
public class ResultController {
  private final AttemptService attempts; private final ApiResponseFactory responses;
  @GetMapping("/attempts/{attemptId}") public ResponseEntity<ApiResponse<ExamResultResponse>> byAttempt(@PathVariable String attemptId, @AuthenticationPrincipal SecurityUser user, HttpServletRequest request) { return ResponseEntity.ok(responses.success(HttpStatus.OK, ResponseCode.SUCCESS, attempts.result(attemptId, user.id()), request)); }
}
