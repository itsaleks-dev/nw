export const wait = (ms = 300): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

export const sleep = wait;

export const waitRandom = (min: number, max: number): Promise<void> => {
  const ms = Math.floor(Math.random() * (max - min + 1)) + min;
  return wait(ms);
};
