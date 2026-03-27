/**
 * Dummy Gemini API Service
 * Mock service that simulates processing an image through Google's Gemini API
 * to extract textual information/datasets to feed into the underlying ML model.
 */

export const geminiService = {
  /**
   * Simulates analyzing an image and returning a context string.
   * @param imageBase64 The base64 encoded image string
   * @returns A string containing the extracted context
   */
  analyzeImage: async (imageBase64: string): Promise<string> => {
    // Simulate network delay to Gemini API
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // For a dummy response, we simply return a mock string.
    // In the future, this is where the actual @google/genai SDK call would go.
    
    // Log the base64 stub for verification
    const stub = imageBase64.substring(0, 30) + "...";
    console.log(`[Gemini Mock] Processing image data: ${stub}`);
    
    return "[Gemini Vision Extraction: The provided image displays crop leaves with yellowish-brown circular spots with concentric rings, strongly indicative of early blight (Alternaria solani). Severity appears moderate.]";
  }
};
