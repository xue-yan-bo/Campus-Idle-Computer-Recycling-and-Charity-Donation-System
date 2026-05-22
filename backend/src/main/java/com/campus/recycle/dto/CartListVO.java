package com.campus.recycle.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.util.List;

/**
 * 购物车列表返回VO
 */
@Data
public class CartListVO {
    private List<CartVO> items;
    private BigDecimal totalAmount;
    private Integer totalCount;
}