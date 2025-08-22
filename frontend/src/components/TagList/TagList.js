import React from 'react';

const TagList = ({ tags, onTagClick }) => {
  return (
    <div className="space-y-2">
      {tags.map(tag => (
        <button
          key={tag.id}
          className="block w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md transition-colors duration-200"
          onClick={() => onTagClick && onTagClick(tag)}
        >
          {tag.name}
        </button>
      ))}
    </div>
  );
};

export default TagList;