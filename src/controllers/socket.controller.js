import {
  addToQueue,
  removeFromQueue,
  matchUsers,
} from "../services/matchmaking.service.js";

import {
  createSession,
  getPartner,
  removeSession,
} from "../services/session.service.js";
import config from "../../config.json" with { type: "json" };

const { CLIENT_TO_SERVER, SERVER_TO_CLIENT } = config.SOCKET.CUSTOM_EVENTS;

const tryMatch = () => {
  const match = matchUsers();

  if (match) {
    const { userA, userB } = match;

    createSession(userA, userB);

    userA.emit(SERVER_TO_CLIENT.MATCHED.NAME);
    userB.emit(SERVER_TO_CLIENT.MATCHED.NAME);
  }
};

export const registerSocketHandlers = (socket) => {
  // user joins queue
  socket.on(CLIENT_TO_SERVER.JOIN_QUEUE.NAME, () => {
    addToQueue(socket);
    tryMatch();
  });

  // message event
  socket.on(CLIENT_TO_SERVER.MESSAGE.NAME, (msg) => {
    const partner = getPartner(socket.id);

    if (partner) {
      partner.emit(SERVER_TO_CLIENT.MESSAGE.NAME, msg);
    }
  });

  // next event
  socket.on(CLIENT_TO_SERVER.NEXT.NAME, () => {
    const partner = getPartner(socket.id);

    if (partner) {
      partner.emit(SERVER_TO_CLIENT.STRANGER_DISCONNECTED.NAME);
    }

    removeSession(socket.id);

    // re-add current user
    addToQueue(socket);
    tryMatch();
  });

  // disconnect
  socket.on(CLIENT_TO_SERVER.DISCONNECT.NAME, () => {
    const partner = getPartner(socket.id);

    if (partner) {
      partner.emit(SERVER_TO_CLIENT.STRANGER_DISCONNECTED.NAME);
    }

    removeSession(socket.id);
    removeFromQueue(socket.id);
  });
};
