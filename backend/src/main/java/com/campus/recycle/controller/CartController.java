package com.campus.recycle.controller;

import com.campus.recycle.common.Result;
import com.campus.recycle.dto.CartListVO;
import com.campus.recycle.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * 购物车控制器
 */
@RestController
@RequestMapping("/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    /**
     * 加入购物车
     */
    @PostMapping("/add")
    public Result<Void> addToCart(
            @RequestAttribute("userId") Long userId,
            @RequestParam Long computerId) {
        cartService.addToCart(userId, computerId);
        return Result.success("加入购物车成功");
    }

    /**
     * 从购物车移除
     */
    @PostMapping("/remove")
    public Result<Void> removeFromCart(
            @RequestAttribute("userId") Long userId,
            @RequestParam Long computerId) {
        cartService.removeFromCart(userId, computerId);
        return Result.success("移除成功");
    }

    /**
     * 清空购物车
     */
    @PostMapping("/clear")
    public Result<Void> clearCart(@RequestAttribute("userId") Long userId) {
        cartService.clearCart(userId);
        return Result.success("购物车已清空");
    }

    /**
     * 获取购物车列表
     */
    @GetMapping("/list")
    public Result<CartListVO> getCartList(@RequestAttribute("userId") Long userId) {
        CartListVO result = cartService.getCartList(userId);
        return Result.success(result);
    }

    /**
     * 获取购物车商品数量
     */
    @GetMapping("/count")
    public Result<Map<String, Integer>> getCartCount(@RequestAttribute("userId") Long userId) {
        Integer count = cartService.getCartCount(userId);
        return Result.success(Map.of("count", count));
    }
}