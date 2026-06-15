import React, { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient';
import { useAuth } from '@/contexts/AuthContext';
import { Star, CheckCircle, MessageSquare, Loader2, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

export default function ReviewsSection({ productId, productCategory }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { currentUser } = useAuth();

  const fetchReviews = async () => {
    try {
      const records = await pb.collection('reviews').getList(1, 50, {
        filter: `product_id = "${productId}"`,
        expand: 'user_id',
        sort: '-created',
        $autoCancel: false
      });
      setReviews(records.items || []);
    } catch (error) {
      console.error("Error fetching reviews:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [productId]);

  const handleSubmitReview = async (e) => {
    if (e) e.preventDefault();
    console.log('1. Submit button clicked / Form submission triggered');

    const trimmedComment = comment.trim();

    if (!rating) {
      toast.error("Please select a rating (1-5 stars)");
      return;
    }
    if (!trimmedComment) {
      toast.error("Please enter your review text");
      return;
    }

    // Map 'jewellery_products' to 'jewellery' for the database constraint
    const mappedProductType = (productCategory || '').toLowerCase().includes('jewellery') 
      ? 'jewellery' 
      : 'gemstones';

    console.log('2. Form Data collected:', { 
      rating, 
      review_text: trimmedComment, 
      product_id: productId, 
      user_id: currentUser?.id,
      product_type: mappedProductType
    });

    setSubmitting(true);
    try {
      // Check if verified buyer (has completed order with this product)
      let isVerified = false;
      try {
        const orders = await pb.collection('orders').getList(1, 10, {
          filter: `user_id="${currentUser.id}" && order_status="delivered"`,
          $autoCancel: false
        });
        
        isVerified = orders.items.some(order => {
          if (!order.products) return false;
          // Depending on how products are stored in the JSON array
          return order.products.some(item => 
            item.id === productId || item.product_id === productId
          );
        });
      } catch (e) {
        console.warn("Could not verify purchase status:", e);
      }

      const reviewData = {
        product_id: productId,
        product_type: mappedProductType,
        user_id: currentUser.id,
        rating: rating,
        review_text: trimmedComment,
        comment: trimmedComment, // Sending both to ensure backward compatibility with schema
        verified_purchase: isVerified,
        verified_buyer: isVerified
      };

      console.log('3. Calling PocketBase create() with:', reviewData);
      
      const newReview = await pb.collection('reviews').create(reviewData, { $autoCancel: false });
      
      console.log('4. PocketBase create() success:', newReview);

      toast.success("Thank you! Your review has been submitted successfully.");
      
      // Clear form state
      setRating(0);
      setComment('');
      
      // Refresh the list
      fetchReviews();
    } catch (error) {
      console.error('5. PocketBase create() error:', error);
      toast.error(error?.response?.message || "Failed to submit review. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  const avgRating = reviews.length 
    ? (reviews.reduce((a, b) => a + b.rating, 0) / reviews.length).toFixed(1) 
    : 0;

  const isFormValid = rating > 0 && comment.trim().length > 0;

  return (
    <div className="mt-16 pt-12 border-t border-border">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Customer Reviews</h2>
        <div className="w-16 h-1 bg-primary mx-auto"></div>
      </div>
      
      <div className="grid md:grid-cols-12 gap-12 max-w-6xl mx-auto">
        {/* Rating Summary Sidebar */}
        <div className="md:col-span-4 lg:col-span-3">
          <div className="bg-card p-8 rounded-2xl border border-border/50 text-center shadow-sm sticky top-24">
            <h3 className="text-6xl font-serif font-bold text-foreground mb-4">{avgRating}</h3>
            <div className="flex justify-center gap-1.5 mb-3 text-primary">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star 
                  key={star} 
                  className={`w-6 h-6 ${star <= Math.round(avgRating) ? 'fill-current' : 'text-muted-foreground/30'}`} 
                />
              ))}
            </div>
            <p className="text-muted-foreground text-sm font-medium uppercase tracking-wider">
              {reviews.length} {reviews.length === 1 ? 'Review' : 'Reviews'}
            </p>
          </div>
        </div>

        {/* Reviews List & Form */}
        <div className="md:col-span-8 lg:col-span-9 space-y-10">
          {currentUser ? (
            <div className="bg-card/50 p-6 md:p-8 rounded-2xl border border-border shadow-sm space-y-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
              
              <h4 className="font-serif font-semibold text-2xl flex items-center gap-3 text-foreground">
                <MessageSquare className="w-6 h-6 text-primary" /> Write a Review
              </h4>
              
              <div className="space-y-4 relative z-10">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Overall Rating <span className="text-destructive">*</span></label>
                  <div className="flex gap-2 text-primary cursor-pointer">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="focus:outline-none transition-transform hover:scale-110 active:scale-95"
                        aria-label={`Rate ${star} stars`}
                      >
                        <Star 
                          className={`w-8 h-8 transition-colors ${star <= rating ? 'fill-current' : 'text-muted-foreground/20 hover:text-primary/50'}`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="review-text" className="block text-sm font-medium text-foreground mb-2">
                    Your Experience <span className="text-destructive">*</span>
                  </label>
                  <Textarea 
                    id="review-text"
                    placeholder="What did you love about this piece? Share your thoughts..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="min-h-[140px] resize-none bg-background text-foreground border-input focus-visible:ring-primary"
                    disabled={submitting}
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center gap-4 justify-between">
                  <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <Info className="w-4 h-4" /> Your review will be visible to other customers.
                  </p>
                  
                  <Button 
                    type="button" 
                    onClick={handleSubmitReview}
                    disabled={submitting || !isFormValid} 
                    className="w-full sm:w-auto min-w-[160px] pointer-events-auto relative z-20 transition-all duration-200"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      "Submit Review"
                    )}
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-muted/30 p-8 rounded-2xl text-center border border-border/50">
              <p className="text-foreground text-lg mb-4 font-serif">Have you purchased this piece?</p>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">Log in to your account to share your experience and help others make an informed decision.</p>
              <Button variant="default" onClick={() => window.location.href = '/login'} className="px-8 pointer-events-auto relative z-20">
                Log In to Review
              </Button>
            </div>
          )}

          <div className="space-y-6 pt-4">
            <h4 className="font-serif font-semibold text-2xl text-foreground mb-6">Recent Reviews</h4>
            
            {loading ? (
              <div className="space-y-6">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-40 bg-muted/40 rounded-2xl animate-pulse border border-border/50" />
                ))}
              </div>
            ) : reviews.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground bg-card/30 rounded-2xl border border-dashed border-border">
                <MessageSquare className="w-12 h-12 mx-auto mb-4 text-muted-foreground/30" />
                <p className="text-lg">No reviews yet.</p>
                <p className="text-sm mt-1">Be the first to share your thoughts on this product!</p>
              </div>
            ) : (
              <div className="space-y-6">
                {reviews.map((review) => (
                  <div key={review.id} className="bg-card p-6 md:p-8 rounded-2xl border border-border/60 shadow-sm transition-all hover:shadow-md">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <span className="font-bold text-foreground tracking-wide">
                            {review.expand?.user_id?.name || 'Verified Customer'}
                          </span>
                          {(review.verified_buyer || review.verified_purchase) && (
                            <span className="flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2.5 py-1 rounded-full font-medium tracking-wide">
                              <CheckCircle className="w-3.5 h-3.5" /> Verified Purchase
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">
                          {new Date(review.created).toLocaleDateString('en-US', { 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </p>
                      </div>
                      <div className="flex text-primary">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star 
                            key={star} 
                            className={`w-4 h-4 ${star <= review.rating ? 'fill-current' : 'text-muted-foreground/30'}`} 
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-foreground leading-relaxed">
                      {review.review_text || review.comment}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}