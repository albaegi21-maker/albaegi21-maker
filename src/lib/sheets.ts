// Google Sheets and Google Drive API integration utilities

export interface ActivityLog {
  date: string;
  activity: string;
  details: string;
  points: number;
  carbon: number;
}

/**
 * Search Google Drive for an existing Eco Map Green Log spreadsheet
 */
export async function searchSpreadsheet(accessToken: string): Promise<string | null> {
  const query = encodeURIComponent("mimeType='application/vnd.google-apps.spreadsheet' and name='에코지도 친환경 활동 로그 (Eco Map Green Log)' and trashed=false");
  const url = `https://www.googleapis.com/drive/v3/files?q=${query}&fields=files(id,name)`;

  try {
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Search spreadsheet failed:', errText);
      return null;
    }

    const data = await response.json();
    if (data.files && data.files.length > 0) {
      return data.files[0].id;
    }
    return null;
  } catch (error) {
    console.error('Error searching spreadsheet:', error);
    return null;
  }
}

/**
 * Create a new Google Spreadsheet and initialize headers
 */
export async function createSpreadsheet(accessToken: string): Promise<{ id: string; url: string } | null> {
  try {
    const response = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        properties: {
          title: '에코지도 친환경 활동 로그 (Eco Map Green Log)',
        },
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Create spreadsheet failed:', errText);
      return null;
    }

    const data = await response.json();
    const spreadsheetId = data.spreadsheetId;
    const spreadsheetUrl = data.spreadsheetUrl;

    if (!spreadsheetId) return null;

    // Initialize headers in the new sheet
    const initHeadersUrl = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/Sheet1!A1:E1?valueInputOption=USER_ENTERED`;
    const headerResponse = await fetch(initHeadersUrl, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        values: [
          ['날짜', '활동 구분', '상세 내용', '획득 포인트(EP)', '탄소 절감량(kg CO₂)']
        ],
      }),
    });

    if (!headerResponse.ok) {
      const errText = await headerResponse.text();
      console.error('Writing headers failed:', errText);
    }

    return { id: spreadsheetId, url: spreadsheetUrl };
  } catch (error) {
    console.error('Error creating spreadsheet:', error);
    return null;
  }
}

/**
 * Append an activity row to the Google Sheet
 */
export async function appendLogToSheet(
  accessToken: string,
  spreadsheetId: string,
  log: Omit<ActivityLog, 'date'>
): Promise<boolean> {
  // Format current Korean time
  const options: Intl.DateTimeFormatOptions = {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  };
  const koreanDateStr = new Intl.DateTimeFormat('ko-KR', options).format(new Date());

  const appendUrl = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/Sheet1!A1:append?valueInputOption=USER_ENTERED`;

  try {
    const response = await fetch(appendUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        values: [
          [
            koreanDateStr,
            log.activity,
            log.details,
            log.points,
            log.carbon
          ]
        ],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Append log failed:', errText);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error appending log to sheet:', error);
    return false;
  }
}

/**
 * Read the top 15 activity logs from the Google Sheet
 */
export async function readLogsFromSheet(accessToken: string, spreadsheetId: string): Promise<ActivityLog[]> {
  const readUrl = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/Sheet1!A2:E100`;

  try {
    const response = await fetch(readUrl, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Read logs failed:', errText);
      return [];
    }

    const data = await response.json();
    if (!data.values || data.values.length === 0) {
      return [];
    }

    // Map rows to ActivityLog interfaces (reverse to show newest first)
    return data.values
      .map((row: any) => ({
        date: row[0] || '',
        activity: row[1] || '',
        details: row[2] || '',
        points: parseInt(row[3]) || 0,
        carbon: parseFloat(row[4]) || 0,
      }))
      .reverse();
  } catch (error) {
    console.error('Error reading logs from sheet:', error);
    return [];
  }
}
