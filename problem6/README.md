# Scoreboard API Service Specification

This document describes the **Scoreboard API service module**.  
The goal is to provide a backend service that manages user scores and delivers **live updates** to the scoreboard (top 10 users).  

---

## Functional Requirements

1. The website has a **scoreboard** showing the **top 10 users** with the highest scores.
2. User actions (not specified here) increase their score.
3. Actions result in an **API call** to update the user’s score.
4. The scoreboard must **update live** for all connected clients.
5. The system must **prevent malicious manipulation** of scores (security and authorization).

---

## API Endpoints

### 1. Update User Score
- **Endpoint**: `POST /api/v1/users/{userId}/actions`
- **Auth**: Required (JWT or OAuth2)
- **Body**:
  ```json
    {
        "actionType": "task_completed",
        "actionData": {
            "taskId": "task_123",
            "completionTime": 45,
            "accuracy": 0.95
        }
    }
  ```

- **Response**:
  ```json
    {
        "success": true,
        "newScore": 120
    }
    ```

- **Notes**:
    - Points are calculated server-side based on actionType and actionData (client cannot manipulate scores).
    - Server validates action legitimacy and applies business rules for point calculation.
    - Rate-limiting applied (max 10 actions per minute per user) to prevent spam.
    - Action validation ensures user permissions and prevents duplicate submissions.
    - Point ranges: 5-200 points depending on action type and performance metrics.

### 2. Get Top Scores

- **Endpoint**: `GET /api/v1/scores/top`
- **Auth**: Optional (public access)
- **Query Params**:

- **Query Params**:

    - limit (optional, default=10, max=50)

- **Response**:

    ```json
    {
      "scores": [
        { "userId": "u1", "score": 120 },
        { "userId": "u2", "score": 110 }
      ]
    }
    ```


### 3. Live Updates (WebSocket / SSE)

- **Endpoint**: `GET /api/v1/scores/stream`
- **Auth**: Optional (public access)
- **Protocol**: WebSocket (preferred) or Server-Sent Events

- **Behavior**:

    - Pushes updates when:

        - A user’s score changes.

        - The top 10 leaderboard changes.


### 4. Execution Flow (Mermaid Diagram)
sequenceDiagram
    participant U as User (Browser)
    participant FE as Frontend App
    participant BE as Backend API
    participant C as Cache (Redis)
    participant DB as Database
    participant WS as WebSocket Stream

    U->>FE: Perform Action
    FE->>BE: POST /api/v1/users/{userId}/actions (actionType, JWT)
    
    Note over BE,C: Check cache first
    BE->>C: GET user current score
    alt Cache Hit
        C-->>BE: Return cached score
    else Cache Miss
        BE->>DB: Query user score
        DB-->>BE: Return score
        BE->>C: SET user score (TTL: 5min)
    end
    
    BE->>DB: Update user score (transaction)
    DB-->>BE: New score saved
    
    Note over BE,C: Update cache and leaderboard
    BE->>C: SET updated user score
    BE->>C: UPDATE leaderboard cache (sorted set)
    BE->>C: GET top 10 from leaderboard cache
    C-->>BE: Return top 10 scores
    
    BE->>FE: Return { success, newScore }
    BE->>WS: Broadcast leaderboard update (from cache)
    WS-->>FE: Push updated top 10 scores
    FE->>U: Re-render scoreboard live


### 5. Data Model

- **Table**: users    
    - id        TEXT PRIMARY KEY,
    - username  TEXT UNIQUE,
    - score     INTEGER DEFAULT 0,
    - updatedAt TIMESTAMP

### 6. Security & Anti-Cheating Measures

- **Authentication**:

    - Use JWT/OAuth2 tokens.

    - Each POST /scores/update requires a valid token.

- **Server-side Validation**:

    - increment capped (e.g. max 50 per action).

    - Only server-trusted increments accepted (e.g. game server calculates increment, not client).

- **Rate Limiting**:

    - Prevent spamming update requests (e.g. max 10 updates per second per user).

- **Audit Logs**:

    - Track score updates (userId, IP, increment, timestamp).

### 7. Improvements / Suggestions

- **Caching**: Use Redis to quickly fetch the top 10 scores.

- **Scalability**: If multiple backend nodes exist, publish score changes to a message broker (e.g. Redis Pub/Sub, Kafka) for consistency across WebSocket servers.

- **Replay Protection**: Consider nonces or signed requests from the frontend/game logic.

- **Monitoring**: Expose metrics (score update rate, top scores query latency).             

- **Testing**: Add load tests for rapid updates (thousands of users at once).
