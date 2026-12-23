export class HttpError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

export function validate(schema, data) {
  const result = schema.safeParse(data);
  if (!result.success) {
    const details = result.error.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    }));
    throw new HttpError(400, "Please check the highlighted fields.", details);
  }
  return result.data;
}

export function notFound(_req, _res, next) {
  next(new HttpError(404, "Not found"));
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, _req, res, _next) {
  if (err instanceof HttpError) {
    return res.status(err.status).json({ error: err.message, details: err.details });
  }
  // Malformed JSON body from express.json()
  if (err.type === "entity.parse.failed" || err.type === "entity.too.large") {
    return res.status(err.status ?? 400).json({ error: "Invalid request body." });
  }
  console.error(err);
  return res.status(500).json({ error: "Something went wrong. Please try again." });
}
