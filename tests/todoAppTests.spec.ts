import { test, expect } from '@playwright/test';
import {ToDoPage} from "../poms/pages/ToDoPage";

test('Create to do item', async ({ page }) => {
  const toDoPage = new ToDoPage(page);
  await toDoPage.goto();
  await toDoPage.checkToDoItemsVisible(0);
  await toDoPage.createToDoItem();
  await toDoPage.checkToDoItemsVisible(1);
});

test('Create 2 to do item', async ({ page }) => {
  const toDoPage = new ToDoPage(page);
  await toDoPage.goto();
  await toDoPage.createToDoItem();
  await toDoPage.createToDoItem();
  await toDoPage.checkToDoItemsVisible(2);
});

test('Activate card test', async ({ page }) => {
  const toDoPage = new ToDoPage(page);
  await toDoPage.goto();
  const createdToDo = await toDoPage.createToDoItem();
  await toDoPage.checkToDoItemsVisible(1);

  await createdToDo.activate();
  await createdToDo.checkIsActivated();
});

test('Activate card test - search by text', async ({ page }) => {
  const cardText = 'test text';
  const toDoPage = new ToDoPage(page);
  await toDoPage.goto();
  await toDoPage.createToDoItem(cardText)
  await toDoPage.checkToDoItemsVisible(1);

  const createdToDo = toDoPage.getToDoItemByText(cardText);
  await createdToDo.activate();
  await createdToDo.checkIsActivated();
});

test('Delete card test', async ({ page }) => {
  const toDoPage = new ToDoPage(page);
  await toDoPage.goto();
  const createdToDo = await toDoPage.createToDoItem();
  await toDoPage.checkToDoItemsVisible(1);

  await createdToDo.deleteItem();
  await toDoPage.checkToDoItemsVisible(0);
});

test('Create 2,activate card test1 - search by text, clear completed', async ({ page }) => {
  const toDoPage = new ToDoPage(page);
  await toDoPage.goto();

  const text1 = 'Task 1';
  const text2 = 'Task 2';

  await toDoPage.createToDoItem(text1);
  await toDoPage.createToDoItem(text2);
  await toDoPage.checkToDoItemsVisible(2);

  const itemToComplete = toDoPage.getToDoItemByText(text1);
  await itemToComplete.activate();
  await itemToComplete.checkIsActivated();

  await toDoPage.clearCompleted();

  await toDoPage.checkToDoItemsVisible(1);
});

test('Create 2,activate 1 card,clear completed, filters completed', async ({ page }) => {
    const toDoPage = new ToDoPage(page);
    await toDoPage.goto();

    const text1 = 'Task 1';
    const text2 = 'Task 2';

    await toDoPage.createToDoItem(text1);
    await toDoPage.createToDoItem(text2);
    await toDoPage.checkToDoItemsVisible(2);

    const itemToComplete = toDoPage.getToDoItemByText(text1);
    await itemToComplete.activate();
    await itemToComplete.checkIsActivated();

    await toDoPage.clearCompleted();

    await toDoPage.checkToDoItemsVisible(1);

    await page.getByRole('link', { name: 'Completed' }).click();
    await toDoPage.checkToDoItemsVisible(0)

    await page.getByRole('link', { name: 'All' }).click();
    await toDoPage.checkToDoItemsVisible(1);

    await page.getByRole('link', { name: 'Active' }).click();
    await toDoPage.checkToDoItemsVisible(1);
});
