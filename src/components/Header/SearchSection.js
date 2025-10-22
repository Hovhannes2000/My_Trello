import { useState } from 'react';

const SearchSection = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchInput, setShowSearchInput] = useState(false);

  const handleSearchClick = () => {
    setShowSearchInput(true);
  };

  const handleSearchBlur = () => {
    if (!searchQuery.trim()) {
      setShowSearchInput(false);
    }
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div className="search-section">
      {showSearchInput ? (
        <input
          autoFocus
          type="text"
          className="search-input"
          placeholder="Поиск доски..."
          value={searchQuery}
          onChange={handleSearchChange}
          onBlur={handleSearchBlur}
        />
      ) : (
        <span className="search-text" onClick={handleSearchClick}>
          поиск доски
        </span>
      )}
    </div>
  );
};

export default SearchSection;
