package com.example.hotelbooking.services;

import com.example.hotelbooking.Model.CartItems;
import com.example.hotelbooking.Model.Cart;
import com.example.hotelbooking.Model.Product;
import com.example.hotelbooking.Model.Users;
import com.example.hotelbooking.Repo.CartItemsRepository;
import com.example.hotelbooking.Repo.CartRepository;
import com.example.hotelbooking.Repo.ProductRepository;
import com.example.hotelbooking.Repo.UsersRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CartService {
   @Autowired
    public ProductRepository productRepository;
    @Autowired
    public CartItemsRepository cartItemsRepository;
    @Autowired
    public CartRepository cartRepository;
    @Autowired
    public UsersRepo usersRepo;
   ;



    public String addItemToCart(String username,int product_id,int quantity) {
    Users user = usersRepo.findByUsername(username);
            int id;
    if(user==null){
        throw new RuntimeException("No USer FOund");
    }else{
        id = user.getId();
    }

    Cart cart = cartRepository.findByUserId(id).orElseThrow(() ->  new RuntimeException("cart not found"));
    Product product = productRepository.findById(product_id).orElseThrow(() -> new RuntimeException("No product found"));

    for(int i = 0;i<cart.getItems().size();i++){

        CartItems currentItem = cart.getItems().get(i);
        if(cart.getItems().get(i).getProduct().equals(product ) && cart.getItems().get(i).getCart().equals(cart)){
            cart.getItems().get(i).setQuantity(cart.getItems().get(i).getQuantity() + quantity);
            cartItemsRepository.save(currentItem);
            return "item updated succesfully";
        }

    }

    CartItems cartItems =  new CartItems();
    cartItems.setCart(cart);
    cartItems.setProduct(product);
    cartItems.setQuantity(quantity);

    cartItemsRepository.save(cartItems);

    return "item added";
    }

    public List<CartItems> getCart(String username) {

        Users user = usersRepo.findByUsername(username);

        if(user == null){
            throw new RuntimeException("User Not Found");
        }

        int id = user.getId();
        Cart cart = cartRepository.findByUserId(id).orElseThrow(()->new RuntimeException("no such cart"));


        return cart.getItems();

    }

    public void deleteFromCart( int id) {
        cartItemsRepository.deleteById(id);
    }
}
