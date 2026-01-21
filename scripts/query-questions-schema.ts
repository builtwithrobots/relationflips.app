// File: scripts/query-questions-schema.ts
// Created: 2026-01-21
// Version: 1.0.0
// RelationFlips™ - Database Schema Inspector
// PURPOSE: Live query to inspect questions table structure and combo_key status

import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Load environment variables
dotenv.config({ path: path.join(process.cwd(), '.env.local') });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function inspectQuestionsTable() {
  console.log('\n🔍 RELATIONFLIPS QUESTIONS TABLE INSPECTION\n');
  console.log('='.repeat(80));

  try {
    // 1. Get total count
    const { count: totalCount, error: countError } = await supabase
      .from('questions')
      .select('*', { count: 'exact', head: true });

    if (countError) throw countError;
    console.log(`\n📊 TOTAL QUESTIONS: ${totalCount}\n`);

    // 2. Get sample question with ALL fields
    const { data: sampleData, error: sampleError } = await supabase
      .from('questions')
      .select('*')
      .limit(1);

    if (sampleError) throw sampleError;

    if (sampleData && sampleData.length > 0) {
      const sample = sampleData[0];
      console.log('📋 COMPLETE SCHEMA (All Columns):');
      console.log('-'.repeat(80));

      const columns = Object.keys(sample).sort();
      columns.forEach(col => {
        const value = sample[col];
        const type = Array.isArray(value) ? 'array' : typeof value;
        const preview = value === null ? 'NULL' :
                       Array.isArray(value) ? `[${value.join(', ')}]` :
                       typeof value === 'string' && value.length > 50 ? value.substring(0, 50) + '...' :
                       String(value);
        console.log(`  ${col.padEnd(30)} | ${type.padEnd(10)} | ${preview}`);
      });
    }

    // 3. Check combo_key statistics
    const { count: nullComboKeyCount } = await supabase
      .from('questions')
      .select('*', { count: 'exact', head: true })
      .is('combo_key', null);

    const { count: hasComboKeyCount } = await supabase
      .from('questions')
      .select('*', { count: 'exact', head: true })
      .not('combo_key', 'is', null);

    console.log('\n\n🔑 COMBO_KEY ANALYSIS:');
    console.log('-'.repeat(80));
    console.log(`  Questions WITH combo_key:    ${hasComboKeyCount} (${((hasComboKeyCount! / totalCount!) * 100).toFixed(1)}%)`);
    console.log(`  Questions WITHOUT combo_key: ${nullComboKeyCount} (${((nullComboKeyCount! / totalCount!) * 100).toFixed(1)}%)`);

    // 4. Sample combo_key values
    const { data: comboKeySamples } = await supabase
      .from('questions')
      .select('combo_key, foundation, vibe, player_number, directed')
      .not('combo_key', 'is', null)
      .limit(5);

    if (comboKeySamples && comboKeySamples.length > 0) {
      console.log('\n  Sample combo_key patterns:');
      comboKeySamples.forEach(q => {
        console.log(`    "${q.combo_key}"`);
        console.log(`      → foundation: ${q.foundation}, vibe: ${q.vibe}, player: ${q.player_number}, directed: ${q.directed || 'null'}`);
      });
    }

    // 5. Foundation distribution
    const { data: foundationData } = await supabase
      .from('questions')
      .select('foundation');

    if (foundationData) {
      const foundations = foundationData.map(q => q.foundation);
      const uniqueFoundations = [...new Set(foundations)].sort();

      console.log('\n\n🏛️ FOUNDATIONS IN DATABASE:');
      console.log('-'.repeat(80));
      uniqueFoundations.forEach(f => {
        const count = foundations.filter(x => x === f).length;
        console.log(`  ${f.padEnd(25)} | ${count.toString().padStart(5)} questions`);
      });
    }

    // 6. Relationship stage analysis
    const { data: stageSamples } = await supabase
      .from('questions')
      .select('relationship_stage')
      .not('relationship_stage', 'is', null)
      .limit(10);

    console.log('\n\n🎯 RELATIONSHIP_STAGE ANALYSIS:');
    console.log('-'.repeat(80));
    if (stageSamples && stageSamples.length > 0) {
      console.log('  Sample relationship_stage values (showing array format):');
      stageSamples.slice(0, 5).forEach((q, i) => {
        console.log(`    [${i + 1}] ${JSON.stringify(q.relationship_stage)}`);
      });
    }

    // 7. Check for required fields with nulls
    console.log('\n\n⚠️  NULL VALUE ANALYSIS (Potential Issues):');
    console.log('-'.repeat(80));

    const fieldsToCheck = [
      'question_text', 'foundation', 'vibe', 'player_number',
      'character_count', 'why_it_matters', 'book_recommendation'
    ];

    for (const field of fieldsToCheck) {
      const { count: nullCount } = await supabase
        .from('questions')
        .select('*', { count: 'exact', head: true })
        .is(field, null);

      if (nullCount && nullCount > 0) {
        console.log(`  ${field.padEnd(25)} | ${nullCount.toString().padStart(5)} NULL values`);
      }
    }

    console.log('\n' + '='.repeat(80));
    console.log('✅ Inspection complete!\n');

  } catch (error: any) {
    console.error('\n❌ ERROR:', error.message);
    console.error('\nMake sure you have .env.local file with:');
    console.error('  NEXT_PUBLIC_SUPABASE_URL=your_url');
    console.error('  SUPABASE_SERVICE_ROLE_KEY=your_key\n');
    process.exit(1);
  }
}

// Run inspection
inspectQuestionsTable()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('Fatal error:', err);
    process.exit(1);
  });
