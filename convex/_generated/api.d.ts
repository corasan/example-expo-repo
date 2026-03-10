/* eslint-disable */
/**
 * Generated utilities for the Convex developer API.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type { ApiFromModules } from "convex/server";
import type * as tasks from "../tasks.js";

/**
 * A utility for referencing Convex functions in your app's API.
 */
declare const fullApi: ApiFromModules<{
  tasks: typeof tasks;
}>;
export declare const api: typeof fullApi;
export declare const internal: typeof fullApi;
