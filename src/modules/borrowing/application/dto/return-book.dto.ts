import { z } from 'zod';

export const ReturnBookSchema = z.object({
  memberCode: z
    .string({ error: 'memberCode wajib diisi dan berupa string' })
    .min(1),
  bookCode: z
    .string({ error: 'bookCode wajib diisi dan berupa string' })
    .min(1),
});

export type ReturnBookDto = z.infer<typeof ReturnBookSchema>;
