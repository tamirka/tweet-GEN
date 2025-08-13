import { OutputType } from '../types';

// Mock responses to simulate AI generation without an API call.
const mockResponses = {
  [OutputType.Single]: (topic: string) => [
    `This is a single mock tweet about "${topic}".\n\nIt's designed to be super engaging and go viral! 🚀\n\n#MockTweet #AI #Demo`
  ],
  [OutputType.Thread]: (topic: string) => [
    `🧵 Here's a mock thread about "${topic}"!\n\n1. The Hook: This is the first tweet designed to grab all the attention.`,
    `2. The Value: Here's the core information. We're breaking down how to do something amazing with "${topic}". It's easier than you think!\n\n- Step 1: Do this first.\n- Step 2: Then do this.\n- Step 3: Profit!`,
    `3. The CTA: And that's a wrap! If you found this mock thread useful, give it a like and follow for more demonstration content! ✨\n\n#MockThread #Demo`
  ],
  [OutputType.Variations]: (topic: string) => [
    `Variation 1 for "${topic}":\n\nA totally unique and fresh angle on the subject. Guaranteed to make people think! 🤔\n\n#Variation1 #Mock`,
    `Variation 2 for "${topic}":\n\nThis version is short, punchy, and gets straight to the point. Perfect for the fast scrollers! ⚡️\n\n#Variation2 #Mock`,
    `Variation 3 for "${topic}":\n\nAnd for the final variation, we have a question to drive engagement. What are your thoughts on this? 👇\n\n#Variation3 #Mock`
  ]
};


/**
 * Mocks the generation of tweet content.
 * Simulates a network request and returns pre-defined content based on the output type.
 * This allows for demonstration of the UI without needing a real API key.
 */
export const generateTweetContent = async (topic: string, outputType: OutputType): Promise<string[]> => {
  console.log(`DEMO MODE: Generating MOCK content for topic: "${topic}" with type: "${outputType}"`);

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // To test error handling, you can uncomment the following line:
      // return reject(new Error("This is a mock API error for testing the error UI."));
      
      const generator = mockResponses[outputType];
      if (generator) {
        resolve(generator(topic));
      } else {
        reject(new Error("Invalid output type provided for mock generation."));
      }
    }, 1500); // Simulate a 1.5-second network delay
  });
};
