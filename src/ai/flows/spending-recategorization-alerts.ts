'use server';

/**
 * @fileOverview This file defines a Genkit flow for detecting potential miscategorizations of transactions.
 *
 * - detectMisCategorization - A function that initiates the miscategorization detection process.
 * - DetectMisCategorizationInput - The input type for the detectMisCategorization function.
 * - DetectMisCategorizationOutput - The return type for the detectMisCategorization function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectMisCategorizationInputSchema = z.object({
  transactionDescription: z.string().describe('The description of the transaction.'),
  userSpendingHabits: z.string().describe('The user\'s past spending habits, including categories and descriptions of transactions.'),
  currentCategory: z.string().describe('The category the transaction is currently assigned to.'),
});
export type DetectMisCategorizationInput = z.infer<typeof DetectMisCategorizationInputSchema>;

const DetectMisCategorizationOutputSchema = z.object({
  potentialMisCategorization: z.boolean().describe('Whether the transaction is potentially miscategorized.'),
  suggestedCategory: z.string().describe('The suggested category for the transaction if miscategorized.'),
  confidenceLevel: z.number().describe('A numerical value expressing the confidence level (0-1) that the transaction is miscategorized, where 1 is highest confidence.'),
});
export type DetectMisCategorizationOutput = z.infer<typeof DetectMisCategorizationOutputSchema>;

export async function detectMisCategorization(
  input: DetectMisCategorizationInput
): Promise<DetectMisCategorizationOutput> {
  return detectMisCategorizationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectMisCategorizationPrompt',
  input: {schema: DetectMisCategorizationInputSchema},
  output: {schema: DetectMisCategorizationOutputSchema},
  prompt: `You are an AI assistant specializing in financial categorization.
  You will analyze a transaction description, the user's past spending habits, and the current category assigned to the transaction to determine if it is potentially miscategorized.

  Transaction Description: {{{transactionDescription}}}
  User Spending Habits: {{{userSpendingHabits}}}
  Current Category: {{{currentCategory}}}

  Based on this information, determine if the transaction is likely miscategorized.
  If it is, suggest a more appropriate category and express your confidence level as a numerical value between 0 and 1.
  Respond ONLY with the following JSON schema:
  {
    "potentialMisCategorization": true or false,
    "suggestedCategory": "suggested category if miscategorized, otherwise null",
    "confidenceLevel": numerical value between 0 and 1
  }`,
});

const detectMisCategorizationFlow = ai.defineFlow(
  {
    name: 'detectMisCategorizationFlow',
    inputSchema: DetectMisCategorizationInputSchema,
    outputSchema: DetectMisCategorizationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
