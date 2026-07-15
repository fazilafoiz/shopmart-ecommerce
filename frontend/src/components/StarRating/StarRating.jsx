import { FiStar } from 'react-icons/fi';
import { FaStar, FaStarHalfAlt } from 'react-icons/fa';

const StarRating = ({ rating, numReviews, size = 'sm' }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) stars.push(<FaStar key={i} className="text-amazon-orange" />);
    else if (rating >= i - 0.5) stars.push(<FaStarHalfAlt key={i} className="text-amazon-orange" />);
    else stars.push(<FiStar key={i} className="text-gray-300" />);
  }
  return (
    <div className="flex items-center gap-1">
      <div className={`flex ${size === 'lg' ? 'text-xl' : 'text-sm'}`}>{stars}</div>
      {numReviews !== undefined && (
        <span className={`text-blue-600 hover:text-amazon-orange cursor-pointer ${size === 'lg' ? 'text-sm' : 'text-xs'}`}>
          ({numReviews.toLocaleString()})
        </span>
      )}
    </div>
  );
};

export default StarRating;
