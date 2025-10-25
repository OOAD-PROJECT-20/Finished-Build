package com.kodikara.enterprises.repository;

import com.kodikara.enterprises.entity.CartCustomer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CartCustomerRepository extends JpaRepository<CartCustomer, Long> {
    
    Optional<CartCustomer> findByUsername(String username);
    
    Optional<CartCustomer> findByEmail(String email);
    
    Optional<CartCustomer> findByUsernameOrEmail(String username, String email);
    
    List<CartCustomer> findByIsActiveTrue();
    
    @Query("SELECT u FROM CartCustomer u WHERE u.isActive = true AND " +
           "(LOWER(u.username) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "LOWER(u.email) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "LOWER(u.firstName) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "LOWER(u.lastName) LIKE LOWER(CONCAT('%', :searchTerm, '%')))")
    List<CartCustomer> searchUsers(@Param("searchTerm") String searchTerm);
    
    boolean existsByUsername(String username);
    
    boolean existsByEmail(String email);
    
    @Query("SELECT COUNT(u) FROM CartCustomer u WHERE u.isActive = true")
    Long countActiveUsers();
}