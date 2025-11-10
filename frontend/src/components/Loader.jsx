import { ClipLoader } from 'react-spinners';
import PropTypes from 'prop-types';

const Loader = ({ size = 50, color = '#3b82f6', text = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <ClipLoader color={color} size={size} />
      {text && <p className="mt-4 text-gray-600 font-medium">{text}</p>}
    </div>
  );
};

Loader.propTypes = {
  size: PropTypes.number,
  color: PropTypes.string,
  text: PropTypes.string,
};

export default Loader;
