package com.campus.recycle.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.campus.recycle.common.PageResult;
import com.campus.recycle.entity.User;
import com.campus.recycle.entity.UserPoints;
import com.campus.recycle.mapper.UserMapper;
import com.campus.recycle.mapper.UserPointsMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class PointsService extends ServiceImpl<UserPointsMapper, UserPoints> {

    private final UserPointsMapper userPointsMapper;
    private final UserMapper userMapper;

    /**
     * 添加积分
     */
    @Transactional(rollbackFor = Exception.class)
    public void addPoints(Long userId, Integer points, String reason, String type, Long relatedId) {
        UserPoints userPoints = new UserPoints();
        userPoints.setUserId(userId);
        userPoints.setPoints(points);
        userPoints.setReason(reason);
        userPoints.setType(type);
        userPoints.setRelatedId(relatedId);
        this.save(userPoints);

        // 同步更新用户表积分
        User user = userMapper.selectById(userId);
        if (user != null) {
            user.setPoints((user.getPoints() == null ? 0 : user.getPoints()) + points);
            userMapper.updateById(user);
        }
    }

    /**
     * 获取用户总积分（从users表读取）
     */
    public Integer getUserTotalPoints(Long userId) {
        User user = userMapper.selectById(userId);
        return user != null && user.getPoints() != null ? user.getPoints() : 0;
    }

    /**
     * 获取用户积分记录
     */
    public PageResult<UserPoints> getUserPointsHistory(Long userId, Integer current, Integer size) {
        LambdaQueryWrapper<UserPoints> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(UserPoints::getUserId, userId);
        wrapper.orderByDesc(UserPoints::getCreatedAt);

        Page<UserPoints> page = new Page<>(current, size);
        Page<UserPoints> result = this.page(page, wrapper);

        return new PageResult<>(result.getRecords(), result.getTotal(), result.getCurrent(), result.getSize());
    }
}

