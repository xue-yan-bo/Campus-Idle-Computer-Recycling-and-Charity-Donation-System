package com.campus.recycle.controller;

import com.campus.recycle.common.PageResult;
import com.campus.recycle.common.Result;
import com.campus.recycle.entity.Announcement;
import com.campus.recycle.service.AnnouncementService;


import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/announcement")
@RequiredArgsConstructor
public class AnnouncementController {

    private final AnnouncementService announcementService;

    
    @GetMapping("/list")
    public Result<PageResult<Announcement>> queryAnnouncements(
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String status,
            @RequestParam(defaultValue = "1") Integer current,
            @RequestParam(defaultValue = "10") Integer size) {
        PageResult<Announcement> result = announcementService.queryAnnouncements(type, status, current, size);
        return Result.success(result);
    }

    
    @GetMapping("/{id}")
    public Result<Announcement> getAnnouncement(@PathVariable Long id) {
        Announcement announcement = announcementService.getById(id);
        return Result.success(announcement);
    }

    
    @PostMapping
    public Result<Long> publishAnnouncement(
            @RequestAttribute("userId") Long userId,
            @RequestBody Announcement announcement) {
        Long id = announcementService.publishAnnouncement(userId, announcement);
        return Result.success("发布成功", id);
    }

    
    @PutMapping("/{id}")
    public Result<Void> updateAnnouncement(
            @PathVariable Long id,
            @RequestBody Announcement announcement) {
        announcement.setId(id);
        announcementService.updateById(announcement);
        return Result.success("更新成功");
    }

    
    @DeleteMapping("/{id}")
    public Result<Void> deleteAnnouncement(@PathVariable Long id) {
        announcementService.removeById(id);
        return Result.success("删除成功");
    }
}

