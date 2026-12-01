import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(1, 'Please enter your name.').max(100, 'Keep your name under 100 characters.'),
  email: z.string().trim().email('Please enter a valid email address.').max(255),
  message: z.string().trim().min(1, 'Please enter a message.').max(1000, 'Keep your message under 1,000 characters.'),
});

// No sending service is configured. Validation is never delivery confirmation.
export function prepareContact(input: unknown) {
  const result = contactSchema.safeParse(input);
  if (!result.success) return { status: 'invalid' as const, issues: result.error.issues };
  return { status: 'not-configured' as const };
}