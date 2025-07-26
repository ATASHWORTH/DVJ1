import { users, journalEntries, type User, type InsertUser, type JournalEntry, type InsertJournalEntry } from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, gte, lte, or, ilike } from "drizzle-orm";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Journal Entry methods
  createJournalEntry(entry: InsertJournalEntry): Promise<JournalEntry>;
  getJournalEntry(date: string): Promise<JournalEntry | undefined>;
  updateJournalEntry(date: string, entry: Partial<InsertJournalEntry>): Promise<JournalEntry | undefined>;
  deleteJournalEntry(date: string): Promise<boolean>;
  getAllJournalEntries(): Promise<JournalEntry[]>;
  searchJournalEntries(query: string, virtue?: string): Promise<JournalEntry[]>;
  getJournalEntriesByDateRange(startDate: string, endDate: string): Promise<JournalEntry[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createJournalEntry(entry: InsertJournalEntry): Promise<JournalEntry> {
    const [journalEntry] = await db
      .insert(journalEntries)
      .values({
        ...entry,
        wordCount: entry.wordCount || "0",
      })
      .returning();
    return journalEntry;
  }

  async getJournalEntry(date: string): Promise<JournalEntry | undefined> {
    const [entry] = await db
      .select()
      .from(journalEntries)
      .where(eq(journalEntries.date, date));
    return entry || undefined;
  }

  async updateJournalEntry(date: string, entry: Partial<InsertJournalEntry>): Promise<JournalEntry | undefined> {
    const [updated] = await db
      .update(journalEntries)
      .set({
        ...entry,
        updatedAt: new Date(),
      })
      .where(eq(journalEntries.date, date))
      .returning();
    return updated || undefined;
  }

  async deleteJournalEntry(date: string): Promise<boolean> {
    const result = await db
      .delete(journalEntries)
      .where(eq(journalEntries.date, date))
      .returning();
    return result.length > 0;
  }

  async getAllJournalEntries(): Promise<JournalEntry[]> {
    const entries = await db
      .select()
      .from(journalEntries)
      .orderBy(desc(journalEntries.date));
    return entries;
  }

  async searchJournalEntries(query: string, virtue?: string): Promise<JournalEntry[]> {
    const searchConditions = [
      ilike(journalEntries.content, `%${query}%`),
      ilike(journalEntries.virtue, `%${query}%`)
    ];

    let whereCondition = or(...searchConditions);

    if (virtue) {
      whereCondition = and(
        whereCondition,
        eq(journalEntries.virtue, virtue)
      );
    }

    const entries = await db
      .select()
      .from(journalEntries)
      .where(whereCondition)
      .orderBy(desc(journalEntries.date));
    
    return entries;
  }

  async getJournalEntriesByDateRange(startDate: string, endDate: string): Promise<JournalEntry[]> {
    const entries = await db
      .select()
      .from(journalEntries)
      .where(
        and(
          gte(journalEntries.date, startDate),
          lte(journalEntries.date, endDate)
        )
      )
      .orderBy(desc(journalEntries.date));
    
    return entries;
  }
}

export const storage = new DatabaseStorage();
