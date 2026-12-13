package com.example.ecommerce.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.ecommerce.DTO.CategoryDTO;
import com.example.ecommerce.DTO.ProductDTO;
import com.example.ecommerce.service.CategoryService;
import com.example.ecommerce.service.ProductService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@RestController
@RequestMapping("/api/categories")
public class Categorycontroller {

    private final CategoryService categoryService;
    private final ProductService productService;

    public Categorycontroller(CategoryService categoryService,
                              ProductService productService) {
        this.categoryService = categoryService;
        this.productService = productService;
    }

    // Add Category
    @PostMapping
    public CategoryDTO addCategory(@RequestBody CategoryDTO dto) {
        return categoryService.addCategory(dto);
    }
    @PostMapping("/categories/{categoryId}/products")
    public ResponseEntity<ProductDTO> addProduct(
            @PathVariable Long categoryId,
            @RequestBody ProductDTO productDTO) {

        return ResponseEntity.ok(
            productService.updateProduct(categoryId, productDTO)
        );
    }
    @PostMapping("/{categoryId}/products")
    public ProductDTO addProductToCategory(
            @PathVariable Long categoryId,
            @RequestBody ProductDTO dto) {

        dto.setCategoryId(categoryId);

        return productService.addProduct(dto);
    }

    // Get All Categories
    @GetMapping
    public List<CategoryDTO> getAllCategories() {
        return categoryService.getAllCategories();
    }
    @GetMapping("/products")
    public List<ProductDTO> getAllProducts() {

        return productService.getAllProducts();
    }

    // Get Category By ID
    @GetMapping("/{id}")
    public CategoryDTO getCategoryById(@PathVariable Long id) {
        return categoryService.getCategoryById(id);
    }

    // Update Category
    @PutMapping("/{id}")
    public CategoryDTO updateCategory(
            @PathVariable Long id,
            @RequestBody CategoryDTO dto) {

        return categoryService.updateCategory(id, dto);
    }
    

    // Delete Category
    @DeleteMapping("/{id}")
    public String deleteCategory(@PathVariable Long id) {
        categoryService.deleteCategory(id);
        return "Category deleted successfully";
    }

    // Get Products By Category ID
    @GetMapping("/product/{id}")
    public List<ProductDTO> getProductsByCategory(
            @PathVariable Long id) {

        return productService.getProductsByCategory(id);
    }
    @GetMapping("/{categoryId}/products/{productId}")
    public ProductDTO getProductByCategoryAndProduct(
            @PathVariable Long categoryId,
            @PathVariable Long productId) {

        return productService.getProductByCategoryAndProduct(
                categoryId, productId);
    }
    
    
}
