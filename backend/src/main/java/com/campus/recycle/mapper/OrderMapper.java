package com.campus.recycle.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.campus.recycle.entity.Order;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface OrderMapper extends BaseMapper<Order> {
}