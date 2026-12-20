/**
 * M2 Creative - WordPress Headless Integration
 * Configured via NEXT_PUBLIC_WP_API_URL and NEXT_PUBLIC_WP_CF7_FORM_ID.
 */

const WP_API_URL =
  process.env.NEXT_PUBLIC_WP_API_URL || "https://m2creativeconsultancy.com/wp-json/wp/v2";
const WP_CF7_BASE =
  process.env.NEXT_PUBLIC_WP_CF7_BASE || "https://m2creativeconsultancy.com/wp-json/contact-form-7/v1";
const WP_CF7_FORM_ID = process.env.NEXT_PUBLIC_WP_CF7_FORM_ID || "";

export async function fetchWpPosts() {
  try {
    const response = await fetch(`${WP_API_URL}/posts?_embed`);
    if (!response.ok) {
      return [];
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching WP Posts:", error);
    return [];
  }
}

export async function submitWpContactForm(formData: Record<string, string>) {
  if (!WP_CF7_FORM_ID) {
    return { ok: false, skipped: true, reason: "NEXT_PUBLIC_WP_CF7_FORM_ID not configured" };
  }

  const response = await fetch(
    `${WP_CF7_BASE}/contact-forms/${WP_CF7_FORM_ID}/feedback`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    }
  );
  return await response.json();
}
