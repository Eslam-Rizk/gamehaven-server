export const tryCatch = async (fn) => {
  try {
    const result = await fn();
    return result;
  } catch (error) {
    throw error;
  }
};
