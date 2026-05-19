import { Locator, Page } from '@playwright/test';

export class TicTacToeHotSeatPage {
  url = '/games/tic-tac-toe-hot-seat.html';

  readonly startButton: Locator;
  readonly statusMessage: Locator;
  readonly boardContainer: Locator;
  readonly cells: Locator;
  readonly playerXScore: Locator;
  readonly playerOScore: Locator;
  readonly consentPopup: Locator;
  readonly consentAcceptButton: Locator;

  constructor(private page: Page) {
    this.startButton = this.page.locator('#start-button');
    this.statusMessage = this.page.locator('#messageLbl');
    this.boardContainer = this.page.getByRole('grid', {
      name: 'Tic Tac Toe board',
    });
    this.cells = this.page.getByRole('gridcell');
    this.playerXScore = this.page.locator('#player-x-score');
    this.playerOScore = this.page.locator('#player-o-score');

    // Popup
    this.consentPopup = this.page.locator('.cookies-infobar');
    this.consentAcceptButton = this.page.locator('#cookies-infobar-accept');
  }

  async goto(): Promise<void> {
    await this.page.goto(this.url);
  }

  async dismissConsentIfPresent(): Promise<void> {
    if (await this.consentPopup.isVisible()) {
      await this.consentAcceptButton.click();
    }
  }

  async clickStartNewGame(): Promise<void> {
    await this.startButton.click();
  }

  async clickCell(index: number): Promise<void> {
    await this.cells.nth(index).click();
  }

  async getCellText(index: number): Promise<string> {
    return await this.cells.nth(index).textContent();
  }
}
