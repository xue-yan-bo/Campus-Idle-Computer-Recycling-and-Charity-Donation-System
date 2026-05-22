package com.campus.recycle.service;

import cn.hutool.core.bean.BeanUtil;
import cn.hutool.core.util.IdUtil;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.campus.recycle.common.PageResult;
import com.campus.recycle.dto.OrderVO;
import com.campus.recycle.entity.Cart;
import com.campus.recycle.entity.Computer;
import com.campus.recycle.entity.Order;
import com.campus.recycle.entity.Payment;
import com.campus.recycle.exception.BusinessException;
import com.campus.recycle.mapper.OrderMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderService extends ServiceImpl<OrderMapper, Order> {

    private final ComputerService computerService;
    private final ComputerImageService computerImageService;
    private final PaymentService paymentService;
    private final CartService cartService;

    /**
     * 创建订单
     */
    @Transactional(rollbackFor = Exception.class)
    public Long createOrder(Long userId, Long computerId) {
        Computer computer = computerService.getById(computerId);
        if (computer == null) {
            throw new BusinessException("电脑信息不存在");
        }

        if (!"APPROVED".equals(computer.getAuditStatus())) {
            throw new BusinessException("该电脑未通过审核，无法购买");
        }

        if (!"SELL".equals(computer.getPurpose())) {
            throw new BusinessException("该电脑非出售状态");
        }

        if (computer.getUserId().equals(userId)) {
            throw new BusinessException("不能购买自己的电脑");
        }

        if (computer.getPrice() == null || computer.getPrice().compareTo(BigDecimal.ZERO) <= 0) {
            throw new BusinessException("电脑价格无效");
        }

        Order order = new Order();
        order.setOrderNo("ORD" + System.currentTimeMillis() + IdUtil.getSnowflakeNextIdStr().substring(0, 6));
        order.setUserId(userId);
        order.setComputerId(computerId);
        order.setTotalAmount(computer.getPrice());
        order.setPaymentStatus("UNPAID");
        order.setOrderStatus("PENDING");
        this.save(order);

        return order.getId();
    }

    /**
     * 获取订单详情
     */
    public OrderVO getOrderDetail(Long orderId, Long userId) {
        Order order = this.getById(orderId);
        if (order == null) {
            throw new BusinessException("订单不存在");
        }

        if (!order.getUserId().equals(userId)) {
            throw new BusinessException("无权查看该订单");
        }

        OrderVO vo = BeanUtil.copyProperties(order, OrderVO.class);
        vo.setTotalAmount(order.getTotalAmount());
        Computer computer = computerService.getById(order.getComputerId());
        if (computer != null) {
            vo.setComputerTitle(computer.getTitle());
            List<String> images = computerImageService.getImageUrls(computer.getId());
            vo.setComputerImages(images);
        }
        return vo;
    }

    /**
     * 我的订单列表
     */
    public PageResult<OrderVO> getMyOrders(Long userId, String paymentStatus, String orderStatus, Integer current, Integer size) {
        LambdaQueryWrapper<Order> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Order::getUserId, userId);

        if (paymentStatus != null) {
            wrapper.eq(Order::getPaymentStatus, paymentStatus);
        }

        if (orderStatus != null) {
            wrapper.eq(Order::getOrderStatus, orderStatus);
        }

        wrapper.orderByDesc(Order::getCreatedAt);

        Page<Order> page = new Page<>(current, size);
        Page<Order> result = this.page(page, wrapper);

        List<OrderVO> voList = result.getRecords().stream().map(order -> {
            OrderVO vo = BeanUtil.copyProperties(order, OrderVO.class);
            Computer computer = computerService.getById(order.getComputerId());
            if (computer != null) {
                vo.setComputerTitle(computer.getTitle());
            }
            return vo;
        }).collect(Collectors.toList());

        return new PageResult<>(voList, result.getTotal(), result.getCurrent(), result.getSize());
    }

    /**
     * 模拟支付
     */
    @Transactional(rollbackFor = Exception.class)
    public Payment simulatePayment(Long orderId, Long userId) {
        Order order = this.getById(orderId);
        if (order == null) {
            throw new BusinessException("订单不存在");
        }

        if (!order.getUserId().equals(userId)) {
            throw new BusinessException("无权操作该订单");
        }

        if (!"UNPAID".equals(order.getPaymentStatus())) {
            throw new BusinessException("订单已支付");
        }

        return paymentService.createPayment(orderId, userId, order.getTotalAmount());
    }

    /**
     * 购物车结算（生成订单）
     */
    @Transactional(rollbackFor = Exception.class)
    public List<Long> checkoutFromCart(Long userId, List<Long> computerIds) {
        List<Cart> cartItems = cartService.getCartItems(userId);
        if (cartItems.isEmpty()) {
            throw new BusinessException("购物车为空");
        }

        // 如果传了computerIds，只结算选中的商品
        if (computerIds != null && !computerIds.isEmpty()) {
            cartItems = cartItems.stream()
                    .filter(cart -> computerIds.contains(cart.getComputerId()))
                    .collect(Collectors.toList());
        }

        if (cartItems.isEmpty()) {
            throw new BusinessException("没有可结算的商品");
        }

        List<Long> orderIds = new ArrayList<>();
        List<Long> successComputerIds = new ArrayList<>();

        for (Cart cart : cartItems) {
            Computer computer = computerService.getById(cart.getComputerId());
            if (computer == null || !"APPROVED".equals(computer.getAuditStatus()) || !"SELL".equals(computer.getPurpose())) {
                continue;
            }
            if (!computer.getUserId().equals(userId)) {
                Order order = new Order();
                order.setOrderNo("ORD" + System.currentTimeMillis() + IdUtil.getSnowflakeNextIdStr().substring(0, 6));
                order.setUserId(userId);
                order.setComputerId(cart.getComputerId());
                order.setTotalAmount(computer.getPrice());
                order.setPaymentStatus("UNPAID");
                order.setOrderStatus("PENDING");
                this.save(order);
                orderIds.add(order.getId());
                successComputerIds.add(cart.getComputerId());
            }
        }

        // 只清除已成功下单的购物车商品
        if (!successComputerIds.isEmpty()) {
            for (Long computerId : successComputerIds) {
                cartService.removeFromCart(userId, computerId);
            }
        }

        return orderIds;
    }

    /**
     * 确认支付成功
     */
    @Transactional(rollbackFor = Exception.class)
    public void confirmPayment(Long orderId, Long userId) {
        Order order = this.getById(orderId);
        if (order == null) {
            throw new BusinessException("订单不存在");
        }

        if (!order.getUserId().equals(userId)) {
            throw new BusinessException("无权操作该订单");
        }

        if (!"UNPAID".equals(order.getPaymentStatus())) {
            throw new BusinessException("订单已支付");
        }

        order.setPaymentStatus("PAID");
        order.setOrderStatus("COMPLETED");
        order.setPaidAt(LocalDateTime.now());
        this.updateById(order);

        Payment payment = paymentService.getPaymentByOrderId(orderId);
        if (payment != null) {
            payment.setPaidAt(LocalDateTime.now());
            paymentService.updateById(payment);
        }
    }
}