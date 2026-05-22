package com.campus.recycle.dto;

import lombok.Data;
import java.time.LocalDateTime;

/**
 * 回收申请VO
 */
@Data
public class RecycleRequestVO {
    
    private Long id;
    private Long userId;
    private Long computerId;
    private String computerTitle;  // 电脑标题
    private String computerPurpose; // 电脑用途
    private String recycleMethod;
    private Long pickupAddressId;
    private String pickupAddress;  // 取件地址
    private LocalDateTime appointmentTime;
    private String contactName;
    private String contactPhone;
    private String notes;
    private String status;
    private Long recyclerId;
    private LocalDateTime actualRecycleTime;
    private String recycleNotes;
    private String evaluationResult;
    private java.math.BigDecimal actualPrice;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
