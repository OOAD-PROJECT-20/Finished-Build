package com.kodikara.enterprises.repository;

import com.kodikara.enterprises.entity.CartProduct;
import com.kodikara.enterprises.entity.CartCustomer;
import com.kodikara.enterprises.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CartProductRepository extends JpaRepository<CartProduct, Long> {
    
    List<CartProduct> findByUser(CartCustomer user);
    
    List<CartProduct> findByUserId(Long userId);
    
    List<CartProduct> findByProduct(Product product);
    
    List<CartProduct> findByProductId(Long productId);
    
    @Query("SELECT cp FROM CartProduct cp WHERE cp.user.id = :userId ORDER BY cp.createdAt ASC")
    List<CartProduct> findByUserIdOrderByCreatedAtAsc(@Param("userId") Long userId);
    
    @Query("SELECT cp FROM CartProduct cp WHERE cp.product.id = :productId ORDER BY cp.createdAt DESC")
    List<CartProduct> findByProductIdOrderByCreatedAtDesc(@Param("productId") Long productId);
    
    @Query("SELECT SUM(cp.quantity) FROM CartProduct cp WHERE cp.product.id = :productId")
    Integer getTotalQuantityByProductId(@Param("productId") Long productId);
    
    @Query("SELECT SUM(cp.totalPrice) FROM CartProduct cp WHERE cp.product.id = :productId")
    Double getTotalPriceByProductId(@Param("productId") Long productId);
    
    @Query("SELECT cp.product, SUM(cp.quantity) as totalQuantity FROM CartProduct cp GROUP BY cp.product ORDER BY totalQuantity DESC")
    List<Object[]> getTopCartProducts();
}