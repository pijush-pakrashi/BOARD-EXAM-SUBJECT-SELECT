import React, { useState, useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';
import '../styles/SchoolSelector.css';

const mockSchools = [
  { id: 1, name: 'Kolkata Boys High School', school_type: 'GOVERNMENT', district: 'Kolkata' },
  { id: 2, name: 'South Point School', school_type: 'PRIVATE', district: 'Kolkata' },
  { id: 3, name: 'Howrah Zilla School', school_type: 'GOVERNMENT', district: 'Howrah' },
  { id: 4, name: 'Don Bosco School', school_type: 'PRIVATE', district: 'Howrah' },
  { id: 5, name: 'Ramakrishna Mission School', school_type: 'PRIVATE', district: 'Narendrapur' },
  { id: 6, name: 'Midnapore Collegiate School', school_type: 'GOVERNMENT', district: 'Midnapore' },
];

const SchoolSelector = ({ selectedSchool, onSelect }) => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('ALL'); // ALL, GOVERNMENT, PRIVATE

  const filteredSchools = useMemo(() => {
    return mockSchools.filter(school => {
      const matchesSearch = school.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            school.district.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === 'ALL' || school.school_type === filterType;
      return matchesSearch && matchesType;
    });
  }, [searchTerm, filterType]);

  return (
    <div className="school-selector fade-in">
      <input
        type="text"
        className="school-selector-search"
        placeholder={t('school.search_placeholder') || 'Search schools by name or district...'}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="school-selector-filters">
        <button 
          type="button"
          className={`filter-btn ${filterType === 'ALL' ? 'active' : ''}`}
          onClick={() => setFilterType('ALL')}
        >
          {t('school.filter_all') || 'All'}
        </button>
        <button 
          type="button"
          className={`filter-btn ${filterType === 'GOVERNMENT' ? 'active' : ''}`}
          onClick={() => setFilterType('GOVERNMENT')}
        >
          {t('school.filter_govt') || 'Government'}
        </button>
        <button 
          type="button"
          className={`filter-btn ${filterType === 'PRIVATE' ? 'active' : ''}`}
          onClick={() => setFilterType('PRIVATE')}
        >
          {t('school.filter_private') || 'Private'}
        </button>
      </div>

      <div className="school-list glass-card">
        {filteredSchools.length > 0 ? (
          filteredSchools.map(school => (
            <div 
              key={school.id} 
              className={`school-item ${selectedSchool?.id === school.id ? 'selected' : ''}`}
              onClick={() => onSelect(school)}
            >
              <div className="school-info">
                <span className="school-name">{school.name}</span>
                <span className="school-district">{school.district}</span>
              </div>
              <span className={`school-type-badge ${school.school_type.toLowerCase()}`}>
                {t(`school.type_${school.school_type.toLowerCase()}`) || school.school_type}
              </span>
            </div>
          ))
        ) : (
          <div className="no-results">
            {t('school.no_results') || 'No schools found.'}
          </div>
        )}
      </div>
    </div>
  );
};

export default SchoolSelector;
