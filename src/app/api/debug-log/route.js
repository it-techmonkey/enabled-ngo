import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const LOG_PATH = path.join(process.cwd(), '.cursor', 'debug-771a81.log');

export async function POST(req) {
    try {
        const body = await req.json();
        const line = JSON.stringify(body) + '\n';
        const dir = path.dirname(LOG_PATH);
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        fs.appendFileSync(LOG_PATH, line, 'utf8');
    } catch (e) {
        // ignore
    }
    return NextResponse.json({ ok: true });
}
