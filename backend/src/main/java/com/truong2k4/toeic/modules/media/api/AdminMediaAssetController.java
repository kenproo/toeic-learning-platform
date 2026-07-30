package com.truong2k4.toeic.modules.media.api;

import com.truong2k4.toeic.common.api.*;
import com.truong2k4.toeic.common.security.SecurityUser;
import com.truong2k4.toeic.modules.media.dto.*;
import com.truong2k4.toeic.modules.media.service.MediaAssetService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/api/v1/admin/media-assets") @RequiredArgsConstructor
public class AdminMediaAssetController {
  private final MediaAssetService service; private final ApiResponseFactory responses;
  @PostMapping public ResponseEntity<ApiResponse<MediaAssetResponse>> register(@Valid @RequestBody RegisterMediaAssetRequest body, @AuthenticationPrincipal SecurityUser user, HttpServletRequest request) { return ResponseEntity.status(HttpStatus.CREATED).body(responses.success(HttpStatus.CREATED, ResponseCode.CREATED, service.register(body, user.id()), request)); }
  @GetMapping("/{assetId}") public ResponseEntity<ApiResponse<MediaAssetResponse>> get(@PathVariable String assetId, HttpServletRequest request) { return ResponseEntity.ok(responses.success(HttpStatus.OK, ResponseCode.SUCCESS, service.get(assetId), request)); }
}
