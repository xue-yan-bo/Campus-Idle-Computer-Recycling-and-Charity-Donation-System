package com.campus.recycle.dto;

import lombok.Data;
import java.math.BigDecimal;

/**
 * 电脑查询DTO
 */
@Data
public class ComputerQueryDTO {

    private String keyword;
    private String brand;
    private String purpose;
    private String status;
    private String auditStatus;
    private BigDecimal minPrice;
    private BigDecimal maxPrice;
    private Long userId;
    private Integer current = 1;
    private Integer size = 10;
}

