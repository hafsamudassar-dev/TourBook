import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import TourCard from '../components/TourCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from 'sonner';

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      const { data } = await api.get('/users/wishlist');
      setWishlist(data);
    } catch (error) {
      toast.error('Failed to load wishlist');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFromWishlist = async (tourId) => {
    try {
      await api.post(`/users/wishlist/${tourId}`);
      setWishlist(wishlist.filter((tour) => tour._id !== tourId));
      toast.success('Removed from wishlist');
    } catch (error) {
      toast.error('Failed to update wishlist');
    }
  };

  const handleViewDetails = (tourId) => {
    navigate(`/tours/${tourId}`);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          My Wishlist
        </h1>

        {wishlist.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-600 dark:text-gray-400 text-lg mb-6">
              Your wishlist is empty
            </p>
            <button
              onClick={() => navigate('/tours')}
              className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-semibold"
            >
              Browse Tours
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlist.map((tour) => (
              <TourCard
                key={tour._id}
                tour={tour}
                onViewDetails={handleViewDetails}
                onAddToWishlist={handleRemoveFromWishlist}
                isInWishlist={true}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
