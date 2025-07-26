import { type User, type InsertUser, type JournalEntry, type InsertJournalEntry } from "@shared/schema";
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

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private journalEntries: Map<string, JournalEntry>;

  constructor() {
    this.users = new Map();
    this.journalEntries = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createJournalEntry(entry: InsertJournalEntry): Promise<JournalEntry> {
    const id = randomUUID();
    const now = new Date();
    const journalEntry: JournalEntry = {
      id,
      ...entry,
      wordCount: entry.wordCount || "0",
      createdAt: now,
      updatedAt: now,
    };
    this.journalEntries.set(entry.date, journalEntry);
    return journalEntry;
  }

  async getJournalEntry(date: string): Promise<JournalEntry | undefined> {
    return this.journalEntries.get(date);
  }

  async updateJournalEntry(date: string, entry: Partial<InsertJournalEntry>): Promise<JournalEntry | undefined> {
    const existing = this.journalEntries.get(date);
    if (!existing) return undefined;

    const updated: JournalEntry = {
      ...existing,
      ...entry,
      updatedAt: new Date(),
    };
    this.journalEntries.set(date, updated);
    return updated;
  }

  async deleteJournalEntry(date: string): Promise<boolean> {
    return this.journalEntries.delete(date);
  }

  async getAllJournalEntries(): Promise<JournalEntry[]> {
    return Array.from(this.journalEntries.values()).sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  async searchJournalEntries(query: string, virtue?: string): Promise<JournalEntry[]> {
    const entries = Array.from(this.journalEntries.values());
    const lowerQuery = query.toLowerCase();
    
    return entries.filter(entry => {
      const matchesQuery = entry.content.toLowerCase().includes(lowerQuery) ||
                          entry.virtue.toLowerCase().includes(lowerQuery);
      const matchesVirtue = !virtue || entry.virtue === virtue;
      return matchesQuery && matchesVirtue;
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  async getJournalEntriesByDateRange(startDate: string, endDate: string): Promise<JournalEntry[]> {
    const entries = Array.from(this.journalEntries.values());
    return entries.filter(entry => 
      entry.date >= startDate && entry.date <= endDate
    ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }
}

export const storage = new MemStorage();
