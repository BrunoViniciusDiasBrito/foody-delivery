package com.foody_delivery.delivery_api.client.entity;

import jakarta.persistence.Embeddable;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Embeddable
public class Address {

    private String street;

    private Integer number;

    private String neighborhood;

    private String city;

    private String state;

    private String country;

    private String zipCode;
}