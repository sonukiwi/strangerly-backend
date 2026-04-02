const queue = [];

export const addToQueue = (socket) => {
  queue.push(socket);
};

export const removeFromQueue = (socketId) => {
  const index = queue.findIndex((s) => s.id === socketId);
  if (index !== -1) queue.splice(index, 1);
};

export const matchUsers = () => {
  if (queue.length >= 2) {
    const userA = queue.shift();
    const userB = queue.shift();

    return { userA, userB };
  }
  return null;
};
