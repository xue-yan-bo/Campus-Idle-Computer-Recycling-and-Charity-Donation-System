package com.campus.recycle.service;

import cn.hutool.core.bean.BeanUtil;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.campus.recycle.dto.CartListVO;
import com.campus.recycle.dto.CartVO;
import com.campus.recycle.entity.Cart;
import com.campus.recycle.entity.Computer;
import com.campus.recycle.exception.BusinessException;
import com.campus.recycle.mapper.CartMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

/**
 * 购物车服务
 */
@Service
@RequiredArgsConstructor
public class CartService extends ServiceImpl<CartMapper, Cart> {

    private final ComputerService computerService;
    private final ComputerImageService computerImageService;

    /**
     * 添加到购物车
     */
    @Transactional(rollbackFor = Exception.class)
    public void addToCart(Long userId, Long computerId) {
        Computer computer = computerService.getById(computerId);
        if (computer == null) {
            throw new BusinessException("电脑信息不存在");
        }

        if (!"APPROVED".equals(computer.getAuditStatus())) {
            throw new BusinessException("该电脑未通过审核，无法加入购物车");
        }

        if (!"SELL".equals(computer.getPurpose())) {
            throw new BusinessException("该电脑非出售状态");
        }

        if (computer.getUserId().equals(userId)) {
            throw new BusinessException("不能购买自己的电脑");
        }

        // 检查是否已在购物车
        LambdaQueryWrapper<Cart> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Cart::getUserId, userId).eq(Cart::getComputerId, computerId);
        Cart existing = this.getOne(wrapper);

        if (existing != null) {
            throw new BusinessException("该电脑已在购物车中");
        }

        Cart cart = new Cart();
        cart.setUserId(userId);
        cart.setComputerId(computerId);
        cart.setQuantity(1);
        this.save(cart);
    }

    /**
     * 从购物车移除
     */
    @Transactional(rollbackFor = Exception.class)
    public void removeFromCart(Long userId, Long computerId) {
        LambdaQueryWrapper<Cart> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Cart::getUserId, userId).eq(Cart::getComputerId, computerId);
        this.remove(wrapper);
    }

    /**
     * 清空购物车
     */
    @Transactional(rollbackFor = Exception.class)
    public void clearCart(Long userId) {
        LambdaQueryWrapper<Cart> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Cart::getUserId, userId);
        this.remove(wrapper);
    }

    /**
     * 获取购物车列表
     */
    public CartListVO getCartList(Long userId) {
        LambdaQueryWrapper<Cart> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Cart::getUserId, userId);
        List<Cart> carts = this.list(wrapper);

        List<CartVO> items = new ArrayList<>();
        BigDecimal totalAmount = BigDecimal.ZERO;

        for (Cart cart : carts) {
            Computer computer = computerService.getById(cart.getComputerId());
            if (computer == null) continue;

            CartVO vo = new CartVO();
            vo.setId(cart.getId());
            vo.setComputerId(computer.getId());
            vo.setComputerTitle(computer.getTitle());
            vo.setBrand(computer.getBrand());
            vo.setPrice(computer.getPrice());

            List<String> images = computerImageService.getImageUrls(computer.getId());
            vo.setImageUrl(images.isEmpty() ? null : images.get(0));

            vo.setQuantity(cart.getQuantity());

            BigDecimal price = computer.getPrice() != null ? computer.getPrice() : BigDecimal.ZERO;
            vo.setSubtotal(price.multiply(BigDecimal.valueOf(cart.getQuantity())));

            totalAmount = totalAmount.add(vo.getSubtotal());
            items.add(vo);
        }

        CartListVO result = new CartListVO();
        result.setItems(items);
        result.setTotalAmount(totalAmount);
        result.setTotalCount(items.size());
        return result;
    }

    /**
     * 获取购物车商品数量
     */
    public Integer getCartCount(Long userId) {
        LambdaQueryWrapper<Cart> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Cart::getUserId, userId);
        return Long.valueOf(this.count(wrapper)).intValue();
    }

    /**
     * 批量获取购物车（用于创建订单）
     */
    public List<Cart> getCartItems(Long userId) {
        LambdaQueryWrapper<Cart> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Cart::getUserId, userId);
        return this.list(wrapper);
    }
}