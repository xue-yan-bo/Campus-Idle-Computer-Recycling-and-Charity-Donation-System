package com.campus.recycle.service;

import cn.hutool.core.bean.BeanUtil;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.campus.recycle.common.PageResult;
import com.campus.recycle.dto.RecycleRequestVO;
import com.campus.recycle.entity.Computer;
import com.campus.recycle.entity.RecycleRequest;
import com.campus.recycle.exception.BusinessException;
import com.campus.recycle.mapper.RecycleRequestMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RecycleService extends ServiceImpl<RecycleRequestMapper, RecycleRequest> {

    private final ComputerService computerService;

    /**
     * 创建回收申请
     */
    @Transactional(rollbackFor = Exception.class)
    public Long createRecycleRequest(Long userId, RecycleRequest request) {
        Computer computer = computerService.getById(request.getComputerId());
        if (computer == null) {
            throw new BusinessException("电脑信息不存在");
        }

        if (!computer.getUserId().equals(userId)) {
            throw new BusinessException("只能回收自己的电脑");
        }

        request.setUserId(userId);
        request.setStatus("PENDING");
        this.save(request);

        return request.getId();
    }

    /**
     * 分页查询回收申请
     */
    public PageResult<RecycleRequestVO> queryRecycleRequests(Long userId, String status, String keyword, Integer current, Integer size) {
        LambdaQueryWrapper<RecycleRequest> wrapper = new LambdaQueryWrapper<>();
        
        if (userId != null) {
            wrapper.eq(RecycleRequest::getUserId, userId);
        }
        
        if (status != null) {
            wrapper.eq(RecycleRequest::getStatus, status);
        }
        
        // 关键词搜索：支持按ID、电脑ID、回收方式、联系人、联系电话模糊查询
        if (keyword != null && !keyword.trim().isEmpty()) {
            String searchKeyword = keyword.trim();
            wrapper.and(w -> {
                boolean isNumeric = false;
                // 尝试将keyword转换为Long用于ID搜索
                try {
                    Long id = Long.parseLong(searchKeyword);
                    w.eq(RecycleRequest::getId, id)
                     .or().eq(RecycleRequest::getComputerId, id);
                    isNumeric = true;
                } catch (NumberFormatException e) {
                    // 如果不是数字，从第一个条件开始
                    w.like(RecycleRequest::getRecycleMethod, searchKeyword);
                }
                // 按其他字段模糊搜索
                if (isNumeric) {
                    w.or().like(RecycleRequest::getRecycleMethod, searchKeyword);
                }
                w.or().like(RecycleRequest::getContactName, searchKeyword)
                 .or().like(RecycleRequest::getContactPhone, searchKeyword);
            });
        }
        
        // 按ID升序排序，ID越小越靠前
        wrapper.orderByAsc(RecycleRequest::getId);

        Page<RecycleRequest> page = new Page<>(current, size);
        Page<RecycleRequest> result = this.page(page, wrapper);

        // 转换为VO并填充电脑标题
        List<RecycleRequestVO> voList = result.getRecords().stream().map(request -> {
            RecycleRequestVO vo = BeanUtil.copyProperties(request, RecycleRequestVO.class);
            Computer computer = computerService.getById(request.getComputerId());
            if (computer != null) {
                vo.setComputerTitle(computer.getTitle());
                vo.setComputerPurpose(computer.getPurpose());
            }
            return vo;
        }).collect(Collectors.toList());

        return new PageResult<>(voList, result.getTotal(), result.getCurrent(), result.getSize());
    }

    /**
     * 处理回收申请
     */
    @Transactional(rollbackFor = Exception.class)
    public void handleRecycleRequest(Long handlerId, Long requestId, String status, String comment, String trackingNumber) {
        RecycleRequest request = this.getById(requestId);
        if (request == null) {
            throw new BusinessException("回收申请不存在");
        }

        request.setStatus(status);
        request.setRecyclerId(handlerId);
        request.setActualRecycleTime(LocalDateTime.now());
        request.setRecycleNotes(comment);

        this.updateById(request);
    }
}

