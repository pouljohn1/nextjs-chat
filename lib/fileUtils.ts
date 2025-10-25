import fs from 'fs/promises';
import path from 'path';

// Helper function to ensure data directory exists
async function ensureDataDir(fileName: string) {
  const dir = path.dirname(path.join(process.cwd(), 'data', fileName));
  try {
    await fs.access(dir);
  } catch {
    await fs.mkdir(dir, { recursive: true });
  }
}

// Helper function to read chats from file
export async function readContent<T>(fileName: string): Promise<T | null> {
  try {
    await ensureDataDir(fileName);
    const data = await fs.readFile(path.join(process.cwd(), 'data', fileName), 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    // If file doesn't exist or is invalid, return empty array
    return null;
  }
}

// Helper function to write chats to file
export async function writeContent<T>(fileName: string, content: T): Promise<void> {
  await ensureDataDir(fileName);
  await fs.writeFile(path.join(process.cwd(), 'data', fileName), JSON.stringify(content, null, 2), 'utf-8');
}