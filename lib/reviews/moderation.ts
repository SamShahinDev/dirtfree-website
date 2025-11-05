// lib/reviews/moderation.ts
import { ReviewSubmission, ReviewModerationResult } from './types'

const PROFANITY_LIST = [
  // Add comprehensive profanity list
  'damn', 'hell', 'stupid', 'idiot', 'scam', 'rip-off', 'terrible', 'awful'
  // In production, use a more comprehensive list or external service
]

const SPAM_INDICATORS = [
  'click here',
  'visit our website',
  'best price',
  'call now',
  'limited time',
  'act fast'
]

export class ReviewModerationService {
  static async moderateReview(review: ReviewSubmission): Promise<ReviewModerationResult> {
    const flaggedContent: string[] = []
    let confidenceScore = 1.0
    let requiresManualReview = false

    // Check for profanity
    const profanityFlags = this.checkProfanity(review.review_text)
    if (profanityFlags.length > 0) {
      flaggedContent.push(...profanityFlags.map(word => `Profanity: ${word}`))
      confidenceScore -= 0.3
    }

    // Check for spam indicators
    const spamFlags = this.checkSpamContent(review.review_text)
    if (spamFlags.length > 0) {
      flaggedContent.push(...spamFlags.map(indicator => `Spam: ${indicator}`))
      confidenceScore -= 0.4
      requiresManualReview = true
    }

    // Check review length and quality
    if (review.review_text.length < 10) {
      flaggedContent.push('Review too short')
      confidenceScore -= 0.2
    }

    // Check for suspicious patterns
    if (this.hasSuspiciousPatterns(review)) {
      flaggedContent.push('Suspicious patterns detected')
      confidenceScore -= 0.3
      requiresManualReview = true
    }

    // Check rating vs content sentiment mismatch
    if (this.hasRatingSentimentMismatch(review)) {
      flaggedContent.push('Rating/sentiment mismatch')
      confidenceScore -= 0.2
      requiresManualReview = true
    }

    const isApproved = confidenceScore >= 0.7 && flaggedContent.length === 0
    const suggestedResponse = this.generateSuggestedResponse(review)

    return {
      is_approved: isApproved,
      flagged_content: flaggedContent,
      confidence_score: Math.max(0, confidenceScore),
      requires_manual_review: requiresManualReview || !isApproved,
      suggested_response: suggestedResponse
    }
  }

  private static checkProfanity(text: string): string[] {
    const lowerText = text.toLowerCase()
    return PROFANITY_LIST.filter(word => 
      lowerText.includes(word.toLowerCase())
    )
  }

  private static checkSpamContent(text: string): string[] {
    const lowerText = text.toLowerCase()
    return SPAM_INDICATORS.filter(indicator => 
      lowerText.includes(indicator.toLowerCase())
    )
  }

  private static hasSuspiciousPatterns(review: ReviewSubmission): boolean {
    const text = review.review_text.toLowerCase()
    
    // Check for repeated characters
    if (/(.)\1{4,}/.test(text)) return true
    
    // Check for excessive capitalization
    const upperCaseRatio = (text.match(/[A-Z]/g) || []).length / text.length
    if (upperCaseRatio > 0.5) return true
    
    // Check for excessive punctuation
    const punctuationRatio = (text.match(/[!?.,;:]/g) || []).length / text.length
    if (punctuationRatio > 0.2) return true
    
    return false
  }

  private static hasRatingSentimentMismatch(review: ReviewSubmission): boolean {
    const text = review.review_text.toLowerCase()
    const positiveWords = ['great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'love', 'perfect']
    const negativeWords = ['terrible', 'awful', 'horrible', 'worst', 'hate', 'bad', 'poor']
    
    const positiveCount = positiveWords.filter(word => text.includes(word)).length
    const negativeCount = negativeWords.filter(word => text.includes(word)).length
    
    // High rating with negative words
    if (review.rating >= 4 && negativeCount > positiveCount) return true
    
    // Low rating with positive words
    if (review.rating <= 2 && positiveCount > negativeCount) return true
    
    return false
  }

  private static generateSuggestedResponse(review: ReviewSubmission): string | undefined {
    if (review.rating >= 4) {
      return `Thank you ${review.customer_name} for your wonderful ${review.rating}-star review! We're thrilled that you were satisfied with our ${review.service_type} service. We look forward to serving you again in the future.`
    } else if (review.rating <= 2) {
      return `Thank you ${review.customer_name} for your feedback. We're sorry to hear that our ${review.service_type} service didn't meet your expectations. We'd like to make this right - please contact us directly so we can address your concerns.`
    } else {
      return `Thank you ${review.customer_name} for taking the time to review our ${review.service_type} service. We appreciate your feedback and are always working to improve our service quality.`
    }
  }
}