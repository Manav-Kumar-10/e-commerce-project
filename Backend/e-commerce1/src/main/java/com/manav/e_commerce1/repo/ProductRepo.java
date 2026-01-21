package com.manav.e_commerce1.repo;

import com.manav.e_commerce1.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepo extends JpaRepository<Product,Integer> {
}
