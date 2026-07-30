package com.truong2k4.toeic.modules.attempt.api;

import com.truong2k4.toeic.common.api.*;
import com.truong2k4.toeic.common.security.SecurityUser;
import com.truong2k4.toeic.modules.attempt.dto.*;
import com.truong2k4.toeic.modules.attempt.service.AttemptService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/api/v1") @RequiredArgsConstructor
public class AttemptController {
  private final AttemptService service; private final ApiResponseFactory responses;
  @PostMapping("/exams/{examId}/attempts") public ResponseEntity<ApiResponse<AttemptResponse>> start(@PathVariable String examId, @AuthenticationPrincipal SecurityUser user, HttpServletRequest request) { return ResponseEntity.status(HttpStatus.CREATED).body(responses.success(HttpStatus.CREATED, ResponseCode.CREATED, service.start(examId, user.id()), request)); }
  @GetMapping("/attempts/{attemptId}") public ResponseEntity<ApiResponse<AttemptResponse>> get(@PathVariable String attemptId, @AuthenticationPrincipal SecurityUser user, HttpServletRequest request) { return ResponseEntity.ok(responses.success(HttpStatus.OK, ResponseCode.SUCCESS, service.get(attemptId, user.id()), request)); }
  @GetMapping("/attempts/{attemptId}/questions") public ResponseEntity<ApiResponse<List<AttemptQuestionResponse>>> questions(@PathVariable String attemptId, @AuthenticationPrincipal SecurityUser user, HttpServletRequest request) { return ResponseEntity.ok(responses.success(HttpStatus.OK, ResponseCode.SUCCESS, service.questions(attemptId, user.id()), request)); }
  @PutMapping("/attempts/{attemptId}/answers/{questionId}") public ResponseEntity<ApiResponse<AttemptResponse>> answer(@PathVariable String attemptId, @PathVariable String questionId, @Valid @RequestBody AnswerRequest body, @AuthenticationPrincipal SecurityUser user, HttpServletRequest request) { return ResponseEntity.ok(responses.success(HttpStatus.OK, ResponseCode.SUCCESS, service.answer(attemptId, questionId, body, user.id()), request)); }
  @PostMapping("/attempts/{attemptId}/submit") public ResponseEntity<ApiResponse<SubmitAttemptResponse>> submit(@PathVariable String attemptId, @AuthenticationPrincipal SecurityUser user, HttpServletRequest request) { return ResponseEntity.ok(responses.success(HttpStatus.OK, ResponseCode.SUCCESS, service.submit(attemptId, user.id()), request)); }
}
