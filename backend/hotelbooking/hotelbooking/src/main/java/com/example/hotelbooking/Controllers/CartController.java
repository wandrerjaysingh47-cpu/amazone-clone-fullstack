package com.example.hotelbooking.Controllers;


import com.example.hotelbooking.Model.Cart;
import com.example.hotelbooking.Model.CartItems;
import com.example.hotelbooking.services.CartService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin(origins = "http://127.0.0.1:5500")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService =cartService;
    }



    @PostMapping("/cart/add")

    public ResponseEntity<String> addToCart(@RequestBody Map<String, Integer> payload,Authentication authentication) {


        String username = authentication.getName();
        int product_id = payload.get("product_id");
        int quantity  = payload.get("quantity");

        String result = cartService.addItemToCart(username, product_id, quantity);

        return ResponseEntity.ok(result);


    }
@GetMapping("/cart")
    public ResponseEntity<List<CartItems>> getCart(Authentication authentication){

        String username = authentication.getName();

        List<CartItems> items = cartService.getCart(username);

       return ResponseEntity.ok(items);
}

@DeleteMapping("/cart/delete/{id}")
public void deleteFromCart(@PathVariable int id) {

        cartService.deleteFromCart(id);

    }
}
