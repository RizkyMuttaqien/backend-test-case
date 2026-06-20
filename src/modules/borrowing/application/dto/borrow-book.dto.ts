import { z } from 'zod';

export const BorrowBookSchema = z.object({
  memberCode: z
    .string({ error: 'memberCode wajib diisi dan berupa string' })
    .min(1),
  bookCode: z
    .string({ error: 'bookCode wajib diisi dan berupa string' })
    .min(1),
});

export type BorrowBookDto = z.infer<typeof BorrowBookSchema>;
