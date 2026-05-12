import { useEffect, useState } from "react";

import { io } from "socket.io-client";

const socket = io(
  "http://localhost:3001"
);

function App() {
  const [roomId, setRoomId] =
    useState("");

  const [room, setRoom] =
    useState<any>(null);

  const [myId, setMyId] =
    useState("");

  useEffect(() => {
    socket.on("connect", () => {
      setMyId(socket.id || "");
    });

    socket.on(
      "room_created",
      (newRoom) => {
        setRoom(newRoom);
      }
    );

    socket.on(
      "room_update",
      (updatedRoom) => {
        setRoom(updatedRoom);
      }
    );

    return () => {
      socket.off("connect");
      socket.off("room_created");
      socket.off("room_update");
    };
  }, []);

  const createRoom = () => {
    socket.emit(
      "create_room",
      roomId
    );
  };

  const joinRoom = () => {
    socket.emit(
      "join_room",
      roomId
    );
  };

  const startGame = () => {
    socket.emit(
      "start_game",
      roomId
    );
  };

  const drawCard = () => {
    socket.emit(
      "draw_card",
      roomId
    );
  };

  const endTurn = () => {
    socket.emit(
      "end_turn",
      roomId
    );
  };

  const playCard = (
    cardId: string
  ) => {
    socket.emit("play_card", {
      roomId,
      cardId,
    });
  };

  const currentPlayer =
    room &&
    room.players &&
    room.players.length > 0
    ? room.players[
      room.currentTurn
    ]
    : null;

  const myPlayer =
      room?.players?.find(
      (p: any) => p.id === myId

    );
  const isMyTurn =
    !!currentPlayer &&
    !!myPlayer &&
    currentPlayer.id === myId &&
    myPlayer.alive === true;

  

  return (
    <div style={{ padding: 20 }}>
      <h1>
        Chemist Card Game
      </h1>

      <input
        value={roomId}
        onChange={(e) =>
          setRoomId(
            e.target.value
          )
        }
        placeholder="Room ID"
      />

      <div>
        <button
          onClick={createRoom}
        >
          Create Room
        </button>

        <button
          onClick={joinRoom}
        >
          Join Room
        </button>

        <button
          onClick={startGame}
        >
          Start Game
        </button>

        <button
          onClick={drawCard}
        
        >
          Draw Card
        </button>

        <button
          onClick={endTurn}
          
        >
          End Turn
        </button>
      </div>

      <hr />

      <h2>
        Current Turn
      </h2>

      <p>
        {currentPlayer?.id}
      </p>

      <p>
        Turn Count:
        {room?.totalTurns}
      </p>

      <p>
        Tribute:
        {
          room?.tributeAmount
        }
      </p>

      <p>
        Winner:
        {room?.winner}
      </p>

      <hr />

      <h2>
        My Character
      </h2>

      <pre>
        {JSON.stringify(
          myPlayer?.character,
          null,
          2
        )}
      </pre>

      <h2>My Stats</h2>

      <p>
        Resource:
        {
          myPlayer?.totalResource
        }
      </p>

      <p>
        AP:
        {
          myPlayer?.actionPoints
        }
      </p>

      <p>
        Draw Count:
        {
          myPlayer?.drawCount
        }
      </p>

      <p>
        Play Count:
        {
          myPlayer?.playCount
        }
      </p>

      <p>
        Alive:
        {String(
          myPlayer?.alive
        )}
      </p>

      <hr />

      <h2>My Hand</h2>

      {myPlayer?.hand?.map(
        (card: any) => (
          <div
            key={card.id}
            style={{
              border:
                "1px solid black",
              marginBottom: 10,
              padding: 10,
            }}
          >
            <p>
              {card.name}
            </p>

            <p>
              {card.type}
            </p>

            <p>
              {
                card.synergy
              }
            </p>

            <button
              onClick={() =>
                playCard(
                  card.id
                )
              }
              disabled={
                !isMyTurn
              }
            >
              Play
            </button>
          </div>
        )
      )}

      <hr />

      <h2>My Board</h2>

      <pre>
        {JSON.stringify(
          myPlayer?.board,
          null,
          2
        )}
      </pre>
    </div>
  );
}

export default App;