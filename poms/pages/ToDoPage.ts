import {expect, Locator, Page} from "@playwright/test";
import {ToDoItem} from "../organisms/ToDoItem";
import {faker} from "@faker-js/faker/locale/en";

export class ToDoPage {
    readonly page: Page;
    private readonly url = 'https://todo-app.tallinn-learning.ee/';
    readonly todoItems: Locator;
    readonly todoItemInput: Locator;
    readonly clearCompletedBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.todoItems = page.getByTestId('todo-item');
        this.todoItemInput = page.getByTestId('text-input');
        this.clearCompletedBtn = page.locator('button.clear-completed');
    }

    getToDoItemByIndex(index: number): ToDoItem {
        return new ToDoItem(this.todoItems.nth(index));
    }

    getToDoItemByText(text: string): ToDoItem {

        return new ToDoItem(this.todoItems.filter({ hasText: text }).first());
    }

    async goto(): Promise<void> {
        await this.page.goto(this.url);
    }

    async createToDoItem(text?: string): Promise<ToDoItem> {
        const itemText = text ?? faker.word.words(2);
        await this.todoItemInput.fill(itemText);
        await this.todoItemInput.press('Enter');


        const newItemLocator = this.todoItems.filter({ hasText: itemText });
        await expect(newItemLocator).toBeVisible();

        return new ToDoItem(newItemLocator);
    }

    async checkToDoItemsVisible(expectedCount: number): Promise<void> {

        await expect(this.todoItems).toHaveCount(expectedCount);
    }

    async clearCompleted(): Promise<void> {
        await this.page.locator('button.clear-completed').click();
    }

    async filterBy(status: 'All' | 'Active' | 'Completed'): Promise<void> {
        await this.page.getByRole('link', { name: status }).click();
    }
}