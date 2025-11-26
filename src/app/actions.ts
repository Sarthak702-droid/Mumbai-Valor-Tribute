'use server';

import { z } from 'zod';

const formSchema = z.object({
  name: z.string(),
  message: z.string(),
});

export async function submitGratitudeMessage(values: z.infer<typeof formSchema>) {
  // In a real application, you would save this to a database.
  // For this example, we'll just log it to the console.
  console.log('New gratitude message received:');
  console.log('Name:', values.name);
  console.log('Message:', values.message);

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // You can return a success or error message.
  return { success: true, message: 'Message submitted successfully.' };
}
