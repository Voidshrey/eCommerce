package com.ecommerce_backend.mapper;

import com.ecommerce_backend.entity.Order;
import com.ecommerce_backend.entity.OrderItem;
import com.ecommerce_backend.model.OrderItemModel;
import com.ecommerce_backend.model.OrdersModel;
import org.mapstruct.*;
import org.mapstruct.factory.Mappers;

import java.util.List;

@Mapper(unmappedTargetPolicy = ReportingPolicy.IGNORE, componentModel = MappingConstants.ComponentModel.SPRING)
public interface OrderMapper {

    OrderMapper INSTANCE = Mappers.getMapper(OrderMapper.class);
    @Mapping(source = "userId", target = "userId.id")
    Order toEntity(OrdersModel ordersModel);

    @Mapping(source = "userId.id" , target = "userId")
    @Mapping(source = "orderItems", target = "items")
    @Mapping(source = "id",target = "orderId")
    OrdersModel toDto(Order order);

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    @Mapping(source = "userId", target = "userId.id")
    Order partialUpdate(OrdersModel ordersModel, @MappingTarget Order order);

    @Mapping(source = "id", target = "orderItemId")
    OrderItemModel toOrderItemDto(OrderItem orderItem);

    List<OrdersModel> toListModel(List<Order> orders);
}