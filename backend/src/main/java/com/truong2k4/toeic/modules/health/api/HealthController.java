package com.truong2k4.toeic.modules.health.api;
import com.truong2k4.toeic.common.api.*; import jakarta.servlet.http.HttpServletRequest; import java.time.Instant; import lombok.RequiredArgsConstructor; import org.springframework.http.*; import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/v1/health") @RequiredArgsConstructor
public class HealthController { private final ApiResponseFactory responses; @GetMapping public ResponseEntity<ApiResponse<HealthResponse>> health(HttpServletRequest request) { return ResponseEntity.ok(responses.success(HttpStatus.OK,ResponseCode.SUCCESS,new HealthResponse("UP",Instant.now()),request)); } public record HealthResponse(String status,Instant checkedAt){} }
