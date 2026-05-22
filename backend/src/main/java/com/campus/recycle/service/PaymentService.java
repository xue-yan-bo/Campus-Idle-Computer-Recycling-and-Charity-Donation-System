package com.campus.recycle.service;

import cn.hutool.core.util.IdUtil;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.campus.recycle.entity.Order;
import com.campus.recycle.entity.Payment;
import com.campus.recycle.exception.BusinessException;
import com.campus.recycle.mapper.OrderMapper;
import com.campus.recycle.mapper.PaymentMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Service
@RequiredArgsConstructor
public class PaymentService extends ServiceImpl<PaymentMapper, Payment> {

    private final OrderMapper orderMapper;

    /**
     * 创建支付记录（模拟）
     */
    @Transactional(rollbackFor = Exception.class)
    public Payment createPayment(Long orderId, Long userId, BigDecimal amount) {
        // 检查订单是否存在（通过mapper直接查询）
        Order order = orderMapper.selectById(orderId);
        if (order == null) {
            throw new BusinessException("订单不存在");
        }

        Payment payment = new Payment();
        payment.setPaymentNo("PAY" + System.currentTimeMillis() + IdUtil.getSnowflakeNextIdStr().substring(0, 6));
        payment.setOrderId(orderId);
        payment.setUserId(userId);
        payment.setAmount(amount);
        payment.setPaymentMethod("WECHAT");

        // 生成模拟二维码URL
        payment.setQrcodeUrl("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==");

        this.save(payment);

        return payment;
    }

    /**
     * 根据订单ID获取支付记录
     */
    public Payment getPaymentByOrderId(Long orderId) {
        LambdaQueryWrapper<Payment> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Payment::getOrderId, orderId);
        wrapper.orderByDesc(Payment::getCreatedAt);
        wrapper.last("LIMIT 1");
        return this.getOne(wrapper);
    }
}