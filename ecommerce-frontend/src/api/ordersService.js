import axiosClient from "./axiosClient";

export const orderService = {
  orderCheckout: async (shippingAddress) => {
    const response = await axiosClient.post(`/orders/checkout`, {
      shippingAddress,
    });
    return response;
  },
  myOrders: async () => {
    const response = await axiosClient.post(`/orders/my-orders`);
    return response;
  },
};
