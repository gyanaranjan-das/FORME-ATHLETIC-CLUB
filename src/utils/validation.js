import { z } from 'zod';

export const FITNESS_GOALS = [
  'Build strength',
  'Improve endurance',
  'Improve mobility',
  'General fitness',
  'Personal coaching',
];

export const MEMBERSHIP_OPTIONS = [
  'Essential',
  'Performance',
  'Elite',
  'Not decided',
];

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(80, 'Name must be under 80 characters.'),
  email: z
    .string()
    .trim()
    .min(1, 'Email address is required.')
    .email('Please enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .optional()
    .refine(
      (val) => !val || /^[+\d\s()-]{7,20}$/.test(val),
      'Please enter a valid phone number.'
    ),
  fitnessGoal: z
    .string()
    .min(1, 'Please select your primary fitness goal.'),
  membershipInterest: z.string().optional(),
  message: z
    .string()
    .trim()
    .max(600, 'Message must be under 600 characters.')
    .optional(),
});
