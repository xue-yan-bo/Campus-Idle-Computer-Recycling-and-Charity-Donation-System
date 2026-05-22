package com.campus.recycle.controller;

import com.campus.recycle.common.PageResult;
import com.campus.recycle.common.Result;
import com.campus.recycle.dto.RecycleRequestVO;
import com.campus.recycle.entity.RecycleRequest;
import com.campus.recycle.service.RecycleService;


import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;


@RestController
@RequestMapping("/recycle")
@RequiredArgsConstructor
public class RecycleController {

    private final RecycleService recycleService;

    
    @PostMapping
    public Result<Long> createRecycleRequest(
            @RequestAttribute("userId") Long userId,
            @RequestBody RecycleRequest request) {
        Long id = recycleService.createRecycleRequest(userId, request);
        return Result.success("申请成功", id);
    }

    
    @GetMapping("/list")
    public Result<PageResult<RecycleRequestVO>> queryRecycleRequests(
            @RequestParam(required = false) Long userId,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String keyword,
            @RequestParam(defaultValue = "1") Integer current,
            @RequestParam(defaultValue = "10") Integer size) {
        PageResult<RecycleRequestVO> result = recycleService.queryRecycleRequests(userId, status, keyword, current, size);
        return Result.success(result);
    }

    
    @GetMapping("/my")
    public Result<PageResult<RecycleRequestVO>> getMyRecycleRequests(
            @RequestAttribute("userId") Long userId,
            @RequestParam(defaultValue = "1") Integer current,
            @RequestParam(defaultValue = "10") Integer size) {
        PageResult<RecycleRequestVO> result = recycleService.queryRecycleRequests(userId, null, null, current, size);
        return Result.success(result);
    }

    
    @PostMapping("/{id}/handle")
    public Result<Void> handleRecycleRequest(
            @RequestAttribute("userId") Long userId,
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {
        String status = request.get("status");
        String comment = request.get("comment");
        String trackingNumber = request.get("trackingNumber");
        recycleService.handleRecycleRequest(userId, id, status, comment, trackingNumber);
        return Result.success("处理成功");
    }
}

