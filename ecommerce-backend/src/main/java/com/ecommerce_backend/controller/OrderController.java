package com.ecommerce_backend.controller;

import com.ecommerce_backend.entity.Product;
import com.ecommerce_backend.model.CheckoutRequestModel;
import com.ecommerce_backend.service.OrdersService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;

import static org.springframework.http.HttpHeaders.AUTHORIZATION;

@RequestMapping("/api/orders")
@RestController
public class OrderController {

    private  final OrdersService service;

    public OrderController(OrdersService service) {
        this.service = service;
    }


    @PostMapping("/checkout")
    public ResponseEntity<String> processCheckout(@RequestBody CheckoutRequestModel checkoutRequestModel, HttpServletRequest httpServletRequest){
        service.createCheckout(httpServletRequest,checkoutRequestModel);
        return ResponseEntity.ok("checkout successfully!!");
    }

}
