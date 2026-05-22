package com.campus.recycle.controller;

import com.campus.recycle.common.PageResult;
import com.campus.recycle.common.Result;
import com.campus.recycle.dto.OrderVO;
import com.campus.recycle.entity.Payment;
import com.campus.recycle.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/order")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    /**
     * 创建订单
     */
    @PostMapping
    public Result<Long> createOrder(
            @RequestAttribute("userId") Long userId,
            @RequestParam Long computerId) {
        Long orderId = orderService.createOrder(userId, computerId);
        return Result.success("订单创建成功", orderId);
    }

    /**
     * 获取订单详情
     */
    @GetMapping("/{id}")
    public Result<OrderVO> getOrderDetail(
            @RequestAttribute("userId") Long userId,
            @PathVariable Long id) {
        OrderVO orderVO = orderService.getOrderDetail(id, userId);
        return Result.success(orderVO);
    }

    /**
     * 我的订单列表
     */
    @GetMapping("/my")
    public Result<PageResult<OrderVO>> getMyOrders(
            @RequestAttribute("userId") Long userId,
            @RequestParam(required = false) String paymentStatus,
            @RequestParam(required = false) String orderStatus,
            @RequestParam(defaultValue = "1") Integer current,
            @RequestParam(defaultValue = "10") Integer size) {
        PageResult<OrderVO> result = orderService.getMyOrders(userId, paymentStatus, orderStatus, current, size);
        return Result.success(result);
    }

    /**
     * 模拟支付
     */
    @PostMapping("/{id}/pay")
    public Result<Payment> simulatePayment(
            @RequestAttribute("userId") Long userId,
            @PathVariable Long id) {
        Payment payment = orderService.simulatePayment(id, userId);
        return Result.success("支付二维码已生成", payment);
    }

    /**
     * 确认支付成功
     */
    @PostMapping("/{id}/confirm")
    public Result<Void> confirmPayment(
            @RequestAttribute("userId") Long userId,
            @PathVariable Long id) {
        orderService.confirmPayment(id, userId);
        return Result.success("支付成功");
    }

    /**
     * 购物车结算
     */
    @PostMapping("/checkout")
    public Result<List<Long>> checkoutFromCart(
            @RequestAttribute("userId") Long userId,
            @RequestBody(required = false) List<Long> computerIds) {
        List<Long> orderIds = orderService.checkoutFromCart(userId, computerIds);
        return Result.success("结算成功，已生成订单", orderIds);
    }
}