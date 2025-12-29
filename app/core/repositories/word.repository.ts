import type { AxiosInstance } from "axios"


export interface User {
  id: number
  name: string
  email: string
  avatar?: string
  created_at?: string
  updated_at?: string
}

export interface Word {
  word: string
  rating: number | null
}

const SPREADSHEET_ID = '1fHdvYTKEaCtH967ycOGHxCo3dvhzl45F3SQrUbl1U50'
const SHEET_NAME = '2025'
const GOOGLE_SHEET_URL = `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(SHEET_NAME)}`

interface GoogleSheetCell {
  v: string | number | null
}

interface GoogleSheetRow {
  c: (GoogleSheetCell | null)[]
}

interface GoogleSheetResponse {
  table: {
    rows: GoogleSheetRow[]
  }
}

export class WordRepository {
  private httpClient: AxiosInstance

  constructor(httpClient: AxiosInstance) {
    this.httpClient = httpClient
  }


  async getWords(): Promise<Word[]> {
    const response = await this.httpClient.get<string>(GOOGLE_SHEET_URL, {
      responseType: 'text'
    })

    // The response text has extra characters that need slicing
    const jsonString = response.data.slice(47, -2)
    const jsonData: GoogleSheetResponse = JSON.parse(jsonString)

    const words: Word[] = jsonData.table.rows
      .map(row => {
        const wordCell = row.c[0]
        const ratingCell = row.c[1]

        return {
          word: wordCell?.v?.toString() || '',
          rating: ratingCell?.v != null ? Number(ratingCell.v) : null
        }
      })
      .filter(item => item.word !== '')

    return words
  }
}

