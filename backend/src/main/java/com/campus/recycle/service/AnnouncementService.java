package com.campus.recycle.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.campus.recycle.common.PageResult;
import com.campus.recycle.entity.Announcement;
import com.campus.recycle.mapper.AnnouncementMapper;
import org.springframework.stereotype.Service;

@Service
public class AnnouncementService extends ServiceImpl<AnnouncementMapper, Announcement> {

    /**
     * 分页查询公告
     */
    public PageResult<Announcement> queryAnnouncements(String type, String status, Integer current, Integer size) {
        LambdaQueryWrapper<Announcement> wrapper = new LambdaQueryWrapper<>();
        
        if (type != null) {
            wrapper.eq(Announcement::getType, type);
        }
        
        if (status != null) {
            wrapper.eq(Announcement::getStatus, status);
        }
        
        wrapper.orderByDesc(Announcement::getCreatedAt);

        Page<Announcement> page = new Page<>(current, size);
        Page<Announcement> result = this.page(page, wrapper);

        return new PageResult<>(result.getRecords(), result.getTotal(), result.getCurrent(), result.getSize());
    }

    /**
     * 发布公告
     */
    public Long publishAnnouncement(Long publisherId, Announcement announcement) {
        announcement.setPublisherId(publisherId);
        announcement.setStatus("PUBLISHED");
        this.save(announcement);
        return announcement.getId();
    }
}

