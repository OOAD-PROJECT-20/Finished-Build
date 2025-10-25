package com.kodikara.enterprises.repository;

import com.kodikara.enterprises.entity.Cart;
import com.kodikara.enterprises.entity.CartCustomer;
import com.kodikara.enterprises.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CartRepository extends JpaRepository<Cart, Long> {
    
    List<Cart> findByUser(CartCustomer user);
    
    List<Cart> findByUserId(Long userId);
    
    Optional<Cart> findByUserAndProduct(CartCustomer user, Product product);
    
    Optional<Cart> findByUserIdAndProductId(Long userId, Long productId);
    
    @Query("SELECT c FROM Cart c WHERE c.user.id = :userId ORDER BY c.createdAt DESC")
    List<Cart> findByUserIdOrderByCreatedAtDesc(@Param("userId") Long userId);
    
    @Query("SELECT SUM(c.quantity) FROM Cart c WHERE c.user.id = :userId")
    Integer getTotalItemsInCart(@Param("userId") Long userId);
    
    @Query("SELECT SUM(c.quantity * c.product.price) FROM Cart c WHERE c.user.id = :userId")
    Double getTotalCartValue(@Param("userId") Long userId);
    
    void deleteByUser(CartCustomer user);
    
    void deleteByUserId(Long userId);
    
    void deleteByUserAndProduct(CartCustomer user, Product product);
    
    void deleteByUserIdAndProductId(Long userId, Long productId);
    
    @Query("SELECT COUNT(c) FROM Cart c WHERE c.user.id = :userId")
    Long countByUserId(@Param("userId") Long userId);
}

