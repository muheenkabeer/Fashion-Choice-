import React from 'react';
import './CategoryGrid.css';

const CategoryGrid = () => {
  const categories = [
    {
      id: 1,
      name: "Dresses",
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800",
      link: "/#dresses"
    },
    {
      id: 2,
      name: "Tops",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=800",
      link: "/#tops"
    }
  ];

  return (
    <section className="category-section container-pad reveal">
      <div className="category-header">
        <h2 className="section-title">Shop by Category</h2>
        <a href="#collections" className="view-all-link">VIEW ALL</a>
      </div>
      
      <div className="category-grid">
        {categories.map((category) => (
            <a href={category.link} key={category.id} className="category-card">
              <div className="category-image-wrapper">
                <img src={category.image} alt={category.name} loading="lazy" />
              </div>
              <h3 className="category-name">{category.name}</h3>
            </a>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;
