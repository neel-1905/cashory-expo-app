export const QUERY_KEYS = {
  auth: {
    all: ["auth"],
    session: ["auth", "session"],
    user: (id: string) => ["auth", "user", id],
  },
} as const;
