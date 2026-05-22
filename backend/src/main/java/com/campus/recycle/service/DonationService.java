package com.campus.recycle.service;

import cn.hutool.core.bean.BeanUtil;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.campus.recycle.common.PageResult;
import com.campus.recycle.dto.DonationRequestVO;
import com.campus.recycle.entity.Computer;
import com.campus.recycle.entity.DonationRequest;
import com.campus.recycle.exception.BusinessException;
import com.campus.recycle.mapper.DonationRequestMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DonationService extends ServiceImpl<DonationRequestMapper, DonationRequest> {

    private final ComputerService computerService;

    /**
     * 创建捐赠申请
     */
    @Transactional(rollbackFor = Exception.class)
    public Long createDonationRequest(Long userId, DonationRequest request) {
        Computer computer = computerService.getById(request.getComputerId());
        if (computer == null) {
            throw new BusinessException("电脑信息不存在");
        }

        if (!computer.getUserId().equals(userId)) {
            throw new BusinessException("只能捐赠自己的电脑");
        }

        request.setUserId(userId);
        request.setStatus("PENDING");
        this.save(request);

        return request.getId();
    }

    /**
     * 分页查询捐赠申请
     */
    public PageResult<DonationRequestVO> queryDonationRequests(Long userId, String status, String keyword, Integer current, Integer size) {
        LambdaQueryWrapper<DonationRequest> wrapper = new LambdaQueryWrapper<>();
        
        if (userId != null) {
            wrapper.eq(DonationRequest::getUserId, userId);
        }
        
        if (status != null) {
            wrapper.eq(DonationRequest::getStatus, status);
        }
        
        // 关键词搜索：支持按ID、捐赠对象、联系方式、配送地址模糊查询
        if (keyword != null && !keyword.trim().isEmpty()) {
            String searchKeyword = keyword.trim();
            wrapper.and(w -> {
                boolean isNumeric = false;
                // 尝试将keyword转换为Long用于ID搜索
                try {
                    Long id = Long.parseLong(searchKeyword);
                    w.eq(DonationRequest::getId, id);
                    isNumeric = true;
                } catch (NumberFormatException e) {
                    // 如果不是数字，从第一个条件开始
                    w.like(DonationRequest::getDonationTarget, searchKeyword);
                }
                // 按其他字段模糊搜索
                if (isNumeric) {
                    w.or().like(DonationRequest::getDonationTarget, searchKeyword);
                }
                w.or().like(DonationRequest::getTargetContact, searchKeyword)
                 .or().like(DonationRequest::getTargetAddress, searchKeyword);
            });
        }
        
        // 按ID升序排序，ID越小越靠前
        wrapper.orderByAsc(DonationRequest::getId);

        Page<DonationRequest> page = new Page<>(current, size);
        Page<DonationRequest> result = this.page(page, wrapper);

        // 转换为VO并填充电脑标题
        List<DonationRequestVO> voList = result.getRecords().stream().map(request -> {
            DonationRequestVO vo = BeanUtil.copyProperties(request, DonationRequestVO.class);
            // 查询电脑标题
            Computer computer = computerService.getById(request.getComputerId());
            if (computer != null) {
                vo.setComputerTitle(computer.getTitle());
            }
            return vo;
        }).collect(Collectors.toList());

        return new PageResult<>(voList, result.getTotal(), result.getCurrent(), result.getSize());
    }

    /**
     * 处理捐赠申请
     */
    @Transactional(rollbackFor = Exception.class)
    public void handleDonationRequest(Long handlerId, Long requestId, String status, String comment, String trackingNumber) {
        DonationRequest request = this.getById(requestId);
        if (request == null) {
            throw new BusinessException("捐赠申请不存在");
        }

        request.setStatus(status);
        request.setHandlerId(handlerId);
        if ("SHIPPED".equals(status)) {
            request.setShippedTime(LocalDateTime.now());
        }
        request.setTrackingNumber(trackingNumber);

        this.updateById(request);
    }
}

