import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DATA_PATH = path.join(process.cwd(), 'data', 'ipos.json');

export async function POST() {
  try {
    const raw = fs.readFileSync(DATA_PATH, 'utf-8');
    const data = JSON.parse(raw);
    data.lastUpdated = new Date().toISOString();

    // In production, fetch from an external API here:
    // const freshData = await fetchIPODataFromSource();
    // data.ipos = freshData;

    fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));

    return NextResponse.json({
      success: true,
      message: 'Data refreshed successfully',
      lastUpdated: data.lastUpdated,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: 'Failed to refresh data' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const raw = fs.readFileSync(DATA_PATH, 'utf-8');
    const data = JSON.parse(raw);
    return NextResponse.json({
      lastUpdated: data.lastUpdated,
      totalIPOs: data.ipos.length,
      refreshIntervalHours: data.refreshInterval,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: 'Failed to read data' },
      { status: 500 }
    );
  }
}
