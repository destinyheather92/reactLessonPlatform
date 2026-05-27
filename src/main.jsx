import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const lesson = {
  lessonTitle: "React Code-Along: Lists, Conditions, and Thinking in Components",
  audience: "Beginner React students who know components, JSX, props, and basic state",
  lessonGoals: [
    "Render arrays using .map()",
    "Use conditional rendering patterns",
    "Break UI into components with clear data flow",
  ],
  steps: [
    {
      id: "manual-list",
      part: "Part 1",
      title: "Start With Repetitive HTML",
      instructorNotes:
        "Begin by making the problem visible. Do not introduce .map() yet. Let students feel the repetition first. Ask what happens if the list grows to 100 names.",
      studentExplanation:
        "Before we use JavaScript to render a list, let's write the list manually. This works, but it creates repeated JSX that becomes hard to maintain as the list grows.",
      visibleCode: `function App() {
  return (
    <div>
      <h1>Student Names</h1>

      <ul>
        {/* Each list item is typed by hand */}
        <li>Marcus</li>
        <li>Aisha</li>
        <li>Devon</li>
      </ul>
    </div>
  );
}

export default App;`,
      hiddenCode: `// Ask students:
// "What problems might happen if this list grows from 3 names to 300 names?"

// Listen for:
// - Too much typing
// - Easy to make mistakes
// - Hard to update
// - Data and UI are mixed together`,
      renderedOutputDescription:
        "The page displays a heading and a bulleted list with Marcus, Aisha, and Devon.",
      commonMistakes: [
        "Thinking manually repeated JSX is the normal React pattern.",
        "Not noticing that only the name changes from line to line.",
      ],
      talkingPoints: [
        "This code works, but it does not scale well.",
        "Repeated JSX usually means there is data hiding inside the UI.",
        "React is strongest when we turn data into UI.",
      ],
      revealSnippets: [
        {
          label: "Reveal the repetition",
          code: `<li>Marcus</li>
<li>Aisha</li>
<li>Devon</li>`,
          explanation: "These lines have the same shape. Only the name changes.",
        },
      ],
      codeDiff: {
        summary: "Initial step. No previous code.",
        lines: [],
      },
      preview: {
        kind: "names",
        names: ["Marcus", "Aisha", "Devon"],
      },
      nextButtonLabel: "Move the Names Into an Array",
    },
    {
      id: "array-data",
      part: "Part 1",
      title: "Move the List Data Into an Array",
      instructorNotes:
        "Emphasize that the array is data, not UI. This is the mental shift: first we describe the information, then we render it.",
      studentExplanation:
        "Instead of typing every name directly into JSX, we can store the names in an array. The array holds our data. Next, we will ask React to render that data.",
      visibleCode: `function App() {
  // This array is our data
  const names = ["Marcus", "Aisha", "Devon", "Rosa", "James"];

  return (
    <div>
      <h1>Student Names</h1>

      <ul>
        {/* Soon, we will turn each name into an <li> */}
      </ul>
    </div>
  );
}

export default App;`,
      hiddenCode: `// Say this:
// "The array is not on the screen yet.
// It is only information. We still need to render it."`,
      renderedOutputDescription:
        "The heading appears, but the list is empty because the array has not been rendered yet.",
      commonMistakes: [
        "Expecting an array to display automatically.",
        "Forgetting that data and rendering are separate ideas.",
      ],
      talkingPoints: [
        "The array is our source of information.",
        "React will not display data unless we place it in JSX.",
        "Our next job is to transform each name into one li.",
      ],
      revealSnippets: [
        {
          label: "Reveal the data",
          code: `const names = ["Marcus", "Aisha", "Devon", "Rosa", "James"];`,
          explanation: "This is the source of truth for the list.",
        },
      ],
      codeDiff: {
        summary: "The names move out of repeated JSX and into an array.",
        lines: [
          { type: "add", text: `const names = ["Marcus", "Aisha", "Devon", "Rosa", "James"];` },
          { type: "remove", text: `<li>Marcus</li>` },
          { type: "remove", text: `<li>Aisha</li>` },
          { type: "remove", text: `<li>Devon</li>` },
        ],
      },
      preview: {
        kind: "empty-names",
        names: [],
      },
      nextButtonLabel: "Render the Array With .map()",
    },
    {
      id: "map-list",
      part: "Part 1",
      title: "Render a List With .map()",
      instructorNotes:
        "Use a factory-line analogy. Each name goes in, one li comes out. Read the map expression slowly from left to right.",
      studentExplanation:
        ".map() lets us transform each item in an array into something new. In React, we often transform data into JSX.",
      visibleCode: `function App() {
  // This array is our data
  const names = ["Marcus", "Aisha", "Devon", "Rosa", "James"];

  return (
    <div>
      <h1>Student Names</h1>

      <ul>
        {names.map((name, index) => (
          // key helps React track this item
          <li key={index}>{name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;`,
      hiddenCode: `// Behind the scenes, React receives something like:
[
  <li key="0">Marcus</li>,
  <li key="1">Aisha</li>,
  <li key="2">Devon</li>,
  <li key="3">Rosa</li>,
  <li key="4">James</li>,
]`,
      renderedOutputDescription:
        "The page displays Student Names and a bulleted list containing Marcus, Aisha, Devon, Rosa, and James.",
      commonMistakes: [
        "Forgetting curly braces around the JavaScript expression.",
        "Using curly braces in the arrow function but forgetting return.",
        "Forgetting the key prop.",
      ],
      talkingPoints: [
        "React can render arrays of JSX.",
        ".map() transforms one array into another array.",
        "name is the current item.",
        "index is the current position.",
      ],
      revealSnippets: [
        {
          label: "Reveal what name means",
          code: `names.map((name) => ...)`,
          explanation: "name is the current item from the array.",
        },
        {
          label: "Reveal what React receives",
          code: `[
  <li>Marcus</li>,
  <li>Aisha</li>,
  <li>Devon</li>
]`,
          explanation: "React is comfortable rendering arrays of JSX.",
        },
      ],
      codeDiff: {
        summary: "The array is now rendered by mapping each name to an li.",
        lines: [
          { type: "add", text: `{names.map((name, index) => (` },
          { type: "add", text: `  <li key={index}>{name}</li>` },
          { type: "add", text: `))}` },
        ],
      },
      preview: {
        kind: "names",
        names: ["Marcus", "Aisha", "Devon", "Rosa", "James"],
      },
      nextButtonLabel: "Use Objects Instead of Strings",
    },
    {
      id: "objects",
      part: "Part 1",
      title: "Render an Array of Objects",
      instructorNotes:
        "Slow down on dot notation. Explain product.name as: inside this product object, get the name value.",
      studentExplanation:
        "Real app data usually has more than one value per item. Instead of an array of strings, we often render an array of objects.",
      visibleCode: `function App() {
  // Each object represents one product
  const products = [
    { id: 1, name: "Headphones", price: 49.99 },
    { id: 2, name: "Textbook", price: 29.99 },
  ];

  return (
    <div>
      <h1>Products</h1>

      <div>
        {products.map((product) => (
          <div key={product.id}>
            {/* product.name gets the name value */}
            <h3>{product.name}</h3>

            {/* product.price gets the price value */}
            <p>\${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;`,
      hiddenCode: `products.map((product) => {
  console.log("Current product:", product);
  console.log("Product name:", product.name);

  return <div key={product.id}>{product.name}</div>;
});`,
      renderedOutputDescription:
        "The page displays two product cards: Headphones for $49.99 and Textbook for $29.99.",
      commonMistakes: [
        "Trying to render the whole product object directly.",
        "Writing product instead of product.name.",
        "Using product.id without adding id to the object.",
      ],
      talkingPoints: [
        "Objects let us keep related data together.",
        "product is the current object.",
        "product.name accesses one property from the object.",
        "product.id is a better key than index in real apps.",
      ],
      revealSnippets: [
        {
          label: "Reveal first product object",
          code: `{ id: 1, name: "Headphones", price: 49.99 }`,
          explanation: "On the first loop, product refers to this whole object.",
        },
        {
          label: "Reveal dot notation",
          code: `product.name`,
          explanation: "From the current product object, get the name value.",
        },
      ],
      codeDiff: {
        summary: "The list now renders product objects instead of plain strings.",
        lines: [
          { type: "remove", text: `const names = ["Marcus", "Aisha", "Devon", "Rosa", "James"];` },
          { type: "add", text: `const products = [` },
          { type: "add", text: `  { id: 1, name: "Headphones", price: 49.99 },` },
          { type: "add", text: `  { id: 2, name: "Textbook", price: 29.99 },` },
          { type: "add", text: `];` },
          { type: "add", text: `<h3>{product.name}</h3>` },
          { type: "add", text: `<p>\${product.price}</p>` },
        ],
      },
      preview: {
        kind: "products",
        products: [
          { id: 1, name: "Headphones", price: 49.99 },
          { id: 2, name: "Textbook", price: 29.99 },
        ],
      },
      nextButtonLabel: "Start Conditional Rendering",
    },
    {
      id: "early-return",
      part: "Part 2",
      title: "Conditional Rendering: Early Return",
      instructorNotes:
        "Frame this as a guard at the top of the component. React stops rendering the rest of the component when it returns early.",
      studentExplanation:
        "Conditional rendering means JavaScript decides what JSX appears. An early return is useful when the whole component should stop and show something else.",
      visibleCode: `function ProductDetails({ data }) {
  // If data does not exist yet, stop here
  if (!data) {
    return <p>Loading...</p>;
  }

  // This only runs after data exists
  return (
    <div>
      <h2>{data.name}</h2>
      <p>\${data.price}</p>
    </div>
  );
}

export default ProductDetails;`,
      hiddenCode: `// Mental model:
// 1. React calls ProductDetails.
// 2. The component checks if data exists.
// 3. If data is missing, React renders Loading.
// 4. If data exists, React renders product details.`,
      renderedOutputDescription:
        "The preview can switch between a Loading message and product details.",
      commonMistakes: [
        "Trying to read data.name before checking whether data exists.",
        "Forgetting return inside the if block.",
      ],
      talkingPoints: [
        "Early return protects the rest of the component.",
        "Use this when the component cannot render normally yet.",
        "This is plain JavaScript deciding which JSX to return.",
      ],
      revealSnippets: [
        {
          label: "Reveal the guard",
          code: `if (!data) {
  return <p>Loading...</p>;
}`,
          explanation: "This protects the component from trying to use missing data.",
        },
      ],
      codeDiff: {
        summary: "This step introduces an early return to handle missing data.",
        lines: [
          { type: "add", text: `if (!data) {` },
          { type: "add", text: `  return <p>Loading...</p>;` },
          { type: "add", text: `}` },
        ],
      },
      preview: {
        kind: "loading-toggle",
      },
      nextButtonLabel: "Use a Ternary",
    },
    {
      id: "ternary",
      part: "Part 2",
      title: "Conditional Rendering: Ternary",
      instructorNotes:
        "Explain ternary as choosing between two doors. Keep the syntax: condition, question mark, true result, colon, false result.",
      studentExplanation:
        "A ternary is useful when we want to choose between two pieces of JSX.",
      visibleCode: `function ProductsPage({ isLoading }) {
  return (
    <div>
      <h1>Products</h1>

      {/* Choose one option or the other */}
      {isLoading ? <p>Loading...</p> : <ProductList />}
    </div>
  );
}

function ProductList() {
  return (
    <ul>
      <li>Headphones</li>
      <li>Textbook</li>
    </ul>
  );
}

export default ProductsPage;`,
      hiddenCode: `// Ternary pattern:
// condition ? JSX if true : JSX if false`,
      renderedOutputDescription:
        "The preview can switch between Loading and the product list.",
      commonMistakes: [
        "Forgetting the colon in the ternary.",
        "Putting a full if statement directly inside JSX.",
        "Writing nested ternaries that are hard to read.",
      ],
      talkingPoints: [
        "A ternary chooses one of two options.",
        "Use it when both true and false cases matter.",
        "condition ? showThis : showThat",
      ],
      revealSnippets: [
        {
          label: "Reveal ternary shape",
          code: `condition ? showThis : showThat`,
          explanation: "This is a compact if/else expression.",
        },
      ],
      codeDiff: {
        summary: "This step introduces either/or rendering inside JSX.",
        lines: [
          { type: "add", text: `{isLoading ? <p>Loading...</p> : <ProductList />}` },
        ],
      },
      preview: {
        kind: "ternary-toggle",
      },
      nextButtonLabel: "Use Logical AND",
    },
    {
      id: "logical-and",
      part: "Part 2",
      title: "Conditional Rendering: Logical AND",
      instructorNotes:
        "Use the warning light analogy. This pattern is best when there is no else case.",
      studentExplanation:
        "Logical AND is useful when we only want to show something if a condition is true.",
      visibleCode: `function Checkout({ error }) {
  return (
    <div>
      <h1>Checkout</h1>

      {/* Show this only if error has a value */}
      {error && <p className="error">{error}</p>}

      <button>Place Order</button>
    </div>
  );
}

export default Checkout;`,
      hiddenCode: `// Logical AND pattern:
// condition && JSX to show when true

// Use this when there is no else case.`,
      renderedOutputDescription:
        "The preview shows Checkout and a button. The error message appears only when error is enabled.",
      commonMistakes: [
        "Using logical AND when an else case is needed.",
        "Expecting false to visibly render on the page.",
        "Using 0 before && and accidentally rendering 0.",
      ],
      talkingPoints: [
        "Use logical AND for optional UI.",
        "Great for errors, badges, warnings, and extra details.",
        "If the condition is false, React shows nothing there.",
      ],
      revealSnippets: [
        {
          label: "Reveal optional UI",
          code: `{error && <p>{error}</p>}`,
          explanation: "Only show the paragraph if error has a value.",
        },
      ],
      codeDiff: {
        summary: "This step introduces show-or-show-nothing rendering.",
        lines: [
          { type: "add", text: `{error && <p className="error">{error}</p>}` },
        ],
      },
      preview: {
        kind: "error-toggle",
      },
      nextButtonLabel: "Think in Components",
    },
    {
      id: "component-tree",
      part: "Part 3",
      title: "Thinking in Components",
      instructorNotes:
        "Pause here before coding. Draw the tree visually. Ask which components need access to todos.",
      studentExplanation:
        "React apps are easier to understand when we break the UI into components. Then we decide where state should live and how data should move.",
      visibleCode: `/*
Component tree:

App
├── TodoForm
├── TodoStats
└── TodoList
    └── TodoItem
*/

function App() {
  return (
    <div>
      <h1>Todo App</h1>
      <TodoForm />
      <TodoStats />
      <TodoList />
    </div>
  );
}`,
      hiddenCode: `// Big idea:
// - App is the closest common parent.
// - TodoForm adds todos.
// - TodoStats counts todos.
// - TodoList displays todos.
// - TodoItem displays one todo.`,
      renderedOutputDescription:
        "The preview shows a visual component tree and an empty Todo App shell.",
      commonMistakes: [
        "Putting state in the component that only displays the data.",
        "Creating components before understanding what data they need.",
        "Assuming props can flow upward automatically.",
      ],
      talkingPoints: [
        "Components are pieces of the UI.",
        "The tree shows parent-child relationships.",
        "State should live in the closest common parent.",
        "Data flows down through props.",
      ],
      revealSnippets: [
        {
          label: "Reveal component tree",
          code: `App
├── TodoForm
├── TodoStats
└── TodoList
    └── TodoItem`,
          explanation: "This shows which components are inside other components.",
        },
      ],
      codeDiff: {
        summary: "This step introduces the component tree for the Todo app.",
        lines: [
          { type: "add", text: `App -> TodoForm, TodoStats, TodoList -> TodoItem` },
        ],
      },
      preview: {
        kind: "component-tree",
      },
      nextButtonLabel: "Add Todo State in App",
    },
    {
      id: "state-parent",
      part: "Part 3",
      title: "State Lives in the Closest Common Parent",
      instructorNotes:
        "Emphasize that App owns the master todo list. Children receive what they need through props.",
      studentExplanation:
        "When multiple components need the same data, we usually put that state in their closest common parent. In this app, that parent is App.",
      visibleCode: `import { useState } from "react";

function App() {
  // App owns the todo data because multiple children need it
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn map()", completed: true },
    { id: 2, text: "Practice conditional rendering", completed: false },
  ]);

  return (
    <div>
      <h1>Todo App</h1>
      <TodoForm />
      <TodoStats todos={todos} />
      <TodoList todos={todos} />
    </div>
  );
}`,
      hiddenCode: `// Data flow:
// App has todos state
// App passes todos to TodoStats
// App passes todos to TodoList
// TodoList maps over todos and renders list items`,
      renderedOutputDescription:
        "The preview displays Todo App, Total todos: 2, and a list with two todos.",
      commonMistakes: [
        "Using todos inside TodoList without passing it as a prop.",
        "Putting separate todo state in TodoStats and TodoList.",
        "Mutating the todos array directly.",
      ],
      talkingPoints: [
        "App is the source of truth.",
        "TodoStats receives todos.",
        "TodoList receives todos.",
        "One shared state keeps the UI consistent.",
      ],
      revealSnippets: [
        {
          label: "Reveal data flowing down",
          code: `<TodoStats todos={todos} />
<TodoList todos={todos} />`,
          explanation: "App passes the same todos data to both child components.",
        },
      ],
      codeDiff: {
        summary: "App now owns todos state and passes it down to child components.",
        lines: [
          { type: "add", text: `const [todos, setTodos] = useState([...]);` },
          { type: "add", text: `<TodoStats todos={todos} />` },
          { type: "add", text: `<TodoList todos={todos} />` },
        ],
      },
      preview: {
        kind: "todo-readonly",
      },
      nextButtonLabel: "Add Actions Flowing Up",
    },
    {
      id: "actions-up",
      part: "Part 3",
      title: "Actions Flow Up Through Callback Functions",
      instructorNotes:
        "Repeat that the child does not directly change parent state. The child calls a function from the parent.",
      studentExplanation:
        "Props carry data down. Callback functions let children ask the parent to do something. This is how actions flow back up.",
      visibleCode: `function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn map()", completed: true },
    { id: 2, text: "Practice conditional rendering", completed: false },
  ]);

  function addTodo(newText) {
    const newTodo = {
      id: Date.now(),
      text: newText,
      completed: false,
    };

    // Create a new array instead of changing the old one
    setTodos([...todos, newTodo]);
  }

  return (
    <div>
      <TodoForm onAddTodo={addTodo} />
      <TodoStats todos={todos} />
      <TodoList todos={todos} />
    </div>
  );
}`,
      hiddenCode: `// Action flow:
// 1. Student types in TodoForm.
// 2. Student submits the form.
// 3. TodoForm calls onAddTodo(text).
// 4. onAddTodo is really addTodo from App.
// 5. App updates state.
// 6. React re-renders.`,
      renderedOutputDescription:
        "The preview includes an input. Adding text creates a new todo and updates the count.",
      commonMistakes: [
        "Calling onAddTodo immediately instead of waiting for submit.",
        "Forgetting event.preventDefault().",
        "Using todos.push instead of creating a new array.",
      ],
      talkingPoints: [
        "Data flows down through props.",
        "Actions flow up through functions.",
        "TodoForm asks App to update todos.",
        "App owns the actual state update.",
      ],
      revealSnippets: [
        {
          label: "Reveal callback prop",
          code: `<TodoForm onAddTodo={addTodo} />`,
          explanation: "App passes a function down so TodoForm can communicate upward.",
        },
        {
          label: "Reveal child calling parent function",
          code: `onAddTodo(text);`,
          explanation: "TodoForm calls the function when the form is submitted.",
        },
      ],
      codeDiff: {
        summary: "TodoForm can now ask App to add a new todo.",
        lines: [
          { type: "add", text: `function addTodo(newText) { ... }` },
          { type: "add", text: `<TodoForm onAddTodo={addTodo} />` },
        ],
      },
      preview: {
        kind: "todo-interactive",
      },
      nextButtonLabel: "Complete the Todo Components",
    },
    {
      id: "complete",
      part: "Part 3",
      title: "Complete the Todo App",
      instructorNotes:
        "Tie all three themes together: map renders the list, conditionals change the UI, components organize the app.",
      studentExplanation:
        "Now we combine everything: .map() for lists, conditional rendering for empty states and completed styles, and components for structure.",
      visibleCode: `function TodoList({ todos, onToggleTodo }) {
  // Early return: if there are no todos, stop here
  if (todos.length === 0) {
    return <p>No todos yet.</p>;
  }

  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleTodo={onToggleTodo}
        />
      ))}
    </ul>
  );
}

function TodoItem({ todo, onToggleTodo }) {
  return (
    <li>
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggleTodo(todo.id)}
        />
        <span style={{
          textDecoration: todo.completed ? "line-through" : "none"
        }}>
          {todo.text}
        </span>
      </label>
    </li>
  );
}`,
      hiddenCode: `// Full mental model:
// - App owns todos state.
// - App passes data down.
// - TodoList uses .map().
// - TodoItem uses conditional styling.
// - Children call parent functions.
// - React re-renders when state changes.`,
      renderedOutputDescription:
        "The preview is a complete interactive Todo app. Users can add todos and toggle completed status.",
      commonMistakes: [
        "Forgetting to pass onToggleTodo through TodoList to TodoItem.",
        "Calling onToggleTodo(todo.id) immediately during render.",
        "Mutating todo.completed directly.",
        "Forgetting key on TodoItem.",
      ],
      talkingPoints: [
        ".map() renders repeated UI from an array.",
        "Conditional rendering changes what appears based on data.",
        "Components keep the UI organized.",
        "State lives in the closest common parent.",
      ],
      revealSnippets: [
        {
          label: "Reveal data down",
          code: `<TodoList todos={todos} onToggleTodo={toggleTodo} />`,
          explanation: "App passes both data and a function down.",
        },
        {
          label: "Reveal action up",
          code: `onChange={() => onToggleTodo(todo.id)}`,
          explanation: "TodoItem calls the function when the checkbox changes.",
        },
        {
          label: "Reveal conditional style",
          code: `todo.completed ? "line-through" : "none"`,
          explanation: "The style changes based on whether the todo is completed.",
        },
      ],
      codeDiff: {
        summary: "The final version combines lists, conditionals, callbacks, and components.",
        lines: [
          { type: "add", text: `function toggleTodo(id) { ... }` },
          { type: "add", text: `<TodoItem key={todo.id} todo={todo} />` },
          { type: "add", text: `textDecoration: todo.completed ? "line-through" : "none"` },
        ],
      },
      preview: {
        kind: "todo-complete",
      },
      nextButtonLabel: "Finish Lesson",
    },
  ],
};

function App() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [showInstructor, setShowInstructor] = useState(true);
  const [showHiddenCode, setShowHiddenCode] = useState(false);
  const [revealed, setRevealed] = useState({});
  const [previewMode, setPreviewMode] = useState("default");

  const step = lesson.steps[currentStepIndex];
  const progress = Math.round(((currentStepIndex + 1) / lesson.steps.length) * 100);

  function goNext() {
    setCurrentStepIndex((index) => Math.min(index + 1, lesson.steps.length - 1));
    setShowHiddenCode(false);
    setPreviewMode("default");
  }

  function goPrevious() {
    setCurrentStepIndex((index) => Math.max(index - 1, 0));
    setShowHiddenCode(false);
    setPreviewMode("default");
  }

  function toggleReveal(label) {
    setRevealed((current) => ({
      ...current,
      [step.id]: {
        ...current[step.id],
        [label]: !current[step.id]?.[label],
      },
    }));
  }

  return (
    <main>
      <header className="topbar">
        <div>
          <p className="eyebrow">Live React lesson</p>
          <h1>{lesson.lessonTitle}</h1>
        </div>
        <div className="header-actions">
          <button type="button" onClick={() => setShowInstructor((value) => !value)}>
            {showInstructor ? "Hide Instructor Notes" : "Show Instructor Notes"}
          </button>
        </div>
      </header>

      <section className="lesson-shell">
        <aside className="sidebar" aria-label="Lesson steps">
          <div className="progress-card">
            <div className="progress-row">
              <span>Progress</span>
              <strong>{progress}%</strong>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <nav className="step-list">
            {lesson.steps.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={index === currentStepIndex ? "step-link active" : "step-link"}
                onClick={() => {
                  setCurrentStepIndex(index);
                  setShowHiddenCode(false);
                  setPreviewMode("default");
                }}
              >
                <span>{item.part}</span>
                {item.title}
              </button>
            ))}
          </nav>
        </aside>

        <section className="content">
          <div className="step-header">
            <div>
              <p className="eyebrow">{step.part}</p>
              <h2>{step.title}</h2>
            </div>
            <span className="step-count">
              Step {currentStepIndex + 1} of {lesson.steps.length}
            </span>
          </div>

          <div className="grid">
            <section className="panel explanation-panel">
              <h3>Student Explanation</h3>
              <p>{step.studentExplanation}</p>

              {showInstructor && (
                <div className="instructor-note">
                  <h3>Instructor Notes</h3>
                  <p>{step.instructorNotes}</p>
                </div>
              )}

              <ListSection title="Talking Points" items={step.talkingPoints} />
              <ListSection title="Common Mistakes" items={step.commonMistakes} />
            </section>

            <section className="panel code-panel">
              <div className="panel-title-row">
                <h3>Visible Code</h3>
                <button type="button" onClick={() => setShowHiddenCode((value) => !value)}>
                  {showHiddenCode ? "Hide Hidden Code" : "Reveal Hidden Code"}
                </button>
              </div>
              <CodeBlock code={step.visibleCode} />

              {showHiddenCode && (
                <div className="hidden-code">
                  <h3>Instructor-Only Hidden Code</h3>
                  <CodeBlock code={step.hiddenCode} />
                </div>
              )}
            </section>

            <section className="panel preview-panel">
              <div className="panel-title-row">
                <h3>Live Rendered Output</h3>
                <PreviewControls
                  kind={step.preview.kind}
                  previewMode={previewMode}
                  setPreviewMode={setPreviewMode}
                />
              </div>
              <LivePreview step={step} previewMode={previewMode} />
              <p className="output-description">{step.renderedOutputDescription}</p>
            </section>

            <section className="panel reveal-panel">
              <h3>Clickable Snippet Reveals</h3>
              <div className="reveal-list">
                {step.revealSnippets.map((snippet) => {
                  const isOpen = Boolean(revealed[step.id]?.[snippet.label]);
                  return (
                    <article className="reveal-item" key={snippet.label}>
                      <button type="button" onClick={() => toggleReveal(snippet.label)}>
                        {isOpen ? "Hide" : "Reveal"}: {snippet.label}
                      </button>
                      {isOpen && (
                        <div>
                          <CodeBlock code={snippet.code} compact />
                          <p>{snippet.explanation}</p>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>

            <section className="panel diff-panel">
              <h3>Code Diff Between Steps</h3>
              <p>{step.codeDiff.summary}</p>
              <div className="diff-lines">
                {step.codeDiff.lines.length === 0 ? (
                  <span className="muted">No diff for the first step.</span>
                ) : (
                  step.codeDiff.lines.map((line, index) => (
                    <pre className={`diff-line ${line.type}`} key={`${line.text}-${index}`}>
                      {line.type === "add" ? "+ " : line.type === "remove" ? "- " : "~ "}
                      {line.text}
                    </pre>
                  ))
                )}
              </div>
            </section>
          </div>

          <footer className="nav-footer">
            <button type="button" onClick={goPrevious} disabled={currentStepIndex === 0}>
              Previous
            </button>
            <button
              type="button"
              className="primary"
              onClick={goNext}
              disabled={currentStepIndex === lesson.steps.length - 1}
            >
              {step.nextButtonLabel}
            </button>
          </footer>
        </section>
      </section>
    </main>
  );
}

function ListSection({ title, items }) {
  return (
    <div className="list-section">
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function CodeBlock({ code, compact = false }) {
  return (
    <pre className={compact ? "code compact" : "code"}>
      <code>{code}</code>
    </pre>
  );
}

function PreviewControls({ kind, previewMode, setPreviewMode }) {
  const toggleKinds = ["loading-toggle", "ternary-toggle", "error-toggle"];
  if (!toggleKinds.includes(kind)) {
    return null;
  }

  return (
    <div className="segmented" aria-label="Preview state">
      <button
        type="button"
        className={previewMode === "default" ? "selected" : ""}
        onClick={() => setPreviewMode("default")}
      >
        First State
      </button>
      <button
        type="button"
        className={previewMode === "alternate" ? "selected" : ""}
        onClick={() => setPreviewMode("alternate")}
      >
        Second State
      </button>
    </div>
  );
}

function LivePreview({ step, previewMode }) {
  const { preview } = step;

  if (preview.kind === "names") {
    return (
      <PreviewFrame>
        <h4>Student Names</h4>
        <ul>
          {preview.names.map((name, index) => (
            <li key={`${name}-${index}`}>{name}</li>
          ))}
        </ul>
      </PreviewFrame>
    );
  }

  if (preview.kind === "empty-names") {
    return (
      <PreviewFrame>
        <h4>Student Names</h4>
        <ul className="empty-list" aria-label="Empty list" />
      </PreviewFrame>
    );
  }

  if (preview.kind === "products") {
    return (
      <PreviewFrame>
        <h4>Products</h4>
        <div className="product-list">
          {preview.products.map((product) => (
            <article className="product-card" key={product.id}>
              <h5>{product.name}</h5>
              <p>${product.price}</p>
            </article>
          ))}
        </div>
      </PreviewFrame>
    );
  }

  if (preview.kind === "loading-toggle") {
    const data = previewMode === "alternate" ? { name: "Headphones", price: 49.99 } : null;
    return (
      <PreviewFrame>
        {!data ? (
          <p className="loading">Loading...</p>
        ) : (
          <article className="product-card">
            <h5>{data.name}</h5>
            <p>${data.price}</p>
          </article>
        )}
      </PreviewFrame>
    );
  }

  if (preview.kind === "ternary-toggle") {
    const isLoading = previewMode === "default";
    return (
      <PreviewFrame>
        <h4>Products</h4>
        {isLoading ? (
          <p className="loading">Loading...</p>
        ) : (
          <ul>
            <li>Headphones</li>
            <li>Textbook</li>
          </ul>
        )}
      </PreviewFrame>
    );
  }

  if (preview.kind === "error-toggle") {
    const error = previewMode === "alternate" ? "Payment method is required." : "";
    return (
      <PreviewFrame>
        <h4>Checkout</h4>
        {error && <p className="error">{error}</p>}
        <button type="button">Place Order</button>
      </PreviewFrame>
    );
  }

  if (preview.kind === "component-tree") {
    return (
      <PreviewFrame>
        <div className="tree">
          <div>App</div>
          <div className="tree-child">TodoForm</div>
          <div className="tree-child">TodoStats</div>
          <div className="tree-child">TodoList</div>
          <div className="tree-grandchild">TodoItem</div>
        </div>
      </PreviewFrame>
    );
  }

  if (preview.kind === "todo-readonly") {
    return <TodoPreview interactive={false} complete={false} />;
  }

  if (preview.kind === "todo-interactive") {
    return <TodoPreview interactive complete={false} />;
  }

  return <TodoPreview interactive complete />;
}

function PreviewFrame({ children }) {
  return <div className="preview-frame">{children}</div>;
}

function TodoPreview({ interactive, complete }) {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn map()", completed: true },
    { id: 2, text: "Practice conditional rendering", completed: false },
  ]);
  const [text, setText] = useState("");

  const completedCount = useMemo(
    () => todos.filter((todo) => todo.completed).length,
    [todos],
  );

  function addTodo(event) {
    event.preventDefault();
    if (!interactive || text.trim() === "") {
      return;
    }
    setTodos((current) => [
      ...current,
      { id: Date.now(), text: text.trim(), completed: false },
    ]);
    setText("");
  }

  function toggleTodo(id) {
    if (!complete) {
      return;
    }
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }

  return (
    <PreviewFrame>
      <h4>Todo App</h4>
      <form className="todo-form" onSubmit={addTodo}>
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder={interactive ? "Add a todo" : "Form coming soon"}
          disabled={!interactive}
        />
        <button type="submit" disabled={!interactive}>
          Add
        </button>
      </form>
      <p className="todo-stat">
        {complete ? `Completed ${completedCount} of ${todos.length}` : `Total todos: ${todos.length}`}
      </p>
      {todos.length === 0 ? (
        <p>No todos yet.</p>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id}>
              <label>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  disabled={!complete}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span className={todo.completed && complete ? "done" : ""}>{todo.text}</span>
              </label>
            </li>
          ))}
        </ul>
      )}
    </PreviewFrame>
  );
}

createRoot(document.getElementById("root")).render(<App />);
