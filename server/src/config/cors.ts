import type { CorsOptions } from "cors";

const allowedOrigins = ["http://localhost:3000"];

export const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    /*
    * note to self: people use origin function to allow request from non-browser client
    * like Bruno, Postman, mobile apps. Those don't always send Origin header.

      if (!origin) explicitly allows tool testing without throwing CORS error.
    */
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true); // null = no error, true = allowed
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  optionsSuccessStatus: 200, // support legacy browser by sending 200 instead of default 204
  methods: ["GET", "POST"],
};
