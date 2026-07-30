package com.truong2k4.toeic.common.exception;

import org.springframework.http.HttpStatus;

public class ConflictException extends BaseException {
  public ConflictException(String code, String message) { super(code, HttpStatus.CONFLICT, message); }
}
