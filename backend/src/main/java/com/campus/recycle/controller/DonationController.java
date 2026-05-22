package com.campus.recycle.controller;

import com.campus.recycle.common.PageResult;
import com.campus.recycle.common.Result;
import com.campus.recycle.dto.DonationRequestVO;
import com.campus.recycle.entity.DonationRequest;
import com.campus.recycle.service.DonationService;


import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;


@RestController
@RequestMapping("/donation")
@RequiredArgsConstructor
public class DonationController {

    private final DonationService donationService;

    
    @PostMapping
    public Result<Long> createDonationRequest(
            @RequestAttribute("userId") Long userId,
            @RequestBody DonationRequest request) {
        Long id = donationService.createDonationRequest(userId, request);
        return Result.success("申请成功", id);
    }

    
    @GetMapping("/list")
    public Result<PageResult<DonationRequestVO>> queryDonationRequests(
            @RequestParam(required = false) Long userId,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String keyword,
            @RequestParam(defaultValue = "1") Integer current,
            @RequestParam(defaultValue = "10") Integer size) {
        PageResult<DonationRequestVO> result = donationService.queryDonationRequests(userId, status, keyword, current, size);
        return Result.success(result);
    }

    
    @GetMapping("/my")
    public Result<PageResult<DonationRequestVO>> getMyDonationRequests(
            @RequestAttribute("userId") Long userId,
            @RequestParam(defaultValue = "1") Integer current,
            @RequestParam(defaultValue = "10") Integer size) {
        PageResult<DonationRequestVO> result = donationService.queryDonationRequests(userId, null, null, current, size);
        return Result.success(result);
    }

    
    @PostMapping("/{id}/handle")
    public Result<Void> handleDonationRequest(
            @RequestAttribute("userId") Long userId,
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {
        String status = request.get("status");
        String comment = request.get("comment");
        String trackingNumber = request.get("trackingNumber");
        donationService.handleDonationRequest(userId, id, status, comment, trackingNumber);
        return Result.success("处理成功");
    }
}

