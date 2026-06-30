package com.example.hotelbooking.Model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class Product {

    @Id
   @GeneratedValue(strategy = GenerationType.IDENTITY)
    Integer id;
    String productName;
    float price;
    boolean available;
    int quantity;
    String image;
    String companyName;
    String productUrl;
}

