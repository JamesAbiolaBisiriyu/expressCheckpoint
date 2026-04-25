// Import the Express framework to create the HTTP server and route handlers.
const express = require("express");
// Import Node's path helper to build cross-platform directory paths.
const path = require("path");
// Import custom middleware that enforces business-hour availability.
const workingHours = require("./middleware/workingHours");

// Create the Express application instance.
const app = express();
// Select the port from environment variables, or default to 3000 locally.
const PORT = process.env.PORT || 3000;

// Configure EJS as the template engine for rendering dynamic HTML.
app.set("view engine", "ejs");
// Tell Express where all EJS template files are stored.
app.set("views", path.join(__dirname, "views"));

// Serve static files (CSS, images, JS) from the public directory.
// This is placed before working-hours checks so the closed page can still load styles.
app.use(express.static(path.join(__dirname, "public")));

// Parse URL-encoded form submissions from HTML forms.
app.use(express.urlencoded({ extended: false }));

// Apply working-hours middleware globally to all incoming routes.
app.use(workingHours);

// Handle the home page route and pass page metadata used by templates.
app.get("/", (req, res) => {
  // Render the home template and mark Home as the active nav item.
  res.render("home", { title: "Home", activePage: "home" });
});

// Handle the services page route.
app.get("/services", (req, res) => {
  // Render the services template and highlight Services in the navbar.
  res.render("services", { title: "Our Services", activePage: "services" });
});

// Handle the contact page route.
app.get("/contact", (req, res) => {
  // Render the contact template and highlight Contact in the navbar.
  res.render("contact", {
    title: "Contact Us",
    activePage: "contact",
    formStatus: null,
    formMessage: "",
  });
});

// Handle contact form submission with basic required-field validation.
app.post("/contact", (req, res) => {
  // Destructure posted form values.
  const { name, email, message } = req.body;
  // Trim values to avoid accepting whitespace-only input.
  const safeName = (name || "").trim();
  const safeEmail = (email || "").trim();
  const safeMessage = (message || "").trim();

  // Reject incomplete submissions and return an inline error state.
  if (!safeName || !safeEmail || !safeMessage) {
    return res.status(400).render("contact", {
      title: "Contact Us",
      activePage: "contact",
      formStatus: "error",
      formMessage: "Please complete name, email, and message before sending.",
    });
  }

  // For this checkpoint, simulate successful submission and show a confirmation.
  return res.status(200).render("contact", {
    title: "Contact Us",
    activePage: "contact",
    formStatus: "success",
    formMessage:
      "Thank you for contacting us. We will reply during working hours.",
  });
});

// Catch all unmatched routes and return a friendly 404 page.
app.use((req, res) => {
  // Reuse the closed template with a 404-specific title and message.
  res.status(404).render("closed", {
    // Set browser tab/page title for unknown routes.
    title: "Page Not Found",
    // Explain that the requested URL does not exist.
    message: "Sorry, the page you are looking for does not exist.",
    // Do not highlight any navigation tab for unknown routes.
    activePage: "",
  });
});

// Start listening for incoming HTTP requests on the selected port.
app.listen(PORT, () => {
  // Log the local URL to make development startup confirmation clear.
  console.log(`Server is running on http://localhost:${PORT}`);
});
