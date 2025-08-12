import { one } from "~worker/one.js";
import { greeting } from "~internal/worker-consts.js";

export const double = one * 2;

export const doubleGreeting = greeting + greeting;
