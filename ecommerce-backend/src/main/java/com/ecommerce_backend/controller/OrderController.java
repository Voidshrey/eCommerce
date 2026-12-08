package com.ecommerce_backend.controller;

import com.ecommerce_backend.entity.Order;
import com.ecommerce_backend.entity.Product;
import com.ecommerce_backend.model.CheckoutRequestModel;
import com.ecommerce_backend.model.OrderStatusRequestModel;
import com.ecommerce_backend.model.OrdersModel;
import com.ecommerce_backend.service.OrdersService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

import static org.springframework.http.HttpHeaders.AUTHORIZATION;

@RequestMapping("/api/orders")
@RestController
public class OrderController {

    private final OrdersService service;

    public OrderController(OrdersService service) {
        this.service = service;
    }


    @PostMapping("/checkout")
    public ResponseEntity<String> processCheckout(@RequestBody CheckoutRequestModel checkoutRequestModel, HttpServletRequest httpServletRequest) {
        service.createCheckout(httpServletRequest, checkoutRequestModel);
        return ResponseEntity.ok("checkout successfully!!");
    }

    @PostMapping("/my-orders")
    public ResponseEntity<List<OrdersModel>> getMyOrders(HttpServletRequest httpServletRequest) {
        return ResponseEntity.ok(service.getMyOrders(httpServletRequest));
    }

    @GetMapping
    public ResponseEntity<List<OrdersModel>> getAllOrders() {
        return ResponseEntity.ok(service.findAllOrders());
    }

    @PutMapping("/{orderId}/status")
    public ResponseEntity<String> updateOrderStatus(@PathVariable("orderId") Long orderId, @RequestBody OrderStatusRequestModel orderStatusRequestModel) {
        service.updateOrderStatus(orderId, orderStatusRequestModel);
        return ResponseEntity.ok("updated successfully");
    }

}
