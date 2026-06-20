import 'dotenv/config';
import { createClient } from '@libsql/client';

const databaseUrl = process.env.DATABASE_URL ?? 'file:./prisma/dev.db';
const db = createClient({ url: databaseUrl });

async function main() {
  const books = [
    { code: 'JK-45', title: 'Harry Potter', author: 'J.K Rowling', stock: 1 },
    {
      code: 'SHR-1',
      title: 'A Study in Scarlet',
      author: 'Arthur Conan Doyle',
      stock: 1,
    },
    { code: 'TW-11', title: 'Twilight', author: 'Stephenie Meyer', stock: 1 },
    {
      code: 'HOB-83',
      title: 'The Hobbit, or There and Back Again',
      author: 'J.R.R. Tolkien',
      stock: 1,
    },
    {
      code: 'NRN-7',
      title: 'The Lion, the Witch and the Wardrobe',
      author: 'C.S. Lewis',
      stock: 1,
    },
  ];

  for (const book of books) {
    await db.execute({
      sql: `INSERT OR IGNORE INTO books (code, title, author, stock) VALUES (?, ?, ?, ?)`,
      args: [book.code, book.title, book.author, book.stock],
    });
  }

  const members = [
    { code: 'M001', name: 'Angga' },
    { code: 'M002', name: 'Ferry' },
    { code: 'M003', name: 'Putri' },
  ];

  for (const member of members) {
    await db.execute({
      sql: `INSERT OR IGNORE INTO members (code, name) VALUES (?, ?)`,
      args: [member.code, member.name],
    });
  }

  console.log(`Seeded ${books.length} books`);
  console.log(`Seeded ${members.length} members`);
}

main().catch((e) => {
  console.error('Seed error:', e);
  process.exit(1);
});
