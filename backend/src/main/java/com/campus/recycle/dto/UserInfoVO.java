package com.campus.recycle.dto;

import lombok.Data;
import java.time.LocalDateTime;

/**
 * 用户信息VO
 */
@Data
public class UserInfoVO {

    private Long id;
    private String username;
    private String realName;
    private String role;
    private String phone;
    private String email;
    private String college;
    private String major;
    private String studentId;
    private String avatarUrl;
    private Integer points;
    private Integer status;
    private LocalDateTime createdAt;
}

