package com.manav.e_commerce1.controller;



import com.manav.e_commerce1.model.Product;
import com.manav.e_commerce1.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@CrossOrigin(origins="http://localhost:5173/")
@RequestMapping("/api")
public class ProductController {
    @Autowired
    private ProductService service;

    @GetMapping("/")
    public ResponseEntity<List<Product>> getProducts(){
        return new ResponseEntity<>(service.getAllProducts(), HttpStatus.OK);
    }

    @GetMapping("/product/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable int id){
        Product product = service.getProductById(id);
        if(product != null){
            return new ResponseEntity<>(product,HttpStatus.OK);
        }else{
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

//    @PostMapping(value = "/product", consumes = {"multipart/form-data"})
//    public ResponseEntity<?> addProduct(@RequestPart("product") Product product, @RequestPart("imageFile") MultipartFile imageFile){
//        Product savedProduct = null;
//        try{
//            savedProduct = service.addProduct(product,imageFile);
//            return new ResponseEntity<>(savedProduct,HttpStatus.CREATED);
//        }catch(IOException e){
//            return new ResponseEntity<>(e.getMessage(),HttpStatus.INTERNAL_SERVER_ERROR);
//        }
//    }


    @PostMapping("/product")
    public ResponseEntity<Product> addProduct(@RequestBody Product product) throws IOException {
        return new ResponseEntity<>(service.addProduct(product),HttpStatus.CREATED);
    }

}
