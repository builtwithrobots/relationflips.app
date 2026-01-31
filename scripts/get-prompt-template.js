// Quick script to fetch prompt template from database
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function getPromptTemplate() {
  const { data, error } = await supabase
    .from('prompt_templates')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error:', error);
    return;
  }

  console.log('Found templates:', data.length);
  data.forEach((template, idx) => {
    console.log(`\n[${ idx + 1}] ${template.name}`);
    console.log(`   ID: ${template.id}`);
    console.log(`   Created: ${template.created_at}`);
    console.log(`   Default: ${template.is_default}`);
    console.log(`   Prompt length: ${template.system_prompt?.length || 0} chars`);
  });

  // Find the Master template
  const master = data.find(t => t.name.includes('Master') || t.is_default);

  if (master) {
    console.log('\n\n=== CURRENT MASTER TEMPLATE ===');
    console.log('Name:', master.name);
    console.log('ID:', master.id);
    console.log('\n--- SYSTEM PROMPT ---');
    console.log(master.system_prompt);
    console.log('\n--- USER PROMPT TEMPLATE ---');
    console.log(master.user_prompt_template);
  }
}

getPromptTemplate().catch(console.error);
