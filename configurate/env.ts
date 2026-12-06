export const requireEnv = (name: string): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is not set: add it to .env (see .env.example)`);
  }
  return value;
};
