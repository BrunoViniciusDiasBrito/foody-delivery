package com.foody_delivery.delivery_api.shared.mapper;

import com.foody_delivery.delivery_api.auth.dto.UserResponse;
import com.foody_delivery.delivery_api.user.entity.User;

public class UserMapper {

    private UserMapper(){}

    public static UserResponse toResponse(User user){

        return new UserResponse(

                user.getId(),

                user.getName(),

                user.getEmail()

        );

    }

}