import React from 'react';
import * as Icons from 'lucide-react';

const CategoryFilter = ({ categories, selectedCategory, onCategoryChange }) => {
  return (
    <div className="bg-white/30 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Categories</h3>
      
      <div className="space-y-2">
        {categories.map((category) => {
          const IconComponent = Icons?.[category.icon] || Icons.HelpCircle;
          const isSelected = selectedCategory === category.id;
          
          return (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${
                isSelected
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'bg-white/40 text-gray-700 hover:bg-white/60'
              }`}
            >
              <div className="flex items-center space-x-3">
                {IconComponent && <IconComponent size={18} />}
                <span className="font-medium">{category.name}</span>
              </div>
              <span className={`text-sm px-2 py-1 rounded-full ${
                isSelected 
                  ? 'bg-white/20 text-white' 
                  : 'bg-white/60 text-gray-600'
              }`}>
                {category.count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryFilter;