const sessions = new Map();
// socketId → partnerSocket

export const createSession = (userA, userB) => {
  sessions.set(userA.id, userB);
  sessions.set(userB.id, userA);
};

export const getPartner = (socketId) => {
  return sessions.get(socketId);
};

export const removeSession = (socketId) => {
  const partner = sessions.get(socketId);

  if (partner) {
    sessions.delete(partner.id);
  }

  sessions.delete(socketId);
};
