import type { WordRepository, Word } from '~/core/repositories/word.repository'


export class WordService {
  private wordRepository: WordRepository

  constructor(wordRepository: WordRepository) {
    this.wordRepository = wordRepository
  }

  /**
   * Fetches all words from the Google Sheet
   * @returns Promise<Word[]> Array of words with their ratings
   */
  async getWords(): Promise<Word[]> {
    return this.wordRepository.getWords()
  }
}

