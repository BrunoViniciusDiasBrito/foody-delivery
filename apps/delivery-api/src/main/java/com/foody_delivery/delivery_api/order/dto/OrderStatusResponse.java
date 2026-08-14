package com.foody_delivery.delivery_api.order.dto;

import java.util.List;

public record OrderStatusResponse(

        String current,

        List<String> previous

) {}