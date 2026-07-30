package com.truong2k4.toeic.common.config;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockFilterChain;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;

class RequestIdFilterTest {
  private final RequestIdFilter filter = new RequestIdFilter();

  @Test
  void preservesSafeClientRequestId() throws Exception {
    var request = new MockHttpServletRequest();
    request.addHeader(RequestIdFilter.HEADER, "web-01.trace_42");
    var response = new MockHttpServletResponse();

    filter.doFilter(request, response, new MockFilterChain());

    assertThat(response.getHeader(RequestIdFilter.HEADER)).isEqualTo("web-01.trace_42");
    assertThat(request.getAttribute(RequestIdFilter.ATTRIBUTE)).isEqualTo("web-01.trace_42");
  }

  @Test
  void replacesUnsafeClientRequestId() throws Exception {
    var request = new MockHttpServletRequest();
    request.addHeader(RequestIdFilter.HEADER, "bad request id\r\nInjected: true");
    var response = new MockHttpServletResponse();

    filter.doFilter(request, response, new MockFilterChain());

    assertThat(response.getHeader(RequestIdFilter.HEADER))
      .matches("[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}");
  }
}
