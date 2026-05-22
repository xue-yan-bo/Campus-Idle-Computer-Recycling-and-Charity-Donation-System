package com.campus.recycle.controller;

import com.campus.recycle.common.PageResult;
import com.campus.recycle.common.Result;
import com.campus.recycle.dto.ComputerDTO;
import com.campus.recycle.dto.ComputerQueryDTO;
import com.campus.recycle.dto.ComputerVO;
import com.campus.recycle.service.ComputerService;


import javax.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * 电脑信息控制�?
 */

@RestController
@RequestMapping("/computer")
@RequiredArgsConstructor
public class ComputerController {

    private final ComputerService computerService;

    
    @PostMapping
    public Result<Long> publishComputer(
            @RequestAttribute("userId") Long userId,
            @Valid @RequestBody ComputerDTO dto) {
        Long computerId = computerService.publishComputer(userId, dto);
        return Result.success("发布成功", computerId);
    }

    
    @PutMapping("/{id}")
    public Result<Void> updateComputer(
            @RequestAttribute("userId") Long userId,
            @PathVariable Long id,
            @Valid @RequestBody ComputerDTO dto) {
        computerService.updateComputer(userId, id, dto);
        return Result.success("更新成功");
    }

    
    @DeleteMapping("/{id}")
    public Result<Void> deleteComputer(
            @RequestAttribute("userId") Long userId,
            @PathVariable Long id) {
        computerService.deleteComputer(userId, id);
        return Result.success("删除成功");
    }

    
    @GetMapping("/list")
    public Result<PageResult<ComputerVO>> queryComputers(ComputerQueryDTO query) {
        PageResult<ComputerVO> result = computerService.queryComputers(query);
        return Result.success(result);
    }

    
    @GetMapping("/{id}")
    public Result<ComputerVO> getComputerDetail(@PathVariable Long id) {
        ComputerVO vo = computerService.getComputerDetail(id);
        return Result.success(vo);
    }

    
    @PostMapping("/{id}/audit")
    public Result<Void> auditComputer(
            @RequestAttribute("userId") Long userId,
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {
        String auditStatus = request.get("auditStatus");
        String auditComment = request.get("auditComment");
        computerService.auditComputer(userId, id, auditStatus, auditComment);
        return Result.success("审核成功");
    }

    
    @GetMapping("/my")
    public Result<PageResult<ComputerVO>> getMyComputers(
            @RequestAttribute("userId") Long userId,
            @RequestParam(defaultValue = "1") Integer current,
            @RequestParam(defaultValue = "10") Integer size) {
        ComputerQueryDTO query = new ComputerQueryDTO();
        query.setUserId(userId);
        query.setCurrent(current);
        query.setSize(size);
        PageResult<ComputerVO> result = computerService.queryComputers(query);
        return Result.success(result);
    }
}

