package com.foody_delivery.delivery_api.shared.mapper;

import com.foody_delivery.delivery_api.client.dto.AddressResponse;
import com.foody_delivery.delivery_api.client.dto.ClientResponse;
import com.foody_delivery.delivery_api.client.entity.Client;

public class ClientMapper {

    private ClientMapper(){}

    public static ClientResponse toResponse(Client client){

        return new ClientResponse(

                client.getId(),

                client.getClientCode(),

                client.getName(),

                new AddressResponse(

                        client.getAddress().getStreet(),

                        client.getAddress().getNumber(),

                        client.getAddress().getNeighborhood(),

                        client.getAddress().getCity(),

                        client.getAddress().getState(),

                        client.getAddress().getCountry(),

                        client.getAddress().getZipCode()

                )

        );

    }

}