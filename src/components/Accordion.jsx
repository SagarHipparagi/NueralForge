import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import './Accordion.css';

const Accordion = ({ items }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="accordion-container">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={index} className={`accordion-item ${isOpen ? 'open' : ''}`}>
            <button 
              className="accordion-header"
              onClick={() => toggleItem(index)}
              aria-expanded={isOpen}
            >
              <span className="accordion-title">{item.question || item.module}</span>
              <ChevronDown 
                className={`accordion-icon ${isOpen ? 'rotate' : ''}`} 
                size={20} 
              />
            </button>
            <div 
              className="accordion-content"
              style={{ maxHeight: isOpen ? '500px' : '0' }}
            >
              <div className="accordion-inner">
                {item.answer || item.content}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
