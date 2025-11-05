// lib/reviews/google-integration.ts
import { google } from 'googleapis'

interface GoogleReview {
  reviewId: string
  reviewer: {
    displayName: string
    profilePhotoUrl?: string
  }
  starRating: 'ONE' | 'TWO' | 'THREE' | 'FOUR' | 'FIVE'
  comment?: string
  createTime: string
  updateTime: string
  reviewReply?: {
    comment: string
    updateTime: string
  }
}

export class GoogleReviewsService {
  private mybusiness: any

  constructor(private credentials: any) {
    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/business.manage']
    })
    
    this.mybusiness = google.mybusinessbusinessinformation({
      version: 'v1',
      auth
    })
  }

  async fetchReviews(locationId: string): Promise<GoogleReview[]> {
    try {
      const response = await this.mybusiness.locations.reviews.list({
        parent: `locations/${locationId}`
      })

      return response.data.reviews || []
    } catch (error) {
      console.error('Error fetching Google reviews:', error)
      throw new Error('Failed to fetch Google reviews')
    }
  }

  async replyToReview(locationId: string, reviewId: string, reply: string): Promise<void> {
    try {
      await this.mybusiness.locations.reviews.reply({
        name: `locations/${locationId}/reviews/${reviewId}`,
        requestBody: {
          comment: reply
        }
      })
    } catch (error) {
      console.error('Error replying to Google review:', error)
      throw new Error('Failed to reply to Google review')
    }
  }

  async syncGoogleReviews(locationId: string, supabaseLocationId: string): Promise<number> {
    try {
      const googleReviews = await this.fetchReviews(locationId)
      let syncedCount = 0

      for (const review of googleReviews) {
        const existingReview = await this.checkExistingGoogleReview(review.reviewId)
        
        if (!existingReview) {
          await this.saveGoogleReview(review, supabaseLocationId)
          syncedCount++
        }
      }

      return syncedCount
    } catch (error) {
      console.error('Error syncing Google reviews:', error)
      throw error
    }
  }

  private async checkExistingGoogleReview(googleReviewId: string): Promise<boolean> {
    const { supabase } = await import('../supabase/client')
    
    const { data } = await supabase
      .from('reviews')
      .select('id')
      .eq('google_review_id', googleReviewId)
      .single()

    return !!data
  }

  private async saveGoogleReview(review: GoogleReview, locationId: string): Promise<void> {
    const { supabase } = await import('../supabase/client')
    
    const ratingMap = {
      'ONE': 1, 'TWO': 2, 'THREE': 3, 'FOUR': 4, 'FIVE': 5
    }

    await supabase.from('reviews').insert({
      google_review_id: review.reviewId,
      customer_name: review.reviewer.displayName,
      rating: ratingMap[review.starRating],
      review_text: review.comment || '',
      location: locationId,
      created_at: review.createTime,
      updated_at: review.updateTime,
      is_verified: true,
      source: 'google',
      status: 'approved',
      response_text: review.reviewReply?.comment,
      response_date: review.reviewReply?.updateTime
    })
  }

  static ratingToGoogleFormat(rating: number): 'ONE' | 'TWO' | 'THREE' | 'FOUR' | 'FIVE' {
    const ratingMap: { [key: number]: 'ONE' | 'TWO' | 'THREE' | 'FOUR' | 'FIVE' } = {
      1: 'ONE', 2: 'TWO', 3: 'THREE', 4: 'FOUR', 5: 'FIVE'
    }
    return ratingMap[rating] || 'FIVE'
  }
}