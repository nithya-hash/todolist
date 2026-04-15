import React from 'react';

const Footer = ({length}) => {
  return (
    <footer>
        {length} items {length===1?"item":"items"}
    </footer>
  );
};
export default Footer;