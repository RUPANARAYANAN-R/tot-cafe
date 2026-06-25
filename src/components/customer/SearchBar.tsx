'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  resultCount?: number;
}

export default function SearchBar({ onSearch, resultCount }: SearchBarProps) {
  const [query, setQuery] = useState('');

  const handleChange = useCallback(
    (value: string) => {
      setQuery(value);
      onSearch(value);
    },
    [onSearch]
  );

  const handleClear = () => {
    setQuery('');
    onSearch('');
  };

  return (
    <div className="px-4 pb-3">
      <motion.div
        layout
        className="relative"
      >
        <div className="relative flex items-center">
          <Search className="absolute left-4 w-5 h-5 text-muted-dark z-10" />
          <input
            type="search"
            value={query}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Search for burgers, pizza, drinks..."
            className="w-full pl-12 pr-10 py-3.5 bg-card border border-border rounded-2xl text-white text-sm placeholder:text-muted-dark focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all duration-200 outline-none"
          />
          <AnimatePresence>
            {query && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={handleClear}
                className="absolute right-4 p-1 rounded-full bg-border hover:bg-card-hover transition-colors"
              >
                <X className="w-3.5 h-3.5 text-muted" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Results count */}
        <AnimatePresence>
          {query && resultCount !== undefined && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="text-xs text-muted mt-2 ml-1"
            >
              {resultCount === 0 ? (
                <span>No items found for &ldquo;{query}&rdquo;</span>
              ) : (
                <span>
                  {resultCount} item{resultCount !== 1 ? 's' : ''} found
                </span>
              )}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
