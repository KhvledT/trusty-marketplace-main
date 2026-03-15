import React from 'react';
import { categories } from '@/data/categories';
import { motion } from 'framer-motion';

interface CategoryNavProps {
  selectedCategory?: string;
  onSelectCategory: (slug: string | null) => void;
}

const CategoryNav: React.FC<CategoryNavProps> = ({ selectedCategory, onSelectCategory }) => {
  return (
    <div className="overflow-x-auto scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
      <div className="flex gap-2 pb-2">
        <button
          onClick={() => onSelectCategory(null)}
          className={`filter-chip whitespace-nowrap ${!selectedCategory ? 'filter-chip-active' : ''}`}
        >
          All
        </button>
        {categories.map((category, index) => (
          <motion.button
            key={category.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2, delay: index * 0.03 }}
            onClick={() => onSelectCategory(category.slug)}
            className={`filter-chip whitespace-nowrap ${selectedCategory === category.slug ? 'filter-chip-active' : ''}`}
          >
            <span className="mr-1">{category.icon}</span>
            {category.name}
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default CategoryNav;
