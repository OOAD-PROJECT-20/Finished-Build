package com.kodikara.enterprises.controller;

import com.kodikara.enterprises.entity.CartCustomer;
import com.kodikara.enterprises.service.CartCustomerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/customers")
@CrossOrigin(origins = "http://localhost:3000")
public class CartCustomerController {
    
    @Autowired
    private CartCustomerService cartCustomerService;
    
    @GetMapping
    public ResponseEntity<List<CartCustomer>> getAllCustomers() {
        List<CartCustomer> customers = cartCustomerService.getAllCustomers();
        return ResponseEntity.ok(customers);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<CartCustomer> getCustomerById(@PathVariable Long id) {
        Optional<CartCustomer> customer = cartCustomerService.getCustomerById(id);
        return customer.map(ResponseEntity::ok)
                  .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/username/{username}")
    public ResponseEntity<CartCustomer> getCustomerByUsername(@PathVariable String username) {
        Optional<CartCustomer> customer = cartCustomerService.getCustomerByUsername(username);
        return customer.map(ResponseEntity::ok)
                  .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/email/{email}")
    public ResponseEntity<CartCustomer> getCustomerByEmail(@PathVariable String email) {
        Optional<CartCustomer> customer = cartCustomerService.getCustomerByEmail(email);
        return customer.map(ResponseEntity::ok)
                  .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/search")
    public ResponseEntity<List<CartCustomer>> searchCustomers(@RequestParam String q) {
        List<CartCustomer> customers = cartCustomerService.searchCustomers(q);
        return ResponseEntity.ok(customers);
    }
    
    @PostMapping
    public ResponseEntity<CartCustomer> createCustomer(@RequestBody CartCustomer customer) {
        try {
            CartCustomer createdCustomer = cartCustomerService.createCustomer(customer);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdCustomer);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<CartCustomer> updateCustomer(@PathVariable Long id, @RequestBody CartCustomer customerDetails) {
        try {
            CartCustomer updatedCustomer = cartCustomerService.updateCustomer(id, customerDetails);
            return ResponseEntity.ok(updatedCustomer);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCustomer(@PathVariable Long id) {
        try {
            cartCustomerService.deleteCustomer(id);
            return ResponseEntity.noContent().build();
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    @DeleteMapping("/{id}/permanent")
    public ResponseEntity<Void> permanentlyDeleteCustomer(@PathVariable Long id) {
        try {
            cartCustomerService.permanentlyDeleteCustomer(id);
            return ResponseEntity.noContent().build();
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    @GetMapping("/username/{username}/exists")
    public ResponseEntity<Boolean> usernameExists(@PathVariable String username) {
        boolean exists = cartCustomerService.usernameExists(username);
        return ResponseEntity.ok(exists);
    }
    
    @GetMapping("/email/{email}/exists")
    public ResponseEntity<Boolean> emailExists(@PathVariable String email) {
        boolean exists = cartCustomerService.emailExists(email);
        return ResponseEntity.ok(exists);
    }
    
    @GetMapping("/count")
    public ResponseEntity<Long> getActiveCustomerCount() {
        long count = cartCustomerService.getActiveCustomerCount();
        return ResponseEntity.ok(count);
    }
}