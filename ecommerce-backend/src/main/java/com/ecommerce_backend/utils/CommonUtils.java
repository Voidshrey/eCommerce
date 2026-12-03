package com.ecommerce_backend.utils;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.stereotype.Component;

import static org.springframework.http.HttpHeaders.AUTHORIZATION;


@Component
public class CommonUtils {

    private final JwtUtils jwtUtils;

    public CommonUtils(JwtUtils jwtUtils) {
        this.jwtUtils = jwtUtils;
    }

    public String getUserNameFromToken(HttpServletRequest httpServletRequest) {
            var token = httpServletRequest.getHeader(AUTHORIZATION).substring(7);

        return jwtUtils.getUserNameFromToken(token);
    }
}
