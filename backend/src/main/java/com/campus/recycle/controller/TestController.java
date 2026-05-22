package com.campus.recycle.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import cn.hutool.crypto.digest.BCrypt;

@RestController
@RequestMapping("/api/test")
public class TestController {
    @GetMapping("/pwd")
    public String pwd(String p) {
        return BCrypt.hashpw(p);
    }
}
