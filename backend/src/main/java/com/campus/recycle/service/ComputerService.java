package com.campus.recycle.service;

import cn.hutool.core.bean.BeanUtil;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.campus.recycle.common.PageResult;
import com.campus.recycle.dto.ComputerDTO;
import com.campus.recycle.dto.ComputerQueryDTO;
import com.campus.recycle.dto.ComputerVO;
import com.campus.recycle.entity.Computer;
import com.campus.recycle.entity.ComputerImage;
import com.campus.recycle.entity.User;
import com.campus.recycle.exception.BusinessException;
import com.campus.recycle.mapper.ComputerMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.List;
import java.util.stream.Collectors;

/**
 * 电脑信息服务
 */
@Service
@RequiredArgsConstructor
public class ComputerService extends ServiceImpl<ComputerMapper, Computer> {

    private final ComputerImageService computerImageService;
    private final UserService userService;

    /**
     * 发布电脑信息
     */
    @Transactional(rollbackFor = Exception.class)
    public Long publishComputer(Long userId, ComputerDTO dto) {
        Computer computer = new Computer();
        BeanUtil.copyProperties(dto, computer);
        computer.setUserId(userId);
        computer.setStatus("PENDING");
        computer.setAuditStatus("PENDING");
        computer.setViewCount(0);

        this.save(computer);

        // 保存图片
        if (dto.getImageUrls() != null && !dto.getImageUrls().isEmpty()) {
            computerImageService.saveImages(computer.getId(), dto.getImageUrls());
        }

        return computer.getId();
    }

    /**
     * 更新电脑信息
     */
    @Transactional(rollbackFor = Exception.class)
    @org.springframework.cache.annotation.CacheEvict(value = "computer", key = "#computerId")
    public void updateComputer(Long userId, Long computerId, ComputerDTO dto) {
        Computer computer = this.getById(computerId);
        if (computer == null) {
            throw new BusinessException("电脑信息不存在");
        }

        if (!computer.getUserId().equals(userId)) {
            throw new BusinessException("无权修改此电脑信息");
        }

        BeanUtil.copyProperties(dto, computer);
        computer.setAuditStatus("PENDING");
        this.updateById(computer);

        // 更新图片
        if (dto.getImageUrls() != null) {
            computerImageService.updateImages(computerId, dto.getImageUrls());
        }
    }

    /**
     * 删除电脑信息
     */
    @Transactional(rollbackFor = Exception.class)
    @org.springframework.cache.annotation.CacheEvict(value = "computer", key = "#computerId")
    public void deleteComputer(Long userId, Long computerId) {
        Computer computer = this.getById(computerId);
        if (computer == null) {
            throw new BusinessException("电脑信息不存在");
        }

        if (!computer.getUserId().equals(userId)) {
            throw new BusinessException("无权删除此电脑信息");
        }

        computer.setStatus("DELETED");
        this.updateById(computer);
    }

    /**
     * 分页查询电脑信息
     */
    public PageResult<ComputerVO> queryComputers(ComputerQueryDTO query) {
        LambdaQueryWrapper<Computer> wrapper = new LambdaQueryWrapper<>();
        
        // 关键词搜索
        if (StringUtils.hasText(query.getKeyword())) {
            wrapper.and(w -> w.like(Computer::getTitle, query.getKeyword())
                    .or().like(Computer::getBrand, query.getKeyword())
                    .or().like(Computer::getModel, query.getKeyword()));
        }

        // 品牌筛选
        if (StringUtils.hasText(query.getBrand())) {
            wrapper.eq(Computer::getBrand, query.getBrand());
        }

        // 用途筛选
        if (StringUtils.hasText(query.getPurpose())) {
            wrapper.eq(Computer::getPurpose, query.getPurpose());
        }

        // 状态筛选
        if (StringUtils.hasText(query.getStatus())) {
            wrapper.eq(Computer::getStatus, query.getStatus());
        }

        // 审核状态筛选
        if (StringUtils.hasText(query.getAuditStatus())) {
            wrapper.eq(Computer::getAuditStatus, query.getAuditStatus());
        }

        // 价格范围
        if (query.getMinPrice() != null) {
            wrapper.ge(Computer::getPrice, query.getMinPrice());
        }
        if (query.getMaxPrice() != null) {
            wrapper.le(Computer::getPrice, query.getMaxPrice());
        }

        // 用户筛选
        if (query.getUserId() != null) {
            wrapper.eq(Computer::getUserId, query.getUserId());
        }

        // 排除已删除
        wrapper.ne(Computer::getStatus, "DELETED");
        wrapper.orderByDesc(Computer::getCreatedAt);

        Page<Computer> page = new Page<>(query.getCurrent(), query.getSize());
        Page<Computer> result = this.page(page, wrapper);

        List<ComputerVO> voList = result.getRecords().stream()
                .map(this::convertToVO)
                .collect(Collectors.toList());

        return new PageResult<>(voList, result.getTotal(), result.getCurrent(), result.getSize());
    }

    /**
     * 获取电脑详情
     */
    @org.springframework.cache.annotation.Cacheable(value = "computer", key = "#computerId")
    public ComputerVO getComputerDetail(Long computerId) {
        Computer computer = this.getById(computerId);
        if (computer == null || "DELETED".equals(computer.getStatus())) {
            throw new BusinessException("电脑信息不存在");
        }

        // 增加浏览次数
        computer.setViewCount(computer.getViewCount() + 1);
        this.updateById(computer);

        return convertToVO(computer);
    }

    /**
     * 审核电脑信息
     */
    public void auditComputer(Long auditorId, Long computerId, String auditStatus, String auditComment) {
        Computer computer = this.getById(computerId);
        if (computer == null) {
            throw new BusinessException("电脑信息不存在");
        }

        computer.setAuditStatus(auditStatus);
        computer.setAuditComment(auditComment);
        computer.setAuditorId(auditorId);
        computer.setAuditTime(java.time.LocalDateTime.now());

        if ("APPROVED".equals(auditStatus)) {
            computer.setStatus("APPROVED");
        } else if ("REJECTED".equals(auditStatus)) {
            computer.setStatus("REJECTED");
        }

        this.updateById(computer);
    }

    /**
     * 转换为VO
     */
    private ComputerVO convertToVO(Computer computer) {
        ComputerVO vo = new ComputerVO();
        BeanUtil.copyProperties(computer, vo);

        // 获取用户信息
        User user = userService.getById(computer.getUserId());
        if (user != null) {
            vo.setUsername(user.getUsername());
            vo.setRealName(user.getRealName());
        }

        // 获取图片列表
        List<String> imageUrls = computerImageService.getImageUrls(computer.getId());
        vo.setImageUrls(imageUrls);

        return vo;
    }
}

