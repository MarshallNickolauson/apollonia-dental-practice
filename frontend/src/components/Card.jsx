import PropTypes from 'prop-types';

const Card = ({ children, className = '', hover = false, ...props }) => {
  const hoverClass = hover ? 'hover:shadow-xl transition-shadow duration-300' : '';

  return (
    <div
      className={`bg-white rounded-lg shadow-md border border-gray-200 p-6 ${hoverClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

Card.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  hover: PropTypes.bool,
};

export default Card;
