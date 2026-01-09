// File: app/rfadmin/link-health/types.ts
// Created: 2026-01-08
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Link Health Shared Types

export interface Book {
  id: string;
  title: string;
  author: string;
  asin: string;
  audible_asin?: string;
  audible_available: boolean;
  foundation: string;
  vibe_level: string;
  link_status: 'active' | 'broken' | 'unavailable';
  amazon_link_status: 'active' | 'broken' | 'unavailable';
  audible_link_status: 'active' | 'broken' | 'unavailable' | 'not_applicable';
  last_checked: string;
}

export interface Stats {
  total: number;
  active: number;
  broken: number;
  unavailable: number;
  lastCheckDate: string | null;
}

export type FilterTab = 'all' | 'active' | 'broken' | 'unavailable' | 'never_checked';

export type LinkStatus = 'active' | 'broken' | 'unavailable';
