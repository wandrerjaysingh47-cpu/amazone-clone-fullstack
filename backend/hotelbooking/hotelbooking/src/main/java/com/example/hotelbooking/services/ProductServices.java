package com.example.hotelbooking.services;

import com.example.hotelbooking.Model.Product;
import com.example.hotelbooking.Repo.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductServices {

    @Autowired
   public ProductRepository productRepository;

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }





    public void addProduct(Product p) {
        productRepository.save(p);
    }


    public void deleterProduct(Integer id) {
        productRepository.deleteById(id);
    }

    public ResponseEntity<List<Product>> searchProduct(String searchValue) {
        List<Product> list = productRepository.findTop5ByCompanyNameStartingWith(searchValue);
        return ResponseEntity.ok(list);
    }
}
