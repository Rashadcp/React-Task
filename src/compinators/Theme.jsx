import  { useState } from "react";


function Theme({ data }) {
  // State to track the currently open index
  const [openIndex, setOpenIndex] = useState(null);

  // Handle click on an accordion item
  const toggleAccordion = (index) => {
    // If the clicked item is already open, close it
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      // Otherwise, open the clicked item
      setOpenIndex(index);
    }
  };

  return (
    <div style={styles.container}>
      {data.map((item, index) => (
        <div key={index} style={styles.item}>
          {/* Accordion Title */}
          <div
            style={styles.title}
            onClick={() => toggleAccordion(index)}
          >
            {item.title}
          </div>

          {/* Accordion Content - Show only if active */}
          {openIndex === index && (
            <div style={styles.content}>
              {item.content}
            </div>
          )}
        </div>
      ))}

      
    </div>
  );
  
}

export default Theme