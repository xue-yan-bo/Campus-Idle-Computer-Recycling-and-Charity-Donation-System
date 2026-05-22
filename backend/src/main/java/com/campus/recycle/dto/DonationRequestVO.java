package com.campus.recycle.dto;

import lombok.Data;
import java.time.LocalDateTime;

/**
 * 捐赠申请VO
 */
@Data
public class DonationRequestVO {
    
    private Long id;
    private Long userId;
    private Long computerId;
    private String computerTitle;  // 电脑标题
    private String donationTarget;
    private String targetType;
    private String targetContact;
    private String targetAddress;
    private String donationReason;
    private String status;
    private Long handlerId;
    private String trackingNumber;
    private LocalDateTime shippedTime;
    private LocalDateTime receivedTime;
    private String certificateUrl;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
