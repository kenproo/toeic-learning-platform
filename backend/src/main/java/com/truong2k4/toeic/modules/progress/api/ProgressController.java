package com.truong2k4.toeic.modules.progress.api;

import com.truong2k4.toeic.common.api.*;
import com.truong2k4.toeic.common.security.SecurityUser;
import com.truong2k4.toeic.modules.progress.dto.UserProgressResponse;
import com.truong2k4.toeic.modules.progress.service.ProgressService;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/api/v1/progress") @RequiredArgsConstructor
public class ProgressController {
  private final ProgressService service; private final ApiResponseFactory responses;
  @GetMapping("/overview") public ResponseEntity<ApiResponse<UserProgressResponse>> overview(@AuthenticationPrincipal SecurityUser user, HttpServletRequest request) { return ResponseEntity.ok(responses.success(HttpStatus.OK, ResponseCode.SUCCESS, service.overview(user.id()), request)); }
}
