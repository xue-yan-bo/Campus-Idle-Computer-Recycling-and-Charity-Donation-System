package com.campus.recycle.controller;

import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.campus.recycle.common.PageResult;
import com.campus.recycle.common.Result;
import com.campus.recycle.dto.UpdatePasswordRequest;
import com.campus.recycle.dto.UserInfoVO;
import com.campus.recycle.service.UserService;

import javax.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;


@RestController
@RequestMapping("/user")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;


    @GetMapping("/info")
    public Result<UserInfoVO> getUserInfo(@RequestAttribute("userId") Long userId) {
        UserInfoVO userInfo = userService.getUserInfo(userId);
        return Result.success(userInfo);
    }


    @PutMapping("/info")
    public Result<Void> updateUserInfo(
            @RequestAttribute("userId") Long userId,
            @RequestBody Map<String, Object> updates) {
        userService.updateUserInfo(userId, updates);
        return Result.success("更新成功");
    }


    @PostMapping("/password")
    public Result<Void> updatePassword(
            @RequestAttribute("userId") Long userId,
            @Valid @RequestBody UpdatePasswordRequest request) {
        userService.updatePassword(userId, request.getOldPassword(), request.getNewPassword());
        return Result.success("密码修改成功");
    }

    /**
     * 管理员：获取用户列表
     */
    @GetMapping("/admin/list")
    public Result<PageResult<UserInfoVO>> getUserList(
            @RequestParam(required = false) String keyword,
            @RequestParam(defaultValue = "1") Integer current,
            @RequestParam(defaultValue = "10") Integer size) {
        PageResult<UserInfoVO> result = userService.getUserList(keyword, current, size);
        return Result.success(result);
    }

    /**
     * 管理员：调整用户积分
     */
    @PostMapping("/admin/adjust-points")
    public Result<Void> adjustPoints(@RequestBody Map<String, Object> request) {
        Long userId = Long.valueOf(request.get("userId").toString());
        String operation = (String) request.get("operation");
        Integer points = Integer.valueOf(request.get("points").toString());
        String reason = (String) request.get("reason");

        userService.adjustPoints(userId, operation, points, reason);
        return Result.success("积分调整成功");
    }
}