const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

const supabaseUrl = 'https://rfkszfwhuqdakxgtayso.supabase.co';
const supabaseKey = 'sb_publishable_kL5brDgE1yfbYhAwHBaYMA_BExwm8g-';
const supabase = createClient(supabaseUrl, supabaseKey);

async function checkTable(tableName) {
    try {
        const { data, error, count } = await supabase
            .from(tableName)
            .select('*', { count: 'exact', head: true });

        if (error) {
            return `[${tableName}] ❌ Error: ${error.message}\n`;
        } else {
            return `[${tableName}] ✅ Accessible (Count: ${count})\n`;
        }
    } catch (err) {
        return `[${tableName}] ❌ Exception: ${err.message}\n`;
    }
}

async function verifyAll() {
    let output = 'Verifying access to tables...\n';
    output += await checkTable('profiles');
    output += await checkTable('events');
    output += await checkTable('qr_sessions');
    output += await checkTable('attendances');

    fs.writeFileSync('verify-output.txt', output);
    console.log('Done writing to verify-output.txt');
}

verifyAll();
