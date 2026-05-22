package com.campus.recycle.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.campus.recycle.entity.Payment;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface PaymentMapper extends BaseMapper<Payment> {
}