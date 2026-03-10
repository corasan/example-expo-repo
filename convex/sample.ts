import { query } from "./_generated/server";

export const getGreeting = query({
  args: {},
  handler: async () => {
    return "Hello from Convex!";
  },
});
