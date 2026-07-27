const TourCard = ({ tour, onViewDetails, onAddToWishlist, isInWishlist }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-48">
        <img
          src={tour.images[0] || 'https://via.placeholder.com/400x300'}
          alt={tour.title}
          className="w-full h-full object-cover"
        />
        {tour.featured && (
          <span className="absolute top-2 left-2 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-semibold">
            Featured
          </span>
        )}
        <span className="absolute top-2 right-2 bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
          {tour.duration} Days
        </span>
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-1">
          {tour.title}
        </h3>
        
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
          {tour.description}
        </p>
        
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-1">
            <span className="text-yellow-400">★</span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {tour.rating > 0 ? tour.rating.toFixed(1) : 'New'}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              ({tour.reviewCount})
            </span>
          </div>
          
          <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded">
            {tour.difficulty}
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
              ${tour.price}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">/person</span>
          </div>
          
          <div className="flex space-x-2">
            {onAddToWishlist && (
              <button
                onClick={() => onAddToWishlist(tour._id)}
                className={`p-2 rounded-full ${
                  isInWishlist
                    ? 'bg-red-100 text-red-600'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                } hover:scale-110 transition-transform`}
              >
                ❤️
              </button>
            )}
            <button
              onClick={() => onViewDetails(tour._id)}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 text-sm font-medium"
            >
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourCard;
