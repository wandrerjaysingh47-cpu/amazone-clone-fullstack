package com.example.hotelbooking.Model;


import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Getter
@Setter
public class Cart {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Integer id;

    @OneToOne
   @JoinColumn( name = "user_id")
   private Users user;

@OneToMany(mappedBy = "cart" ,cascade = CascadeType.ALL,orphanRemoval = true)
@JsonManagedReference
@JsonIgnore
List<CartItems> items = new ArrayList<>();

}
