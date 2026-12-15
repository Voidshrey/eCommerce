package com.ecommerce_backend.model;


import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@ToString
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OrderItemModel {
    private Long orderItemId;
    private Long productId;
    private String productName;
    private BigDecimal price;
    private int quantity;
}
