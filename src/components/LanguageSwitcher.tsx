import React, { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, Check } from 'lucide-react';

interface LanguageSwitcherProps {
  className?: string;
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ className = '' }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('EN');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Language options with flags and native names
  const languages = [
    { code: 'EN', name: 'English', nativeName: 'English' },
    { code: 'IS', name: 'Icelandic', nativeName: 'Íslenska' }
  ];

  const selectedLang = languages.find(lang => lang.code === selectedLanguage);

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        buttonRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsDropdownOpen(false);
        buttonRef.current?.focus();
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscapeKey);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [isDropdownOpen]);

  // Handle keyboard navigation
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setIsDropdownOpen(!isDropdownOpen);
    } else if (event.key === 'ArrowDown' && !isDropdownOpen) {
      event.preventDefault();
      setIsDropdownOpen(true);
    }
  };

  const handleLanguageSelect = (languageCode: string) => {
    setSelectedLanguage(languageCode);
    setIsDropdownOpen(false);
    // Future: Add actual language switching logic here
    console.log(`Language selected: ${languageCode}`);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <div className={`relative ${className}`}>
      {/* Dropdown Trigger Button */}
      <button
        ref={buttonRef}
        type="button"
        onClick={toggleDropdown}
        onKeyDown={handleKeyDown}
        className="flex items-center space-x-2 text-gray-700 hover:text-blue-800 hover:bg-gray-50 px-3 py-2 text-sm font-medium rounded-md border border-gray-300 hover:border-blue-300 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-1 min-w-[80px]"
        aria-label={`Current language: ${selectedLang?.name}. Click to change language`}
        aria-expanded={isDropdownOpen}
        aria-haspopup="listbox"
      >
        <Globe className="h-4 w-4" aria-hidden="true" />
        <span>{selectedLanguage}</span>
        <ChevronDown 
          className={`h-4 w-4 transition-transform duration-200 ${
            isDropdownOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {/* Dropdown Menu */}
      {isDropdownOpen && (
        <div
          ref={dropdownRef}
          className="absolute right-0 top-full mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-[2000] animate-in fade-in-0 zoom-in-95 duration-200"
          role="listbox"
          aria-label="Language selection"
        >
          <div className="py-2">
            {languages.map((language) => (
              <button
                key={language.code}
                type="button"
                onClick={() => handleLanguageSelect(language.code)}
                className={`w-full flex items-center justify-between px-4 py-3 text-left hover:bg-blue-50 focus:bg-blue-50 focus:outline-none transition-colors duration-150 ${
                  selectedLanguage === language.code
                    ? 'bg-blue-50 text-blue-800'
                    : 'text-gray-700'
                }`}
                role="option"
                aria-selected={selectedLanguage === language.code}
                aria-label={`Select ${language.name} language`}
              >
                <div className="flex flex-col">
                  <span className="font-medium">{language.name}</span>
                  <span className="text-sm text-gray-500">{language.nativeName}</span>
                </div>
                {selectedLanguage === language.code && (
                  <Check className="h-4 w-4 text-blue-800" aria-hidden="true" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;