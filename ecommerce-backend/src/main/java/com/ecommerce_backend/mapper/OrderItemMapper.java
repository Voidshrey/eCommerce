package com.ecommerce_backend.mapper;

import com.ecommerce_backend.entity.CartItem;
import com.ecommerce_backend.entity.OrderItem;
import com.ecommerce_backend.model.CartItemModel;
import com.ecommerce_backend.model.OrderItemModel;
import org.mapstruct.*;
import org.mapstruct.factory.Mappers;

@Mapper(unmappedTargetPolicy = ReportingPolicy.IGNORE, componentModel = MappingConstants.ComponentModel.SPRING)
public interface OrderItemMapper {
    OrderItemMapper INSTANCE = Mappers.getMapper(OrderItemMapper.class);

    OrderItem toEntity(OrderItemModel orderItemModel);

//    @Mapping(source = "productId", target = "productId")
//    @Mapping(source = "product.name", target = "productName")
//    @Mapping(source = "product.price", target = "price")
//    @Mapping(source = "cart.id", target = "cartId")
    OrderItemModel toDto(OrderItem orderItem);

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    CartItem partialUpdate(CartItemModel cartItemModel, @MappingTarget CartItem cartItem);
}