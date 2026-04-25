// Define middleware that allows requests only during configured business hours.
function workingHours(req, res, next) {
  // Allow developers to bypass hour checks locally when this env variable is enabled.
  if (process.env.BYPASS_WORKING_HOURS === "true") {
    // Continue immediately to the next middleware or route handler.
    return next();
  }

  // Capture the current server date/time for weekday and hour validation.
  const now = new Date();
  // JavaScript returns day as 0-6 where 0 = Sunday and 6 = Saturday.
  const day = now.getDay();
  // Extract the current hour in 24-hour format (0-23).
  const hour = now.getHours();

  // Weekdays are Monday(1) through Friday(5).
  const isWeekday = day >= 1 && day <= 5;
  // Working hours are 09:00 inclusive up to 17:00 exclusive.
  const isWorkingHour = hour >= 9 && hour < 17;

  // Permit access only when both weekday and working-hour conditions are true.
  if (isWeekday && isWorkingHour) {
    // Let request proceed to the target route.
    return next();
  }

  // Outside working hours, return a 403 response with a friendly message page.
  return res.status(403).render("closed", {
    // Title shown in the closed template and browser tab.
    title: "Closed",
    // Human-readable schedule shown to the user.
    message:
      "The web application is available Monday to Friday from 09:00 to 17:00.",
    // No active navigation state is needed on the closed page.
    activePage: "",
  });
}

// Export middleware so it can be mounted in the main app.
module.exports = workingHours;
