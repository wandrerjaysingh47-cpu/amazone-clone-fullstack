package com.example.hotelbooking.Controllers;

import com.example.hotelbooking.Model.Product;
import org.apache.catalina.User;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.example.hotelbooking.services.ProductServices;

import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin(origins = "http://127.0.0.1:5500")
public class ProductController {

    private final ProductServices productServices;

    public ProductController(ProductServices productServices) {
        this.productServices = productServices;
    }



@GetMapping("/products")
@ResponseBody
public List<Product> getProducts(){

    return productServices.getAllProducts();
}

@RequestMapping("/home")
public String greet(){
    return "Welcome To My Website";
}

@PostMapping("/add")
public void addProduct(@RequestBody Product p){
      productServices.addProduct(p);
}

@DeleteMapping("delete/{id}")
    public  void deleteProduct(@PathVariable Integer id){
        productServices.deleterProduct(id);
}



@PostMapping("/products/search")
public ResponseEntity<List<Product>> searchProduct(@RequestBody Map<String,String> payload){

        String searchValue = payload.get("searchValue");

        return productServices.searchProduct(searchValue);
}

}







