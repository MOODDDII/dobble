
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Menu = () => {
    const [name, setName] = useState("");
    const [room, setRoom] = useState("");

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!name.trim() || !room.trim()) return;

        navigate(
            `/game/${encodeURIComponent(room.trim())}`,
            {
                state: {
                    name: name.trim()
                }
            }
        );
    };

    return (
        <div className="menu">
            <h1>Dobble Game</h1>

            <p className="welcome-text">
                Welcome to the Dobble Game!
                Fill the form below to get started.
            </p>

            <div className="menu-form">
                <form onSubmit={handleSubmit}>
                    <label htmlFor="name">
                        Enter your name:
                    </label>

                    <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        minLength={3}
                        maxLength={20}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <label htmlFor="room">
                        Enter your room:
                    </label>

                    <input
                        type="text"
                        id="room"
                        name="room"
                        required
                        minLength={4}
                        maxLength={6}
                        value={room}
                        onChange={(e) => setRoom(e.target.value)}
                    />

                    <button className="menu-btn" type="submit">
                        Start Playing
                    </button>
                </form>
            </div>

            <div className="menu-info">
                <p>
                    <strong>How to play:</strong>
                    Find the matching symbols between
                    two cards as quickly as possible!
                </p>

                <p>
                    <strong>Note:</strong>
                    Make sure to share your room code
                    with friends to play together!
                </p>
            </div>
        </div>
    );
};
