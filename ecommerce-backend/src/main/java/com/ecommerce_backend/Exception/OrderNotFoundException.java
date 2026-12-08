package com.ecommerce_backend.Exception;

public class OrderNotFoundException extends RuntimeException{

   public OrderNotFoundException(Long id){
        super("Order not found for id :" +id);
    }

    public OrderNotFoundException(String msg){
        super(msg);
    }
}
