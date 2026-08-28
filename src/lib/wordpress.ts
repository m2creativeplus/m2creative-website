/**
 * M2 Creative - WordPress Headless Integration
 * 
 * This module is prepared for the upcoming Hostinger WordPress integration.
 * Once the WordPress backend is deployed on Hostinger, update WP_API_URL.
 */

const WP_API_URL = process.env.NEXT_PUBLIC_WP_API_URL || 'https://m2creativeconsultancy.com/wp-json/wp/v2';

export async function fetchWpPosts() {
  try {
    const response = await fetch(`${WP_API_URL}/posts?_embed`);
    if (!response.ok) {
      throw new Error('Failed to fetch WordPress posts');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching WP Posts:', error);
    return [];
  }
}

export async function submitWpContactForm(formData: Record<string, string>) {
  try {
    // Assuming Contact Form 7 or similar REST API integration is set up
    const response = await fetch(`${WP_API_URL}/contact-form-7/v1/contact-forms/YOUR_FORM_ID/feedback`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });
    return await response.json();
  } catch (error) {
    console.error('Error submitting WP Contact Form:', error);
    throw error;
  }
}
