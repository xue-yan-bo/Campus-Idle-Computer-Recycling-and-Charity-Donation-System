package com.campus.recycle.controller;

import com.campus.recycle.common.Result;
import com.campus.recycle.dto.LoginRequest;
import com.campus.recycle.dto.LoginResponse;
import com.campus.recycle.dto.RegisterRequest;
import com.campus.recycle.service.UserService;


import javax.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

/**
 * 认证控制�?
 */

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserService userService;

    
    @PostMapping("/register")
    public Result<Void> register(@Valid @RequestBody RegisterRequest request) {
        userService.register(request);
        return Result.success("注册成功");
    }

    
    @PostMapping("/login")
    public Result<LoginResponse> login(@Valid @RequestBody LoginRequest request) {
        LoginResponse response = userService.login(request);
        return Result.success(response);
    }

    
    @PostMapping("/logout")
    public Result<Void> logout() {
        // 前端清除Token即可
        return Result.success("退出成功");
    }
}

