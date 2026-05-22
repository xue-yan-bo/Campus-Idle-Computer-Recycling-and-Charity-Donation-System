package com.campus.recycle.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.util.List;

/**
 * 购物车VO
 */
@Data
public class CartVO {
    private Long id;
    private Long computerId;
    private String computerTitle;
    private String brand;
    private BigDecimal price;
    private String imageUrl;
    private Integer quantity;
    private BigDecimal subtotal;
}