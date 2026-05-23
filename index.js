import fs from "fs/promises";

const file = "task.json";

async function loadTasks() {
  try {
    const data = await fs.readFile(file, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    // If file doesn't exist, return an empty array
    return [];
  }
}

async function saveTask(tasks) {
  await fs.writeFile(file, JSON.stringify(tasks, null, 2));
}

async function showTasks() {
  const tasks = await loadTasks();
  if (tasks.length === 0) {
    console.log("\nNo tasks found.");
    return;
  }
  console.log("\nYour Tasks:");
  tasks.forEach((task, i) => console.log(`${i + 1}. ${task}`));
}

function ask(question) {
  return new Promise((resolve) => {
    process.stdout.write(question);
    process.stdin.once("data", (data) => resolve(data.toString().trim()));
  });
}

async function addTask() {
  const task = await ask("Enter a task: ");
  const tasks = await loadTasks();
  tasks.push(task);
  await saveTask(tasks);
  console.log("Task added!");
}

async function removeTask() {
  await showTasks();
  const input = await ask("Enter task number to delete: ");
  const index = parseInt(input);
  const tasks = await loadTasks();

  if (index > 0 && index <= tasks.length) {
    tasks.splice(index - 1, 1);
    await saveTask(tasks);
    console.log("Task deleted.");
  } else {
    console.log("Invalid number.");
  }
}

async function main() {
  while (true) {
    console.log("\n1. View Tasks\n2. Add Task\n3. Delete Task\n4. Exit");
    const choice = await ask("Choose an option: ");

    switch (choice) {
      case "1":
        await showTasks();
        break;
      case "2":
        await addTask();
        break;
      case "3":
        await removeTask();
        break;
      case "4":
        console.log("Goodbye!");
        process.exit();
      default:
        console.log("Invalid choice, try again.");
    }
  }
}

main();
