import React, { useState, useMemo } from 'react'
import Card from '../components/Card'
import { productData } from '../data/products'
import useDocumentTitle from '../hooks/useDocumentTitle'

const Product = () => {
  useDocumentTitle('ECOM1 - Product')
  // state
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  // ✅ UNIQUE categories (NO duplication)
  const categories = useMemo(() => {
    return [...new Set(productData.map(product => product.category))]
  }, [])

  // ✅ FILTER + SEARCH logic
  const filteredProducts = useMemo(() => {
    return productData.filter(product => {
      const matchesSearch =
        product.title.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesCategory =
        selectedCategory === '' || product.category === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [searchTerm, selectedCategory])

  return (
    <section className="container productsSection">
      <h1 className="display-3 fw-bold text-center p-3">
        Explore Our Products
      </h1>
      <hr />

      {/* Search & Filter */}
      <div className="row mb-4">
        {/* SEARCH */}
        <div className="col-md-6">
          <div className="form-group">
            <label className="form-label fw-bold">Search</label>
            <input
              type="text"
              className="form-control"
              placeholder="Search Here"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* FILTER */}
        <div className="col-md-6">
          <div className="form-group">
            <label className="form-label fw-bold">
              Filter by Category
            </label>
            <select
              className="form-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option value={category} key={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* PRODUCTS */}
      <div className="row">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div className="col-lg-4 col-md-6 p-4" key={product.id}>
              <Card
                id={product.id}
                image={product.image}
                title={product.title}
                description={product.description}
                price={product.price}
                category={product.category}
              />
            </div>
          ))
        ) : (
          <p className="text-center fw-bold mt-5">
            No products found
          </p>
        )}
      </div>
    </section>
  )
}

export default Product
