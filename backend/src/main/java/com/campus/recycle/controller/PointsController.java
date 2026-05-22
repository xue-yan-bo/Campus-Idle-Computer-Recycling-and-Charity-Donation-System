package com.campus.recycle.controller;

import com.campus.recycle.common.PageResult;
import com.campus.recycle.common.Result;
import com.campus.recycle.entity.UserPoints;
import com.campus.recycle.service.PointsService;


import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/points")
@RequiredArgsConstructor
public class PointsController {

    private final PointsService pointsService;

    
    @GetMapping("/my/total")
    public Result<Integer> getMyTotalPoints(@RequestAttribute("userId") Long userId) {
        Integer total = pointsService.getUserTotalPoints(userId);
        return Result.success(total);
    }

    
    @GetMapping("/my/history")
    public Result<PageResult<UserPoints>> getMyPointsHistory(
            @RequestAttribute("userId") Long userId,
            @RequestParam(defaultValue = "1") Integer current,
            @RequestParam(defaultValue = "10") Integer size) {
        PageResult<UserPoints> result = pointsService.getUserPointsHistory(userId, current, size);
        return Result.success(result);
    }
}

