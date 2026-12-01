import { describe, expect, it } from 'vitest';
import { contactSchema, prepareContact } from '@/lib/contact';

describe('Contact rules', () => {
  it('does not report success when no message has been sent', () => {
    expect(prepareContact({ name: 'Nabhan', email: 'nabhan@example.com', message: 'A website enquiry' }).status).toBe('not-configured');
  });
  it('rejects missing names', () => {
    expect(contactSchema.safeParse({ name: '  ', email: 'client@example.com', message: 'Hello' }).success).toBe(false);
  });
  it('rejects invalid email addresses', () => {
    expect(contactSchema.safeParse({ name: 'Client', email: 'not-an-email', message: 'Hello' }).success).toBe(false);
  });
  it('rejects empty messages', () => {
    expect(contactSchema.safeParse({ name: 'Client', email: 'client@example.com', message: ' ' }).success).toBe(false);
  });
});