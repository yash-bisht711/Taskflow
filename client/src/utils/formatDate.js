// Function declarations are hoisted by JavaScript.
export function formatDate(value){return value?new Intl.DateTimeFormat("en-IN",{day:"numeric",month:"short",year:"numeric"}).format(new Date(value)):"No due date";}
