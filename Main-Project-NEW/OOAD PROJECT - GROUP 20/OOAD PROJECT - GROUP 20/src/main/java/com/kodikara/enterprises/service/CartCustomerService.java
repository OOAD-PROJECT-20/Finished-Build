package com.kodikara.enterprises.service;

import com.kodikara.enterprises.entity.CartCustomer;
import com.kodikara.enterprises.repository.CartCustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class CartCustomerService {
    
    @Autowired
    private CartCustomerRepository cartCustomerRepository;
    
    public List<CartCustomer> getAllCustomers() {
        return cartCustomerRepository.findByIsActiveTrue();
    }
    
    public Optional<CartCustomer> getCustomerById(Long id) {
        return cartCustomerRepository.findById(id);
    }
    
    public Optional<CartCustomer> getCustomerByUsername(String username) {
        return cartCustomerRepository.findByUsername(username);
    }
    
    public Optional<CartCustomer> getCustomerByEmail(String email) {
        return cartCustomerRepository.findByEmail(email);
    }
    
    public Optional<CartCustomer> getCustomerByUsernameOrEmail(String usernameOrEmail) {
        return cartCustomerRepository.findByUsernameOrEmail(usernameOrEmail, usernameOrEmail);
    }
    
    public List<CartCustomer> searchCustomers(String searchTerm) {
        if (searchTerm == null || searchTerm.trim().isEmpty()) {
            return getAllCustomers();
        }
        return cartCustomerRepository.searchUsers(searchTerm.trim());
    }
    
    public CartCustomer createCustomer(CartCustomer customer) {
        // Check if username already exists
        if (cartCustomerRepository.existsByUsername(customer.getUsername())) {
            throw new IllegalArgumentException("Username '" + customer.getUsername() + "' already exists");
        }
        
        // Check if email already exists
        if (cartCustomerRepository.existsByEmail(customer.getEmail())) {
            throw new IllegalArgumentException("Email '" + customer.getEmail() + "' already exists");
        }
        
        return cartCustomerRepository.save(customer);
    }
    
    public CartCustomer updateCustomer(Long id, CartCustomer customerDetails) {
        Optional<CartCustomer> optionalCustomer = cartCustomerRepository.findById(id);
        if (optionalCustomer.isEmpty()) {
            throw new IllegalArgumentException("Customer not found with id: " + id);
        }
        
        CartCustomer customer = optionalCustomer.get();
        
        // Check username uniqueness if changed
        if (customerDetails.getUsername() != null && !customerDetails.getUsername().equals(customer.getUsername())) {
            if (cartCustomerRepository.existsByUsername(customerDetails.getUsername())) {
                throw new IllegalArgumentException("Username '" + customerDetails.getUsername() + "' already exists");
            }
            customer.setUsername(customerDetails.getUsername());
        }
        
        // Check email uniqueness if changed
        if (customerDetails.getEmail() != null && !customerDetails.getEmail().equals(customer.getEmail())) {
            if (cartCustomerRepository.existsByEmail(customerDetails.getEmail())) {
                throw new IllegalArgumentException("Email '" + customerDetails.getEmail() + "' already exists");
            }
            customer.setEmail(customerDetails.getEmail());
        }
        
        // Update other fields
        if (customerDetails.getPassword() != null) {
            customer.setPassword(customerDetails.getPassword());
        }
        if (customerDetails.getFirstName() != null) {
            customer.setFirstName(customerDetails.getFirstName());
        }
        if (customerDetails.getLastName() != null) {
            customer.setLastName(customerDetails.getLastName());
        }
        if (customerDetails.getPhone() != null) {
            customer.setPhone(customerDetails.getPhone());
        }
        if (customerDetails.getAddress() != null) {
            customer.setAddress(customerDetails.getAddress());
        }
        if (customerDetails.getIsActive() != null) {
            customer.setIsActive(customerDetails.getIsActive());
        }
        
        return cartCustomerRepository.save(customer);
    }
    
    public void deleteCustomer(Long id) {
        Optional<CartCustomer> optionalCustomer = cartCustomerRepository.findById(id);
        if (optionalCustomer.isEmpty()) {
            throw new IllegalArgumentException("Customer not found with id: " + id);
        }
        
        CartCustomer customer = optionalCustomer.get();
        customer.setIsActive(false);
        cartCustomerRepository.save(customer);
    }
    
    public void permanentlyDeleteCustomer(Long id) {
        if (!cartCustomerRepository.existsById(id)) {
            throw new IllegalArgumentException("Customer not found with id: " + id);
        }
        cartCustomerRepository.deleteById(id);
    }
    
    public boolean usernameExists(String username) {
        return cartCustomerRepository.existsByUsername(username);
    }
    
    public boolean emailExists(String email) {
        return cartCustomerRepository.existsByEmail(email);
    }
    
    public long getActiveCustomerCount() {
        Long count = cartCustomerRepository.countActiveUsers();
        return count != null ? count : 0;
    }
}